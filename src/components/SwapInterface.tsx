import { useState, useEffect } from 'react';
import { ArrowDown, Info, Zap, Clock, TrendingDown } from 'lucide-react';
import { TokenSelector } from './TokenSelector';
import { RoutePreview } from './RoutePreview';
import { supabase } from '../lib/supabase';

export function SwapInterface() {
  const [fromToken, setFromToken] = useState({ symbol: 'FTN', chain: 'Bahamut', logo: '🔷' });
  const [toFiat, setToFiat] = useState({ symbol: 'CAD', name: 'Canadian Dollar', logo: '🇨🇦' });
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [showRoute, setShowRoute] = useState(false);
  const [tokenPrice, setTokenPrice] = useState(1.35);
  const [chains, setChains] = useState<string[]>([]);

  useEffect(() => {
    fetchChains();
  }, []);

  useEffect(() => {
    if (fromToken.symbol) {
      fetchTokenPrice();
    }
  }, [fromToken.symbol]);

  const fetchChains = async () => {
    try {
      const { data, error } = await supabase
        .from('chains')
        .select('name')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;

      setChains(data?.map(c => c.name) || []);
    } catch (error) {
      console.error('Error fetching chains:', error);
    }
  };

  const fetchTokenPrice = async () => {
    try {
      const { data, error } = await supabase
        .from('tokens')
        .select('current_price_usd')
        .eq('symbol', fromToken.symbol)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setTokenPrice(parseFloat(data.current_price_usd.toString()));
      }
    } catch (error) {
      console.error('Error fetching token price:', error);
    }
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    if (value) {
      setToAmount((parseFloat(value) * tokenPrice).toFixed(2));
    } else {
      setToAmount('');
    }
  };

  const handleSwap = () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    setShowRoute(true);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200 animate-scale-in hover:shadow-2xl transition-all duration-300">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Convert Crypto to Fiat
            </h2>
            <p className="text-sm text-slate-500">
              Swap any token from any chain directly to your bank account
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-slate-600">From</label>
                <span className="text-xs text-slate-500">Balance: 0.00</span>
              </div>

              <div className="flex gap-3 items-center">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => handleFromAmountChange(e.target.value)}
                  placeholder="0.00"
                  className="flex-1 bg-transparent text-2xl font-semibold text-slate-900 outline-none"
                />
                <TokenSelector
                  token={fromToken}
                  onSelect={setFromToken}
                  type="crypto"
                />
              </div>

              <div className="mt-2 text-xs text-slate-500">
                Chain: <span className="font-medium text-slate-700">{fromToken.chain}</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="bg-white border-4 border-slate-100 rounded-full p-2">
                <ArrowDown className="w-5 h-5 text-slate-400" />
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-slate-600">To</label>
                <span className="text-xs text-slate-500">Bank Account</span>
              </div>

              <div className="flex gap-3 items-center">
                <input
                  type="text"
                  value={toAmount}
                  readOnly
                  placeholder="0.00"
                  className="flex-1 bg-transparent text-2xl font-semibold text-slate-900 outline-none"
                />
                <TokenSelector
                  token={toFiat}
                  onSelect={setToFiat}
                  type="fiat"
                />
              </div>

              <div className="mt-2 text-xs text-slate-500">
                Provider: <span className="font-medium text-slate-700">Shakepay</span>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-blue-900 mb-1">Smart Routing</p>
                  <p className="text-blue-700 text-xs leading-relaxed">
                    We automatically find the best path across bridges and exchanges
                    to minimize fees and maximize your output.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-white rounded-lg p-3 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Rate</span>
                </div>
                <p className="font-semibold text-slate-900">
                  1 {fromToken.symbol} = ${tokenPrice.toFixed(2)}
                </p>
              </div>

              <div className="bg-white rounded-lg p-3 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <TrendingDown className="w-3.5 h-3.5" />
                  <span>Fee</span>
                </div>
                <p className="font-semibold text-slate-900">~2.5%</p>
              </div>

              <div className="bg-white rounded-lg p-3 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Time</span>
                </div>
                <p className="font-semibold text-slate-900">~5 min</p>
              </div>
            </div>

            <button
              onClick={handleSwap}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:from-blue-700 hover:to-cyan-600"
            >
              Preview Swap
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 animate-scale-in hover:shadow-xl transition-all duration-300" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Supported Chains</h3>
          <div className="grid grid-cols-4 gap-3">
            {chains.length > 0 ? (
              chains.map((chain) => (
                <div
                  key={chain}
                  className="bg-slate-50 rounded-lg p-3 text-center border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
                >
                  <div className="text-xs font-medium text-slate-700">{chain}</div>
                </div>
              ))
            ) : (
              ['Ethereum', 'Solana', 'Bahamut', 'Polygon', 'Arbitrum', 'Optimism', 'Base', 'BSC'].map((chain) => (
                <div
                  key={chain}
                  className="bg-slate-50 rounded-lg p-3 text-center border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all cursor-pointer"
                >
                  <div className="text-xs font-medium text-slate-700">{chain}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div>
        <RoutePreview
          show={showRoute}
          fromToken={fromToken}
          toFiat={toFiat}
          fromAmount={fromAmount}
          toAmount={toAmount}
          onClose={() => setShowRoute(false)}
        />
      </div>
    </div>
  );
}
