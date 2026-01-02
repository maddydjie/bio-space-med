-- Drop existing permissive RLS policies that allow access to NULL user_id data
DROP POLICY IF EXISTS "Users can view own sessions" ON public.chat_sessions;
DROP POLICY IF EXISTS "Users can create own sessions" ON public.chat_sessions;
DROP POLICY IF EXISTS "Users can view messages in own sessions" ON public.chat_messages;
DROP POLICY IF EXISTS "Users can create messages in own sessions" ON public.chat_messages;

-- Create stricter RLS policies that require authentication
-- chat_sessions: Only authenticated users can view their own sessions
CREATE POLICY "Users can view own sessions" 
ON public.chat_sessions 
FOR SELECT 
USING (auth.uid() IS NOT NULL AND user_id = auth.uid());

-- chat_sessions: Only authenticated users can create sessions with their user_id
CREATE POLICY "Users can create own sessions" 
ON public.chat_sessions 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL AND user_id = auth.uid());

-- chat_messages: Only authenticated users can view messages in their own sessions
CREATE POLICY "Users can view messages in own sessions" 
ON public.chat_messages 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM chat_sessions 
    WHERE chat_sessions.id = chat_messages.session_id 
    AND auth.uid() IS NOT NULL 
    AND chat_sessions.user_id = auth.uid()
  )
);

-- chat_messages: Only authenticated users can create messages in their own sessions
CREATE POLICY "Users can create messages in own sessions" 
ON public.chat_messages 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM chat_sessions 
    WHERE chat_sessions.id = chat_messages.session_id 
    AND auth.uid() IS NOT NULL 
    AND chat_sessions.user_id = auth.uid()
  )
);