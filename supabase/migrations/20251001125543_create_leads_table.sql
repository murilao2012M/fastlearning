/*
  # Create Leads Table for Fast Learning English

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `email` (text, unique, not null)
      - `name` (text, not null)
      - `created_at` (timestamptz, default now())
      - `ebook_sent` (boolean, default false)
      - `source` (text, default 'landing_page')

  2. Security
    - Enable RLS on `leads` table
    - Add policy for inserting new leads (public access for form submission)
    - Add policy for authenticated users to read all leads (admin access)
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  ebook_sent boolean DEFAULT false,
  source text DEFAULT 'landing_page'
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit their email"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read all leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);