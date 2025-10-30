import { Shield, Zap, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Smart Routing</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Automatically finds the best path across multiple bridges and exchanges
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Secure & Trusted</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Non-custodial design with audited smart contracts and trusted partners
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Globe className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Multi-Chain</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Support for 8+ blockchains with new networks added regularly
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © 2025 OmniRamp. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Terms
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Docs
            </a>
            <a href="#" className="text-slate-600 hover:text-slate-900 transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
