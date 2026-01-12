-- Fix PUBLIC_DATA_EXPOSURE: Remove anonymous access to calculations
-- Drop the existing permissive policies that allow NULL user_id access

-- Drop existing SELECT policy that allows NULL user_id
DROP POLICY IF EXISTS "Users can view own calculations" ON calculations;

-- Drop existing INSERT policy that allows NULL user_id
DROP POLICY IF EXISTS "Users create calculations with correct user_id" ON calculations;

-- Create new strict SELECT policy - only authenticated users can view their own calculations
CREATE POLICY "Users can view own calculations"
ON calculations FOR SELECT
USING (auth.uid() IS NOT NULL AND user_id = auth.uid());

-- Create new strict INSERT policy - require authentication and correct user_id
CREATE POLICY "Users can create own calculations"
ON calculations FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL AND user_id = auth.uid());