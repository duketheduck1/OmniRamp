import { useEffect, useState } from 'react';
import { TrendingUp, DollarSign, Activity, ArrowUpRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Stats {
  totalVolume: number;
  totalTransactions: number;
  avgTransactionSize: number;
  completedRate: number;
}

export function StatsDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalVolume: 0,
    totalTransactions: 0,
    avgTransactionSize: 0,
    completedRate: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);

      const { data: transactions, error } = await supabase
        .from('transactions')
        .select('to_amount, status');

      if (error) throw error;

      if (transactions) {
        const totalVolume = transactions.reduce((sum, tx) => sum + parseFloat(tx.to_amount.toString()), 0);
        const totalTransactions = transactions.length;
        const completedTransactions = transactions.filter(tx => tx.status === 'completed').length;
        const avgTransactionSize = totalTransactions > 0 ? totalVolume / totalTransactions : 0;
        const completedRate = totalTransactions > 0 ? (completedTransactions / totalTransactions) * 100 : 0;

        setStats({
          totalVolume,
          totalTransactions,
          avgTransactionSize,
          completedRate,
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <DollarSign className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
            <ArrowUpRight className="w-3 h-3" />
            <span>All time</span>
          </div>
        </div>
        <p className="text-sm text-blue-100 mb-1">Total Volume</p>
        <p className="text-3xl font-bold">{formatCurrency(stats.totalVolume)}</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
            <ArrowUpRight className="w-3 h-3" />
            <span>Total</span>
          </div>
        </div>
        <p className="text-sm text-green-100 mb-1">Transactions</p>
        <p className="text-3xl font-bold">{stats.totalTransactions}</p>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
            <ArrowUpRight className="w-3 h-3" />
            <span>Average</span>
          </div>
        </div>
        <p className="text-sm text-purple-100 mb-1">Avg Transaction</p>
        <p className="text-3xl font-bold">{formatCurrency(stats.avgTransactionSize)}</p>
      </div>

      <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1 text-xs bg-white/20 px-2 py-1 rounded-full">
            <span>{stats.completedRate.toFixed(0)}%</span>
          </div>
        </div>
        <p className="text-sm text-cyan-100 mb-1">Success Rate</p>
        <p className="text-3xl font-bold">{stats.completedRate.toFixed(1)}%</p>
      </div>
    </div>
  );
}
