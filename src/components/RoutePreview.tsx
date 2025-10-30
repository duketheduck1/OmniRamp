import { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Clock, DollarSign } from 'lucide-react';

interface RoutePreviewProps {
  show: boolean;
  fromToken: { symbol: string; chain: string; logo: string };
  toFiat: { symbol: string; name: string; logo: string };
  fromAmount: string;
  toAmount: string;
  onClose: () => void;
}

export function RoutePreview({ show, fromToken, toFiat, fromAmount, toAmount, onClose }: RoutePreviewProps) {
  const [executing, setExecuting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  if (!show) return null;

  const steps = [
    { name: 'Bridge to Ethereum', desc: `${fromToken.symbol} → USDC`, status: 'pending' },
    { name: 'Verify Transaction', desc: 'On-chain confirmation', status: 'pending' },
    { name: 'Transfer to Shakepay', desc: 'USDC → Fiat Gateway', status: 'pending' },
    { name: 'Convert to CAD', desc: `Send to bank account`, status: 'pending' },
  ];

  const handleExecute = () => {
    setExecuting(true);

    steps.forEach((_, index) => {
      setTimeout(() => {
        setCurrentStep(index + 1);
        if (index === steps.length - 1) {
          setTimeout(() => {
            setCompleted(true);
            setExecuting(false);
          }, 1500);
        }
      }, (index + 1) * 2000);
    });
  };

  const handleClose = () => {
    setExecuting(false);
    setCurrentStep(0);
    setCompleted(false);
    onClose();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200 sticky top-24 animate-scale-in">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-slate-900">
          {completed ? 'Transaction Complete' : 'Route Preview'}
        </h3>
        <button
          onClick={handleClose}
          className="text-slate-400 hover:text-slate-600 transition-all duration-200 hover:rotate-90"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {!completed ? (
        <>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-6 border border-blue-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">You send</p>
                <p className="text-2xl font-bold text-slate-900">
                  {fromAmount} {fromToken.symbol}
                </p>
                <p className="text-xs text-slate-500 mt-1">on {fromToken.chain}</p>
              </div>
              <ArrowRight className="w-6 h-6 text-slate-400" />
              <div className="text-right">
                <p className="text-sm text-slate-600 mb-1">You receive</p>
                <p className="text-2xl font-bold text-slate-900">
                  ${toAmount} {toFiat.symbol}
                </p>
                <p className="text-xs text-slate-500 mt-1">in your bank</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            {steps.map((step, index) => {
              const isActive = executing && currentStep === index;
              const isDone = currentStep > index;

              return (
                <div
                  key={index}
                  className={`relative rounded-lg p-4 border transition-all ${
                    isActive
                      ? 'bg-blue-50 border-blue-300'
                      : isDone
                      ? 'bg-green-50 border-green-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : isActive ? (
                        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        isDone ? 'text-green-900' : isActive ? 'text-blue-900' : 'text-slate-700'
                      }`}>
                        {step.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{step.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Exchange Rate</span>
              <span className="font-medium text-slate-900">1 {fromToken.symbol} = $1.35</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Bridge Fee</span>
              <span className="font-medium text-slate-900">$0.50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Off-Ramp Fee</span>
              <span className="font-medium text-slate-900">2.0%</span>
            </div>
            <div className="border-t border-slate-200 pt-2 mt-2 flex justify-between">
              <span className="font-medium text-slate-900">Estimated Time</span>
              <span className="font-semibold text-slate-900 flex items-center gap-1">
                <Clock className="w-4 h-4" />
                5-8 minutes
              </span>
            </div>
          </div>

          <button
            onClick={handleExecute}
            disabled={executing}
            className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              executing
                ? 'bg-slate-400 text-white cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] hover:from-blue-700 hover:to-cyan-600'
            }`}
          >
            {executing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <DollarSign className="w-5 h-5" />
                Execute Swap
              </>
            )}
          </button>
        </>
      ) : (
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h4 className="text-xl font-semibold text-slate-900 mb-2">
            Transaction Successful!
          </h4>
          <p className="text-slate-600 mb-1">
            ${toAmount} {toFiat.symbol} is on its way to your bank account
          </p>
          <p className="text-sm text-slate-500 mb-6">
            You should see the funds in 1-2 business days
          </p>

          <button
            onClick={handleClose}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
