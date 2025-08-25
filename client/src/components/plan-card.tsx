import type { PlanWithCarrier } from "@shared/schema";
import { trackEvent } from "@/lib/analytics";

interface PlanCardProps {
  plan: PlanWithCarrier;
}

export default function PlanCard({ plan }: PlanCardProps) {
  const handleAffiliateClick = async () => {
    // Track affiliate click with analytics
    trackEvent('affiliate_click', 'engagement', plan.carrier.name);
    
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
      case 'Verizon': return 'text-red-500 bg-red-500/20';
      case 'T-Mobile': return 'text-pink-500 bg-pink-500/20';
      case 'AT&T': return 'text-blue-500 bg-blue-500/20';
      default: return 'text-purple-500 bg-purple-500/20';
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
            <span className={`px-2 py-1 rounded text-xs mr-2 ${getNetworkColor(plan.carrier.hostNetwork)}`}>
              {plan.networkType}
            </span>
            <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">
              {plan.contractRequired ? plan.contractLength : 'No Contract'}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-electric" data-testid={`text-price-${plan.id}`}>
            ${(plan.price / 100).toFixed(0)}
          </div>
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
          {plan.features.map((feature, index) => (
            <li key={index}><i className="fas fa-check text-green-400 mr-2"></i>{feature}</li>
          ))}
          {plan.restrictions.map((restriction, index) => (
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
        <button 
          className="px-4 py-3 border border-slate-600 rounded-md hover:border-slate-500 transition-colors"
          data-testid={`button-favorite-${plan.id}`}
        >
          <i className="fas fa-heart"></i>
        </button>
      </div>
    </div>
  );
}
