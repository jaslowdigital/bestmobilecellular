import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { PlanWithCarrier } from "@shared/schema";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: searchResults, refetch } = useQuery<PlanWithCarrier[]>({
    queryKey: ['/api/plans/search', { q: searchQuery }],
    enabled: false,
  });

  const handleSearch = () => {
    if (searchQuery.trim()) {
      refetch();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-navy via-charcoal to-slate-800 py-20">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #3B82F6 0%, transparent 50%), radial-gradient(circle at 75% 75%, #06B6D4 0%, transparent 50%)'
          }}
        ></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            The <span className="text-electric">Best Mobile Cellular Plans</span><br />
            Find the <span className="text-cyan-400">Cheapest Plans</span> of 2025
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Compare 100+ wireless plans from major carriers and MVNOs. Save up to $1,200/year with plans starting at{' '}
            <span className="text-green-400 font-semibold">$0/month</span>.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-4xl mx-auto">
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-2xl font-bold text-electric" data-testid="text-plans-count">100+</div>
              <div className="text-sm text-slate-400">Plans Compared</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-2xl font-bold text-green-400" data-testid="text-starting-price">$0</div>
              <div className="text-sm text-slate-400">Starting Price</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-2xl font-bold text-cyan-400" data-testid="text-carriers-count">50+</div>
              <div className="text-sm text-slate-400">Carriers</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
              <div className="text-2xl font-bold text-purple-400" data-testid="text-avg-savings">$1200</div>
              <div className="text-sm text-slate-400">Avg. Savings/Year</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-800 rounded-lg p-2 border border-slate-600">
              <div className="flex">
                <input 
                  type="text" 
                  placeholder="Search by carrier, price, or data amount..." 
                  className="flex-1 bg-transparent px-4 py-3 text-white placeholder-slate-400 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  data-testid="input-search"
                />
                <button 
                  className="bg-electric hover:bg-blue-600 px-6 py-3 rounded-md font-medium transition-colors"
                  onClick={handleSearch}
                  data-testid="button-search"
                >
                  <i className="fas fa-search mr-2"></i>Search Plans
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
