-- Add DELETE and UPDATE policies for chat_messages table
-- These policies verify session ownership through the chat_sessions table

-- Allow users to delete messages in their own sessions
CREATE POLICY "Users can delete messages in own sessions"
ON chat_messages FOR DELETE
USING (EXISTS (
  SELECT 1 FROM chat_sessions
  WHERE chat_sessions.id = chat_messages.session_id
    AND auth.uid() IS NOT NULL
    AND chat_sessions.user_id = auth.uid()
));

-- Allow users to update messages in their own sessions
CREATE POLICY "Users can update messages in own sessions"
ON chat_messages FOR UPDATE
USING (EXISTS (
  SELECT 1 FROM chat_sessions
  WHERE chat_sessions.id = chat_messages.session_id
    AND auth.uid() IS NOT NULL
    AND chat_sessions.user_id = auth.uid()
))
WITH CHECK (EXISTS (
  SELECT 1 FROM chat_sessions
  WHERE chat_sessions.id = chat_messages.session_id
    AND auth.uid() IS NOT NULL
    AND chat_sessions.user_id = auth.uid()
));

-- Add DELETE policy for chat_sessions table
CREATE POLICY "Users can delete own sessions"
ON chat_sessions FOR DELETE
USING (auth.uid() IS NOT NULL AND user_id = auth.uid());