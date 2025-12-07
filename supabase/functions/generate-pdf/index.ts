import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Input validation schema
const generatePdfSchema = z.object({
  sessionId: z.string().uuid().optional().nullable(),
  calculationId: z.string().uuid().optional().nullable(),
  type: z.enum(["chat", "calculation"]),
});

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Validate input
    const rawBody = await req.json();
    const validationResult = generatePdfSchema.safeParse(rawBody);
    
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

    const { sessionId, calculationId, type } = validationResult.data;

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    let content = "";

    if (type === "chat" && sessionId) {
      // Get chat messages
      const { data: messages, error } = await supabase
        .from("chat_messages")
        .select("*")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true });

      if (error) throw error;

      content = `BioSpaceMed AI - Chat Transcript
${"=".repeat(50)}

`;
      messages?.forEach((msg) => {
        content += `${msg.role.toUpperCase()}: ${msg.content}\n\n`;
      });
    } else if (type === "calculation" && calculationId) {
      // Get calculation
      const { data: calc, error } = await supabase
        .from("calculations")
        .select("*")
        .eq("id", calculationId)
        .single();

      if (error) throw error;

      content = `BioSpaceMed AI - Bioprinting Protocol Report
${"=".repeat(50)}

INPUT PARAMETERS:
- Tissue Type: ${calc.tissue_type}
- Bioink Viscosity: ${calc.viscosity} Pa·s
- Target Print Size: ${calc.print_size} mm
- Nozzle Diameter: ${calc.nozzle_diameter} μm
- Temperature: ${calc.temperature}°C
- Gravity: ${calc.microgravity} m/s²

DIMENSIONLESS NUMBERS:
- Bond Number (Bo): ${calc.bond_number?.toExponential(3)}
- Capillary Number (Ca): ${calc.capillary_number?.toExponential(3)}
- Weber Number (We): ${calc.weber_number?.toExponential(3)}

RECOMMENDED PROTOCOL:
- Print Speed: ${calc.print_speed?.toFixed(3)} mm/s
- Extrusion Pressure: ${calc.extrusion_pressure?.toFixed(1)} kPa
- Expected Cell Viability: ${calc.cell_viability?.toFixed(1)}%
- Flow Regime: ${calc.flow_regime}

Generated: ${new Date().toISOString()}
© 2025 BioSpaceMed AI Research Platform
`;
    } else {
      return new Response(
        JSON.stringify({ error: "Missing required sessionId or calculationId for the specified type" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    content += `\n${"=".repeat(50)}\nThis is a research tool - not a clinical device\n`;

    return new Response(content, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/plain",
        "Content-Disposition": `attachment; filename="biospaced-report-${Date.now()}.txt"`,
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
