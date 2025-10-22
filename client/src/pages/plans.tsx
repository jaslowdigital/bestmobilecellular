import Header from "@/components/header";
import Footer from "@/components/footer";
import PlanFilters from "@/components/plan-filters";
import PlanCard from "@/components/plan-card";
import { useQuery } from "@tanstack/react-query";
import type { PlanWithCarrier } from "@shared/schema";
import { useState } from "react";

export default function Plans() {
  const [filters, setFilters] = useState({});
  
  const { data: plans = [], isLoading } = useQuery<PlanWithCarrier[]>({
    queryKey: ['/api/plans'],
  });

  const { data: filteredPlans = [] } = useQuery<PlanWithCarrier[]>({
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
      
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">The Best Mobile Cellular Plans</h1>
            <p className="text-xl text-slate-300">
              Compare plans from over 50 carriers to find your perfect match
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <PlanFilters onFilterChange={handleFilterChange} />
            
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Available Plans</h2>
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
                      <div className="h-32 bg-slate-700 rounded mb-4"></div>
                      <div className="h-4 bg-slate-700 rounded mb-2"></div>
                      <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                    </div>
                  ))
                ) : plansToShow.length > 0 ? (
                  plansToShow.map((plan) => (
                    <PlanCard key={plan.id} plan={plan} />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <i className="fas fa-search text-4xl text-slate-600 mb-4"></i>
                    <h3 className="text-xl font-semibold text-slate-400 mb-2">No plans found</h3>
                    <p className="text-slate-500">Try adjusting your filters to see more options</p>
                  </div>
                )}
              </div>

              {/* Info Section */}
              <div className="mt-12 grid md:grid-cols-2 gap-8">
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-4">
                    <i className="fas fa-info-circle mr-2"></i>How to Choose
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Consider your data usage patterns</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Check network coverage in your area</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Compare total costs including fees</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Read the fine print for restrictions</li>
                  </ul>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-4">
                    <i className="fas fa-lightbulb mr-2"></i>Money-Saving Tips
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    <li><i className="fas fa-dollar-sign text-green-400 mr-2"></i>MVNOs often offer better value than major carriers</li>
                    <li><i className="fas fa-dollar-sign text-green-400 mr-2"></i>Consider prepaid plans to avoid contracts</li>
                    <li><i className="fas fa-dollar-sign text-green-400 mr-2"></i>Family plans can reduce per-line costs</li>
                    <li><i className="fas fa-dollar-sign text-green-400 mr-2"></i>Look for promotional pricing and discounts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}