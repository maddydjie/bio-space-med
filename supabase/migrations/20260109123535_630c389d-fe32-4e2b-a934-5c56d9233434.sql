-- Add DELETE and UPDATE policies for calculations table to allow users control over their data

-- Allow users to delete their own calculations (required for GDPR compliance)
CREATE POLICY "Users can delete own calculations"
ON calculations FOR DELETE
USING (auth.uid() IS NOT NULL AND user_id = auth.uid());

-- Allow users to update their own calculations
CREATE POLICY "Users can update own calculations"
ON calculations FOR UPDATE
USING (auth.uid() IS NOT NULL AND user_id = auth.uid())
WITH CHECK (user_id = auth.uid());