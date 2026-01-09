import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

// CORS configuration - restrict to allowed origins
const allowedOrigins = [
  "https://lovable.app",
  "https://lovable.dev",
  /https:\/\/.*\.lovable\.app$/,
  /https:\/\/.*\.lovable\.dev$/,
  "http://localhost:8080",
  "http://localhost:5173",
];

const getCorsHeaders = (req: Request) => {
  const origin = req.headers.get("origin") || "";
  const isAllowed = allowedOrigins.some((allowed) =>
    typeof allowed === "string" ? allowed === origin : allowed.test(origin)
  );
  return {
    "Access-Control-Allow-Origin": isAllowed ? origin : "https://lovable.app",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Credentials": "true",
  };
};

// Input validation schema
const messageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(10000),
});

const chatSchema = z.object({
  messages: z.array(messageSchema).min(1).max(50),
  sessionId: z.string().uuid().optional().nullable(),
});

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Validate input
    const rawBody = await req.json();
    const validationResult = chatSchema.safeParse(rawBody);
    
    if (!validationResult.success) {
      console.error("Validation error:", validationResult.error.errors);
      return new Response(
        JSON.stringify({ 
          error: "Invalid input", 
          details: validationResult.error.errors.map(e => e.message) 
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { messages, sessionId } = validationResult.data;
    
    // Extract authentication from request headers
    const authHeader = req.headers.get("authorization");
    let userId: string | null = null;
    
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Validate JWT and extract user ID
    if (authHeader) {
      const token = authHeader.replace("Bearer ", "");
      const { data: { user }, error: authError } = await supabase.auth.getUser(token);
      if (!authError && user) {
        userId = user.id;
        console.log("Authenticated user:", userId);
      }
    }

    // Require authentication for chat functionality
    if (!userId) {
      console.error("Unauthorized: No valid user token provided");
      return new Response(
        JSON.stringify({ error: "Authentication required. Please sign in to use the chat." }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create or get session - now always associated with authenticated user
    let session_id = sessionId;
    if (!session_id) {
      const { data: newSession, error: sessionError } = await supabase
        .from("chat_sessions")
        .insert({ title: "New Conversation", user_id: userId })
        .select()
        .single();
      
      if (sessionError) throw sessionError;
      session_id = newSession.id;
    }

    // Save user message
    await supabase.from("chat_messages").insert({
      session_id,
      role: "user",
      content: messages[messages.length - 1].content
    });

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    // System prompt with knowledge base
    const systemPrompt = `You are BioSpaceMed AI, an expert assistant in microgravity bioprinting physics, space medicine, and tissue engineering.

Your knowledge includes:
- Dimensionless numbers: Bond (Bo = ρgL²/σ), Capillary (Ca = ηv/σ), Weber (We = ρv²L/σ)
- Sedimentation velocity, shear rate, Reynolds number
- ISS BioFabrication Facility experiments
- FRESH printing, μSTE, EWOD, diamagnetic levitation
- NASA research and space medicine protocols
- ISO 13485, ISO 10993, FDA requirements

Provide clear, scientific, concise answers. Use equations when relevant. Focus on practical implications for microgravity bioprinting.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add funds to your workspace." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    // Stream response and collect for database storage
    let fullResponse = "";
    const transformStream = new TransformStream({
      async transform(chunk, controller) {
        const text = new TextDecoder().decode(chunk);
        // Parse SSE format and extract content
        const lines = text.split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ") && line !== "data: [DONE]") {
            try {
              const json = JSON.parse(line.slice(6));
              const content = json.choices?.[0]?.delta?.content;
              if (content) {
                fullResponse += content;
              }
            } catch (e) {
              // Ignore parse errors for incomplete chunks
            }
          }
        }
        controller.enqueue(chunk);
      },
      async flush() {
        // Save assistant response to database
        if (fullResponse) {
          await supabase.from("chat_messages").insert({
            session_id,
            role: "assistant",
            content: fullResponse
          });
        }
      }
    });

    const stream = response.body?.pipeThrough(transformStream);

    return new Response(stream, {
      headers: { 
        ...corsHeaders, 
        "Content-Type": "text/event-stream",
        "X-Session-Id": session_id ?? "" 
      },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { ...getCorsHeaders(req), "Content-Type": "application/json" } }
    );
  }
});
