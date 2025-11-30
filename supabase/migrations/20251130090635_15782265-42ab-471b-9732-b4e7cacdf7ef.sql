-- Create calculations table for storing bioprinting calculations
CREATE TABLE public.calculations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  tissue_type TEXT NOT NULL,
  viscosity DECIMAL NOT NULL,
  print_size DECIMAL NOT NULL,
  nozzle_diameter DECIMAL NOT NULL,
  temperature DECIMAL NOT NULL,
  microgravity DECIMAL NOT NULL,
  bond_number DECIMAL,
  capillary_number DECIMAL,
  weber_number DECIMAL,
  print_speed DECIMAL,
  extrusion_pressure DECIMAL,
  cell_viability DECIMAL,
  flow_regime TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create chat sessions table
CREATE TABLE public.chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID,
  title TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create chat messages table
CREATE TABLE public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.chat_sessions(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.calculations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Calculations policies (allow anyone to create and view - research tool)
CREATE POLICY "Anyone can create calculations"
  ON public.calculations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view calculations"
  ON public.calculations FOR SELECT
  USING (true);

-- Chat sessions policies (allow anyone - research tool)
CREATE POLICY "Anyone can create chat sessions"
  ON public.chat_sessions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view chat sessions"
  ON public.chat_sessions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update chat sessions"
  ON public.chat_sessions FOR UPDATE
  USING (true);

-- Chat messages policies (allow anyone - research tool)
CREATE POLICY "Anyone can create messages"
  ON public.chat_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view messages"
  ON public.chat_messages FOR SELECT
  USING (true);

-- Create indexes for performance
CREATE INDEX idx_calculations_created_at ON public.calculations(created_at DESC);
CREATE INDEX idx_chat_sessions_created_at ON public.chat_sessions(created_at DESC);
CREATE INDEX idx_chat_messages_session_id ON public.chat_messages(session_id);
CREATE INDEX idx_chat_messages_created_at ON public.chat_messages(created_at);