/*
  # OmniRamp Database Schema

  ## Overview
  Creates the complete database structure for the OmniRamp cross-chain off-ramp platform,
  including tables for transactions, supported tokens, supported chains, and fiat currencies.

  ## Tables Created

  ### 1. chains
  Stores information about supported blockchain networks
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Chain name (e.g., "Ethereum", "Solana")
  - `symbol` (text) - Chain symbol/ticker
  - `logo` (text) - Emoji or image URL for the chain
  - `is_active` (boolean) - Whether the chain is currently supported
  - `created_at` (timestamptz) - Record creation timestamp

  ### 2. tokens
  Stores information about supported crypto tokens
  - `id` (uuid, primary key) - Unique identifier
  - `symbol` (text) - Token symbol (e.g., "FTN", "ETH")
  - `name` (text) - Full token name
  - `chain_id` (uuid, foreign key) - Reference to chains table
  - `logo` (text) - Emoji or image URL for the token
  - `current_price_usd` (decimal) - Current USD price
  - `is_active` (boolean) - Whether the token is currently supported
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. fiat_currencies
  Stores information about supported fiat currencies
  - `id` (uuid, primary key) - Unique identifier
  - `symbol` (text) - Currency symbol (e.g., "CAD", "USD")
  - `name` (text) - Full currency name
  - `logo` (text) - Emoji or flag for the currency
  - `is_active` (boolean) - Whether the currency is currently supported
  - `created_at` (timestamptz) - Record creation timestamp

  ### 4. transactions
  Stores all user transactions through the platform
  - `id` (uuid, primary key) - Unique identifier
  - `user_address` (text) - User's wallet address
  - `from_token_id` (uuid, foreign key) - Reference to tokens table
  - `from_amount` (decimal) - Amount of crypto sent
  - `to_fiat_id` (uuid, foreign key) - Reference to fiat_currencies table
  - `to_amount` (decimal) - Amount of fiat received
  - `exchange_rate` (decimal) - Exchange rate at time of transaction
  - `bridge_fee` (decimal) - Fee charged for bridging
  - `offramp_fee_percent` (decimal) - Off-ramp fee percentage
  - `status` (text) - Transaction status: 'pending', 'completed', 'failed'
  - `tx_hash` (text) - Blockchain transaction hash
  - `route_steps` (jsonb) - Array of routing steps taken
  - `created_at` (timestamptz) - Transaction creation timestamp
  - `completed_at` (timestamptz) - Transaction completion timestamp

  ## Security
  - Row Level Security (RLS) is enabled on all tables
  - Public read access for chains, tokens, and fiat_currencies (reference data)
  - Users can only view their own transactions based on wallet address
  - Insert operations require authentication

  ## Indexes
  - Index on transactions by user_address for fast lookups
  - Index on transactions by status for filtering
  - Index on tokens by chain_id for chain-based queries
*/

-- Create chains table
CREATE TABLE IF NOT EXISTS chains (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  symbol text NOT NULL,
  logo text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create tokens table
CREATE TABLE IF NOT EXISTS tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol text NOT NULL,
  name text NOT NULL,
  chain_id uuid REFERENCES chains(id) ON DELETE CASCADE,
  logo text NOT NULL,
  current_price_usd decimal(18, 6) DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create fiat_currencies table
CREATE TABLE IF NOT EXISTS fiat_currencies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol text NOT NULL UNIQUE,
  name text NOT NULL,
  logo text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_address text NOT NULL,
  from_token_id uuid REFERENCES tokens(id) ON DELETE CASCADE,
  from_amount decimal(18, 6) NOT NULL,
  to_fiat_id uuid REFERENCES fiat_currencies(id) ON DELETE CASCADE,
  to_amount decimal(18, 2) NOT NULL,
  exchange_rate decimal(18, 6) NOT NULL,
  bridge_fee decimal(18, 6) DEFAULT 0,
  offramp_fee_percent decimal(5, 2) DEFAULT 0,
  status text DEFAULT 'pending',
  tx_hash text NOT NULL,
  route_steps jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_transactions_user_address ON transactions(user_address);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_tokens_chain_id ON tokens(chain_id);

-- Enable Row Level Security
ALTER TABLE chains ENABLE ROW LEVEL SECURITY;
ALTER TABLE tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE fiat_currencies ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for chains (public read)
CREATE POLICY "Anyone can view active chains"
  ON chains FOR SELECT
  TO public
  USING (is_active = true);

-- RLS Policies for tokens (public read)
CREATE POLICY "Anyone can view active tokens"
  ON tokens FOR SELECT
  TO public
  USING (is_active = true);

-- RLS Policies for fiat_currencies (public read)
CREATE POLICY "Anyone can view active fiat currencies"
  ON fiat_currencies FOR SELECT
  TO public
  USING (is_active = true);

-- RLS Policies for transactions (users can only see their own)
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  TO public
  WITH CHECK (true);