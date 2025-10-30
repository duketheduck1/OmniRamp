export interface Database {
  public: {
    Tables: {
      chains: {
        Row: {
          id: string;
          name: string;
          symbol: string;
          logo: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          symbol: string;
          logo: string;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          symbol?: string;
          logo?: string;
          is_active?: boolean;
          created_at?: string;
        };
      };
      tokens: {
        Row: {
          id: string;
          symbol: string;
          name: string;
          chain_id: string;
          logo: string;
          current_price_usd: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          symbol: string;
          name: string;
          chain_id: string;
          logo: string;
          current_price_usd?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          symbol?: string;
          name?: string;
          chain_id?: string;
          logo?: string;
          current_price_usd?: number;
          is_active?: boolean;
          created_at?: string;
        };
      };
      fiat_currencies: {
        Row: {
          id: string;
          symbol: string;
          name: string;
          logo: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          symbol: string;
          name: string;
          logo: string;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          symbol?: string;
          name?: string;
          logo?: string;
          is_active?: boolean;
          created_at?: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          user_address: string;
          from_token_id: string;
          from_amount: number;
          to_fiat_id: string;
          to_amount: number;
          exchange_rate: number;
          bridge_fee: number;
          offramp_fee_percent: number;
          status: 'pending' | 'completed' | 'failed';
          tx_hash: string;
          route_steps: RouteStep[];
          created_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          user_address: string;
          from_token_id: string;
          from_amount: number;
          to_fiat_id: string;
          to_amount: number;
          exchange_rate: number;
          bridge_fee?: number;
          offramp_fee_percent?: number;
          status?: 'pending' | 'completed' | 'failed';
          tx_hash: string;
          route_steps?: RouteStep[];
          created_at?: string;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          user_address?: string;
          from_token_id?: string;
          from_amount?: number;
          to_fiat_id?: string;
          to_amount?: number;
          exchange_rate?: number;
          bridge_fee?: number;
          offramp_fee_percent?: number;
          status?: 'pending' | 'completed' | 'failed';
          tx_hash?: string;
          route_steps?: RouteStep[];
          created_at?: string;
          completed_at?: string | null;
        };
      };
    };
  };
}

export interface RouteStep {
  step: number;
  action: string;
  from?: string;
  to?: string;
  description?: string;
  status: string;
}

export type Chain = Database['public']['Tables']['chains']['Row'];
export type Token = Database['public']['Tables']['tokens']['Row'];
export type FiatCurrency = Database['public']['Tables']['fiat_currencies']['Row'];
export type Transaction = Database['public']['Tables']['transactions']['Row'];
