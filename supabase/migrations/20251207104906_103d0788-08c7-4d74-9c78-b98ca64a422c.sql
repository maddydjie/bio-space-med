-- Fix the unrestricted INSERT policy on calculations table
DROP POLICY IF EXISTS "Anyone can create calculations" ON calculations;

-- Create a proper INSERT policy that enforces user_id ownership
CREATE POLICY "Users create calculations with correct user_id"
ON calculations FOR INSERT
WITH CHECK (user_id IS NULL OR user_id = auth.uid());