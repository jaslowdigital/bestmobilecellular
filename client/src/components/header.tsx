import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-charcoal border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-electric">
              <i className="fas fa-signal mr-2"></i>Best Mobile Cellular
            </h1>
            <span className="ml-2 text-sm text-slate-400">Find the cheapest plans</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="/plans" className="text-slate-300 hover:text-white transition-colors" data-testid="link-plans">
              Plans
            </a>
            <a href="/carriers" className="text-slate-300 hover:text-white transition-colors" data-testid="link-carriers">
              Carriers
            </a>
            <a href="/coverage" className="text-slate-300 hover:text-white transition-colors" data-testid="link-coverage">
              Coverage
            </a>
            <a href="/compare" className="text-slate-300 hover:text-white transition-colors" data-testid="link-compare">
              Compare
            </a>
          </nav>
          
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <i className="fas fa-bars text-white"></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-700">
            <nav className="flex flex-col space-y-4">
              <a href="/plans" className="text-slate-300 hover:text-white transition-colors">
                Plans
              </a>
              <a href="/carriers" className="text-slate-300 hover:text-white transition-colors">
                Carriers
              </a>
              <a href="/coverage" className="text-slate-300 hover:text-white transition-colors">
                Coverage
              </a>
              <a href="/compare" className="text-slate-300 hover:text-white transition-colors">
                Compare
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
