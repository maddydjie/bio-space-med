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
const calculateSchema = z.object({
  tissueType: z.string().min(1).max(50),
  viscosity: z.string().regex(/^\d+\.?\d*$/, "Invalid viscosity format"),
  printSize: z.string().regex(/^\d+\.?\d*$/, "Invalid print size format"),
  nozzleDiameter: z.string().regex(/^\d+\.?\d*$/, "Invalid nozzle diameter format"),
  temperature: z.string().regex(/^\d+\.?\d*$/, "Invalid temperature format"),
  gravity: z.string().regex(/^[\d.e\-+]+$/i, "Invalid gravity format"),
});

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);
  
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Validate input
    const rawBody = await req.json();
    const validationResult = calculateSchema.safeParse(rawBody);
    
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

    const { 
      tissueType, 
      viscosity, 
      printSize, 
      nozzleDiameter, 
      temperature, 
      gravity 
    } = validationResult.data;

    // Get the authorization header to extract user info
    const authHeader = req.headers.get("authorization");
    let userId: string | null = null;

    // Create supabase client with user's token if available
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Try to get user from auth header
    if (authHeader) {
      const token = authHeader.replace("Bearer ", "");
      const { data: { user }, error: authError } = await supabase.auth.getUser(token);
      if (!authError && user) {
        userId = user.id;
        console.log("Authenticated user:", userId);
      }
    }

    // Convert inputs
    const mu = parseFloat(viscosity);
    const L = parseFloat(printSize) / 1000;
    const d = parseFloat(nozzleDiameter) / 1000000;
    const r = d / 2;
    const g = parseFloat(gravity);

    // Constants
    const rho = 1050;
    const sigma = 0.05;
    const deltaRho = 50;
    const cellRadius = 10e-6;

    // Calculate print speed
    const v = g < 0.01 ? 0.001 : 0.005;

    // Dimensionless numbers
    const Bo = (rho * g * L * L) / sigma;
    const Ca = (mu * v) / sigma;
    const We = (rho * v * v * L) / sigma;
    const vs = (2 * cellRadius * cellRadius * deltaRho * g) / (9 * mu);
    const Q = Math.PI * r * r * v;
    const gamma = (4 * Q) / (Math.PI * Math.pow(r, 3));
    const Re = (rho * v * d) / mu;

    // Flow stability
    let stability = "Unknown";
    if (Bo < 0.1 && Ca < 0.1 && Re < 2300) {
      stability = "Excellent - Surface tension dominated, laminar flow";
    } else if (Bo < 1 && Ca < 1 && Re < 2300) {
      stability = "Good - Stable with moderate control required";
    } else if (Bo < 10 && Re < 2300) {
      stability = "Fair - Requires careful monitoring";
    } else {
      stability = "Poor - Not recommended for precision bioprinting";
    }

    // Cell viability
    let viability = 100;
    if (gamma > 5000) {
      viability = 75 - (gamma - 5000) / 100;
    } else if (gamma > 1000) {
      viability = 95 - (gamma - 1000) / 200;
    }
    viability = Math.max(70, Math.min(100, viability));

    // Regime
    let regime = "";
    if (g < 0.0001) {
      regime = "Microgravity (ISS-like)";
    } else if (g < 0.01) {
      regime = "Reduced Gravity";
    } else {
      regime = "Earth Gravity (1g)";
    }

    // Pressure
    const L_nozzle = 0.01;
    const pressure = (8 * mu * Q * L_nozzle) / (Math.PI * Math.pow(r, 4)) / 1000;

    const results = {
      bondNumber: Bo,
      capillaryNumber: Ca,
      weberNumber: We,
      printSpeed: v * 1000,
      extrusionPressure: pressure,
      cellViability: viability,
      flowRegime: regime,
      stability: stability
    };

    // Save to database - include user_id if authenticated
    const { data: savedCalc, error: saveError } = await supabase
      .from("calculations")
      .insert({
        user_id: userId,
        tissue_type: tissueType,
        viscosity: parseFloat(viscosity),
        print_size: parseFloat(printSize),
        nozzle_diameter: parseFloat(nozzleDiameter),
        temperature: parseFloat(temperature),
        microgravity: parseFloat(gravity),
        bond_number: Bo,
        capillary_number: Ca,
        weber_number: We,
        print_speed: v * 1000,
        extrusion_pressure: pressure,
        cell_viability: viability,
        flow_regime: regime
      })
      .select()
      .single();

    if (saveError) {
      console.error("Error saving calculation:", saveError);
    } else {
      console.log("Calculation saved with ID:", savedCalc?.id);
    }

    return new Response(
      JSON.stringify({ ...results, calculationId: savedCalc?.id }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Calculate error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { ...getCorsHeaders(req), "Content-Type": "application/json" } }
    );
  }
});
