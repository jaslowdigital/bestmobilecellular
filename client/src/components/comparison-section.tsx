import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { PlanWithCarrier } from "@shared/schema";

export default function ComparisonSection() {
  const [recommendationFilters, setRecommendationFilters] = useState({
    dataUsage: '',
    budget: '',
    primaryUse: '',
  });

  const { data: featuredPlans = [] } = useQuery<PlanWithCarrier[]>({
    queryKey: ['/api/plans'],
    select: (data) => data.slice(0, 4), // Show top 4 plans for comparison
  });

  const { data: recommendations = [], refetch: getRecommendations } = useQuery<PlanWithCarrier[]>({
    queryKey: ['/api/plans/recommend', recommendationFilters],
    queryFn: async () => {
      const response = await fetch('/api/plans/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recommendationFilters),
      });
      if (!response.ok) throw new Error('Failed to get recommendations');
      return response.json();
    },
    enabled: false,
  });

  const handleGetRecommendation = () => {
    if (recommendationFilters.dataUsage && recommendationFilters.budget && recommendationFilters.primaryUse) {
      getRecommendations();
    }
  };

  const getNetworkColor = (hostNetwork: string | null) => {
    switch (hostNetwork) {
      case 'Verizon': return 'text-red-500';
      case 'T-Mobile': return 'text-pink-500';
      case 'AT&T': return 'text-blue-500';
      default: return 'text-purple-400';
    }
  };

  return (
    <section id="compare" className="py-16 bg-gradient-to-br from-slate-900 to-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Plan Comparison Tool</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Compare up to 4 plans side-by-side to find the perfect match for your needs.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden mb-12">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-slate-300">Feature</th>
                  {featuredPlans.map((plan) => (
                    <th key={plan.id} className="px-6 py-4 text-center text-sm font-medium text-slate-300">
                      {plan.carrier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-white">Monthly Price</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className="px-6 py-4 text-center text-sm text-electric font-bold">
                      ${(plan.price / 100).toFixed(0)}
                    </td>
                  ))}
                </tr>
                <tr className="bg-slate-800/50">
                  <td className="px-6 py-4 text-sm font-medium text-white">Data Allowance</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className="px-6 py-4 text-center text-sm text-slate-300">
                      {plan.dataAmount}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-white">Network</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className={`px-6 py-4 text-center text-sm ${getNetworkColor(plan.carrier.hostNetwork)}`}>
                      {plan.carrier.hostNetwork || plan.carrier.name}
                    </td>
                  ))}
                </tr>
                <tr className="bg-slate-800/50">
                  <td className="px-6 py-4 text-sm font-medium text-white">5G Access</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className="px-6 py-4 text-center text-sm">
                      {plan.networkType.includes('5G') ? (
                        <i className="fas fa-check text-green-400"></i>
                      ) : (
                        <i className="fas fa-times text-red-400"></i>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-white">Hotspot</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className="px-6 py-4 text-center text-sm">
                      {plan.hotspotIncluded ? (
                        <span className="text-green-400">
                          {plan.hotspotDetails || <i className="fas fa-check"></i>}
                        </span>
                      ) : (
                        <i className="fas fa-times text-red-400"></i>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="bg-slate-800/50">
                  <td className="px-6 py-4 text-sm font-medium text-white">Contract</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className="px-6 py-4 text-center text-sm">
                      <span className={plan.contractRequired ? 'text-yellow-400' : 'text-green-400'}>
                        {plan.contractRequired ? plan.contractLength : 'None'}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm font-medium text-white">Get Plan</td>
                  {featuredPlans.map((plan) => (
                    <td key={plan.id} className="px-6 py-4 text-center">
                      <Button
                        size="sm"
                        className="bg-electric hover:bg-blue-600"
                        onClick={() => window.open(plan.affiliateUrl, '_blank')}
                        data-testid={`button-compare-get-plan-${plan.id}`}
                      >
                        {plan.price === 0 ? 'Get Free' : 'Get Plan'}
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Recommendation Engine */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-xl font-semibold mb-6">Find Your Perfect Plan</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Data Usage</label>
              <Select 
                value={recommendationFilters.dataUsage}
                onValueChange={(value) => setRecommendationFilters(prev => ({ ...prev, dataUsage: value }))}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white" data-testid="select-data-usage">
                  <SelectValue placeholder="Select data usage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="less-than-1gb">Less than 1GB</SelectItem>
                  <SelectItem value="1-5gb">1-5GB</SelectItem>
                  <SelectItem value="5-15gb">5-15GB</SelectItem>
                  <SelectItem value="15gb-plus">15GB+</SelectItem>
                  <SelectItem value="unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Budget Range</label>
              <Select 
                value={recommendationFilters.budget}
                onValueChange={(value) => setRecommendationFilters(prev => ({ ...prev, budget: value }))}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white" data-testid="select-budget">
                  <SelectValue placeholder="Select budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-15">$0-15/month</SelectItem>
                  <SelectItem value="16-30">$16-30/month</SelectItem>
                  <SelectItem value="31-50">$31-50/month</SelectItem>
                  <SelectItem value="50-plus">$50+/month</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Primary Use</label>
              <Select 
                value={recommendationFilters.primaryUse}
                onValueChange={(value) => setRecommendationFilters(prev => ({ ...prev, primaryUse: value }))}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white" data-testid="select-primary-use">
                  <SelectValue placeholder="Select primary use" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic calls/texts</SelectItem>
                  <SelectItem value="social-media">Social media</SelectItem>
                  <SelectItem value="streaming">Streaming video</SelectItem>
                  <SelectItem value="business">Business use</SelectItem>
                  <SelectItem value="heavy-data">Heavy data user</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Button 
              onClick={handleGetRecommendation}
              className="bg-electric hover:bg-blue-600 px-8 py-3"
              disabled={!recommendationFilters.dataUsage || !recommendationFilters.budget || !recommendationFilters.primaryUse}
              data-testid="button-get-recommendation"
            >
              Get My Recommendation
            </Button>
          </div>

          {/* Recommendations Results */}
          {recommendations.length > 0 && (
            <div className="mt-8">
              <h4 className="text-lg font-semibold mb-4">Recommended for You:</h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendations.map((plan) => (
                  <div key={plan.id} className="bg-slate-700 rounded-lg p-4 border border-slate-600">
                    <h5 className="font-medium text-white">{plan.carrier.name}</h5>
                    <p className="text-slate-300 text-sm">{plan.name}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-electric font-bold">${(plan.price / 100).toFixed(0)}/mo</span>
                      <span className="text-slate-400 text-sm">{plan.dataAmount}</span>
                    </div>
                    <Button
                      size="sm"
                      className="w-full mt-3 bg-electric hover:bg-blue-600"
                      onClick={() => window.open(plan.affiliateUrl, '_blank')}
                    >
                      Get Plan
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
