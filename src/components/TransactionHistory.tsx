import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, XCircle, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Transaction } from '../lib/database.types';

interface TransactionWithDetails extends Transaction {
  fromToken: { symbol: string; logo: string };
  fromChain: string;
  toFiat: { symbol: string };
}

export function TransactionHistory() {
  const [transactions, setTransactions] = useState<TransactionWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: txData, error: txError } = await supabase
        .from('transactions')
        .select(`
          *,
          from_token:tokens!from_token_id (
            symbol,
            logo,
            chain:chains!chain_id (name)
          ),
          to_fiat:fiat_currencies!to_fiat_id (symbol)
        `)
        .order('created_at', { ascending: false });

      if (txError) throw txError;

      const formattedTransactions = txData?.map((tx: any) => ({
        ...tx,
        fromToken: {
          symbol: tx.from_token.symbol,
          logo: tx.from_token.logo,
        },
        fromChain: tx.from_token.chain.name,
        toFiat: {
          symbol: tx.to_fiat.symbol,
        },
      })) || [];

      setTransactions(formattedTransactions);
    } catch (err) {
      console.error('Error fetching transactions:', err);
      setError('Failed to load transaction history');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'pending':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'failed':
        return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatTxHash = (hash: string) => {
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12">
          <div className="flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="text-slate-600 font-medium">Loading transactions...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-12">
          <div className="text-center">
            <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 font-medium">{error}</p>
            <button
              onClick={fetchTransactions}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-scale-in">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900">Transaction History</h2>
          <p className="text-sm text-slate-500 mt-1">
            View all your cross-chain swap transactions
          </p>
        </div>

        {transactions.length > 0 ? (
          <div className="divide-y divide-slate-200">
            {transactions.map((tx, index) => (
              <div
                key={tx.id}
                className="p-6 hover:bg-slate-50 transition-all duration-300 hover:scale-[1.01] animate-slide-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(tx.status)}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{tx.fromToken.logo}</span>
                        <span className="font-semibold text-slate-900">
                          {tx.from_amount} {tx.fromToken.symbol}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                        <span className="font-semibold text-slate-900">
                          ${tx.to_amount} {tx.toFiat.symbol}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        From {tx.fromChain} • {formatTimestamp(tx.created_at)}
                      </p>
                    </div>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(tx.status)}`}>
                    {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <a
                    href={`https://etherscan.io/tx/${tx.tx_hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    View Transaction
                  </a>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">TX: {formatTxHash(tx.tx_hash)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-600 font-medium">No transactions yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Your swap history will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
