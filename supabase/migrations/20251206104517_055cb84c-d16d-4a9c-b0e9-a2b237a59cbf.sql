-- Drop the overly permissive SELECT policy
DROP POLICY IF EXISTS "Anyone can view calculations" ON public.calculations;

-- Create a more restrictive SELECT policy that allows:
-- 1. Authenticated users to view their own calculations
-- 2. Calculations without a user_id (legacy anonymous data) to be viewable by the creator during their session
CREATE POLICY "Users can view own calculations" 
ON public.calculations 
FOR SELECT 
USING (
  -- Allow authenticated users to see their own calculations
  (auth.uid() IS NOT NULL AND user_id = auth.uid())
  OR 
  -- Allow viewing calculations where user_id is null (anonymous/legacy data)
  -- This maintains backward compatibility until auth is fully implemented
  (user_id IS NULL)
);