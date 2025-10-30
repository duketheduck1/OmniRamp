import { useState, useEffect } from 'react';
import { ChevronDown, Search, X, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Token {
  symbol: string;
  chain?: string;
  name?: string;
  logo: string;
}

interface TokenSelectorProps {
  token: Token;
  onSelect: (token: Token) => void;
  type: 'crypto' | 'fiat';
}

export function TokenSelector({ token, onSelect, type }: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [options, setOptions] = useState<Token[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchOptions();
    }
  }, [isOpen, type]);

  const fetchOptions = async () => {
    setLoading(true);
    try {
      if (type === 'crypto') {
        const { data, error } = await supabase
          .from('tokens')
          .select(`
            symbol,
            name,
            logo,
            chain:chains!chain_id (name)
          `)
          .eq('is_active', true);

        if (error) throw error;

        const tokens = data?.map((t: any) => ({
          symbol: t.symbol,
          name: t.name,
          logo: t.logo,
          chain: t.chain.name,
        })) || [];

        setOptions(tokens);
      } else {
        const { data, error } = await supabase
          .from('fiat_currencies')
          .select('symbol, name, logo')
          .eq('is_active', true);

        if (error) throw error;

        setOptions(data || []);
      }
    } catch (error) {
      console.error('Error fetching options:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredOptions = options.filter(option =>
    option.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (option.name && option.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSelect = (selectedToken: Token) => {
    onSelect(selectedToken);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 border border-slate-200 hover:border-blue-300 transition-all"
      >
        <span className="text-lg">{token.logo}</span>
        <span className="font-semibold text-slate-900">{token.symbol}</span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">
                  Select {type === 'crypto' ? 'Token' : 'Currency'}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {loading ? (
                <div className="p-8 flex justify-center">
                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                </div>
              ) : filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <button
                    key={option.symbol}
                    onClick={() => handleSelect(option)}
                    className="w-full flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors text-left"
                  >
                    <span className="text-2xl">{option.logo}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-900">{option.symbol}</div>
                      <div className="text-xs text-slate-500">
                        {option.chain || option.name}
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center text-slate-500 text-sm">
                  No results found
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
