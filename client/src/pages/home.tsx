import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import PlanFilters from "@/components/plan-filters";
import CarrierNetworkSection from "@/components/carrier-network-section";
import CoverageSection from "@/components/coverage-section";
import ComparisonSection from "@/components/comparison-section";
import FaqSection from "@/components/faq-section";
import Footer from "@/components/footer";
import { useQuery } from "@tanstack/react-query";
import type { PlanWithCarrier } from "@shared/schema";
import { useState } from "react";

export default function Home() {
  const [filters, setFilters] = useState({});
  
  const { data: plans = [], isLoading } = useQuery<PlanWithCarrier[]>({
    queryKey: ['/api/plans'],
  });

  const { data: filteredPlans = [], refetch: refetchFiltered } = useQuery<PlanWithCarrier[]>({
    queryKey: ['/api/plans/filter', filters],
    queryFn: async () => {
      const response = await fetch('/api/plans/filter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters),
      });
      if (!response.ok) throw new Error('Failed to filter plans');
      return response.json();
    },
    enabled: Object.keys(filters).length > 0,
  });

  const plansToShow = Object.keys(filters).length > 0 ? filteredPlans : plans;

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      <HeroSection />
      
      <section id="plans" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <PlanFilters onFilterChange={handleFilterChange} />
            
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Best Deals Found</h2>
                <div className="text-sm text-slate-400">
                  {isLoading ? "Loading..." : `${plansToShow.length} plans found`}
                </div>
              </div>

              {/* Featured "Best Deals" Banner */}
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg p-4 mb-6 border border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      <i className="fas fa-star text-yellow-400 mr-2"></i>Editor's Choice
                    </h3>
                    <p className="text-sm text-green-100">Top unbeatable deals this month</p>
                  </div>
                  <i className="fas fa-award text-2xl text-yellow-400"></i>
                </div>
              </div>

              {/* Plans Grid */}
              <div className="grid gap-6">
                {isLoading ? (
                  Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="bg-slate-800 rounded-xl border border-slate-600 p-6 animate-pulse">
                      <div className="h-6 bg-slate-700 rounded mb-4"></div>
                      <div className="h-4 bg-slate-700 rounded mb-2"></div>
                      <div className="h-4 bg-slate-700 rounded w-2/3"></div>
                    </div>
                  ))
                ) : (
                  plansToShow.map((plan) => (
                    <PlanCard key={plan.id} plan={plan} />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CarrierNetworkSection />
      <CoverageSection />
      <ComparisonSection />
      <FaqSection />
      <Footer />
    </div>
  );
}

function PlanCard({ plan }: { plan: PlanWithCarrier }) {
  const handleAffiliateClick = async () => {
    // Track affiliate click
    try {
      await fetch('/api/affiliate/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carrierId: plan.carrierId,
          planId: plan.id,
        }),
      });
      
      // Redirect to affiliate URL
      window.open(plan.affiliateUrl, '_blank');
    } catch (error) {
      console.error('Failed to track affiliate click:', error);
      // Still redirect even if tracking fails
      window.open(plan.affiliateUrl, '_blank');
    }
  };

  const getNetworkColor = (hostNetwork: string | null) => {
    switch (hostNetwork) {
      case 'Verizon': return 'text-red-500';
      case 'T-Mobile': return 'text-pink-500';
      case 'AT&T': return 'text-blue-500';
      default: return 'text-purple-500';
    }
  };

  const getBadgeColor = (price: number) => {
    if (price === 0) return 'bg-green-600';
    if (price <= 1500) return 'bg-blue-600';
    if (plan.isPromotional) return 'bg-red-600';
    return 'bg-slate-600';
  };

  const getBadgeText = (price: number) => {
    if (price === 0) return 'FREE';
    if (price <= 1500) return 'POPULAR';
    if (plan.isPromotional) return 'LIMITED TIME';
    return 'FEATURED';
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-600 p-6 hover:border-electric transition-colors relative">
      <div className="absolute top-4 right-4">
        <span className={`${getBadgeColor(plan.price)} text-white px-3 py-1 rounded-full text-sm font-medium`}>
          {getBadgeText(plan.price)}
        </span>
      </div>
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{plan.carrier.name}</h3>
          <p className="text-slate-400 text-sm">{plan.carrier.hostNetwork} Network • {plan.carrier.type}</p>
          <div className="flex items-center mt-2">
            <span className={`bg-opacity-20 px-2 py-1 rounded text-xs mr-2 ${getNetworkColor(plan.carrier.hostNetwork)} bg-current`}>
              {plan.networkType}
            </span>
            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">
              {plan.contractRequired ? plan.contractLength : 'No Contract'}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-electric">${(plan.price / 100).toFixed(0)}</div>
          <div className="text-sm text-slate-400">/month</div>
          {plan.originalPrice && (
            <div className="text-xs text-slate-500 line-through">
              Originally ${(plan.originalPrice / 100).toFixed(0)}
            </div>
          )}
        </div>
      </div>
      
      <div className="mb-4">
        <h4 className="font-medium text-white mb-2">What's Included:</h4>
        <ul className="space-y-1 text-sm text-slate-300">
          <li><i className="fas fa-check text-green-400 mr-2"></i>{plan.dataAmount} data</li>
          {plan.features?.map((feature, index) => (
            <li key={index}><i className="fas fa-check text-green-400 mr-2"></i>{feature}</li>
          ))}
          {plan.restrictions?.map((restriction, index) => (
            <li key={index}><i className="fas fa-info text-blue-400 mr-2"></i>{restriction}</li>
          ))}
        </ul>
      </div>
      
      {plan.promotionalNote && (
        <div className="mb-3">
          <div className="bg-slate-700 rounded-lg p-3">
            <div className="text-xs text-slate-400 mb-1">Special Offer:</div>
            <div className="text-sm text-green-400">{plan.promotionalNote}</div>
          </div>
        </div>
      )}
      
      <div className="flex space-x-3">
        <button 
          onClick={handleAffiliateClick}
          className="flex-1 bg-electric hover:bg-blue-600 py-3 px-4 rounded-md font-medium transition-colors"
          data-testid={`button-get-deal-${plan.id}`}
        >
          Get This Deal <i className="fas fa-external-link-alt ml-2"></i>
        </button>
        <button className="px-4 py-3 border border-slate-600 rounded-md hover:border-slate-500 transition-colors">
          <i className="fas fa-heart"></i>
        </button>
      </div>
    </div>
  );
}
