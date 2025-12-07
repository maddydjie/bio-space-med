-- Fix chat_sessions RLS policies
DROP POLICY IF EXISTS "Anyone can view chat sessions" ON chat_sessions;
DROP POLICY IF EXISTS "Anyone can update chat sessions" ON chat_sessions;
DROP POLICY IF EXISTS "Anyone can create chat sessions" ON chat_sessions;

-- Users can view their own sessions OR sessions with null user_id (anonymous)
CREATE POLICY "Users can view own sessions"
ON chat_sessions FOR SELECT
USING ((auth.uid() IS NOT NULL AND user_id = auth.uid()) OR user_id IS NULL);

-- Users can only update their own sessions
CREATE POLICY "Users can update own sessions"
ON chat_sessions FOR UPDATE
USING (auth.uid() IS NOT NULL AND user_id = auth.uid());

-- Users can create sessions with their own user_id or null for anonymous
CREATE POLICY "Users can create own sessions"
ON chat_sessions FOR INSERT
WITH CHECK (user_id IS NULL OR user_id = auth.uid());

-- Fix chat_messages RLS policies
DROP POLICY IF EXISTS "Anyone can view messages" ON chat_messages;
DROP POLICY IF EXISTS "Anyone can create messages" ON chat_messages;

-- Users can view messages from sessions they own or anonymous sessions
CREATE POLICY "Users can view messages in own sessions"
ON chat_messages FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM chat_sessions 
    WHERE chat_sessions.id = chat_messages.session_id 
    AND ((auth.uid() IS NOT NULL AND chat_sessions.user_id = auth.uid()) OR chat_sessions.user_id IS NULL)
  )
);

-- Users can create messages in sessions they own or anonymous sessions
CREATE POLICY "Users can create messages in own sessions"
ON chat_messages FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM chat_sessions 
    WHERE chat_sessions.id = chat_messages.session_id 
    AND ((auth.uid() IS NOT NULL AND chat_sessions.user_id = auth.uid()) OR chat_sessions.user_id IS NULL)
  )
);