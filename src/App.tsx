import { useState } from 'react';
import { SwapInterface } from './components/SwapInterface';
import { TransactionHistory } from './components/TransactionHistory';
import { StatsDashboard } from './components/StatsDashboard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState<'swap' | 'history'>('swap');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 animate-fade-in">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <StatsDashboard />

        <div className="mb-8 flex justify-center gap-4 animate-slide-up">
          <button
            onClick={() => setActiveTab('swap')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'swap'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-50 hover:scale-105'
            }`}
          >
            Swap
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'history'
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-slate-600 hover:bg-slate-50 hover:scale-105'
            }`}
          >
            History
          </button>
        </div>

        <div className="animate-fade-in">
          {activeTab === 'swap' ? <SwapInterface /> : <TransactionHistory />}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
