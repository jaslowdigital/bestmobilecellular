import { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface FilterState {
  priceRanges: string[];
  networkTypes: string[];
  hostNetworks: string[];
  dataAmounts: string[];
  carrierTypes: string[];
}

interface PlanFiltersProps {
  onFilterChange: (filters: any) => void;
}

export default function PlanFilters({ onFilterChange }: PlanFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRanges: [],
    networkTypes: [],
    hostNetworks: [],
    dataAmounts: [],
    carrierTypes: [],
  });

  const handleFilterChange = (category: keyof FilterState, value: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [category]: checked 
        ? [...prev[category], value]
        : prev[category].filter(item => item !== value)
    }));
  };

  const applyFilters = () => {
    const apiFilters: any = {};

    // Convert price ranges to min/max values
    if (filters.priceRanges.length > 0) {
      const priceRanges = filters.priceRanges;
      if (priceRanges.includes('free')) {
        apiFilters.priceMin = 0;
        apiFilters.priceMax = 0;
      } else {
        const ranges = priceRanges
          .filter(r => r !== 'free')
          .map(r => {
            switch (r) {
              case '1-15': return { min: 100, max: 1500 };
              case '16-30': return { min: 1600, max: 3000 };
              case '31-50': return { min: 3100, max: 5000 };
              default: return null;
            }
          })
          .filter(Boolean);
        
        if (ranges.length > 0) {
          apiFilters.priceMin = Math.min(...ranges.map(r => r!.min));
          apiFilters.priceMax = Math.max(...ranges.map(r => r!.max));
        }
      }
    }

    // Convert other filters
    if (filters.networkTypes.length > 0) {
      apiFilters.networkTypes = filters.networkTypes;
    }
    if (filters.hostNetworks.length > 0) {
      apiFilters.hostNetworks = filters.hostNetworks;
    }
    if (filters.dataAmounts.length > 0) {
      apiFilters.dataAmounts = filters.dataAmounts;
      if (filters.dataAmounts.includes('unlimited')) {
        apiFilters.isUnlimited = true;
      }
    }
    if (filters.carrierTypes.length > 0) {
      apiFilters.carrierTypes = filters.carrierTypes;
    }

    onFilterChange(apiFilters);
  };

  const clearFilters = () => {
    setFilters({
      priceRanges: [],
      networkTypes: [],
      hostNetworks: [],
      dataAmounts: [],
      carrierTypes: [],
    });
    onFilterChange({});
  };

  return (
    <div className="lg:w-80 flex-shrink-0">
      <div className="bg-slate-800 rounded-lg p-6 border border-slate-700 sticky top-24">
        <h3 className="text-lg font-semibold mb-4 text-white">Filter Plans</h3>
        
        {/* Price Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Price Range</label>
          <div className="space-y-2">
            {[
              { value: 'free', label: 'Free ($0)' },
              { value: '1-15', label: '$1 - $15' },
              { value: '16-30', label: '$16 - $30' },
              { value: '31-50', label: '$31 - $50' },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`price-${option.value}`}
                  checked={filters.priceRanges.includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleFilterChange('priceRanges', option.value, !!checked)
                  }
                  data-testid={`checkbox-price-${option.value}`}
                />
                <label htmlFor={`price-${option.value}`} className="text-sm text-slate-300">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Network Type */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Network Type</label>
          <div className="space-y-2">
            {[
              { value: '5G', label: '5G Ready' },
              { value: '4G LTE', label: '4G LTE' },
              { value: '6G Ready', label: '6G Ready' },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`network-${option.value}`}
                  checked={filters.networkTypes.includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleFilterChange('networkTypes', option.value, !!checked)
                  }
                  data-testid={`checkbox-network-${option.value.replace(' ', '-').toLowerCase()}`}
                />
                <label htmlFor={`network-${option.value}`} className="text-sm text-slate-300">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Carrier Network */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Carrier Network</label>
          <div className="space-y-2">
            {[
              { value: 'Verizon', label: 'Verizon Network', color: 'text-red-500' },
              { value: 'T-Mobile', label: 'T-Mobile Network', color: 'text-pink-500' },
              { value: 'AT&T', label: 'AT&T Network', color: 'text-blue-500' },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`carrier-${option.value}`}
                  checked={filters.hostNetworks.includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleFilterChange('hostNetworks', option.value, !!checked)
                  }
                  data-testid={`checkbox-carrier-${option.value.toLowerCase()}`}
                />
                <label htmlFor={`carrier-${option.value}`} className={`text-sm ${option.color}`}>
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Data Amount */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Data Amount</label>
          <div className="space-y-2">
            {[
              { value: 'unlimited', label: 'Unlimited' },
              { value: '10GB+', label: '10GB+' },
              { value: '5GB+', label: '5GB+' },
              { value: '1-5GB', label: '1-5GB' },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`data-${option.value}`}
                  checked={filters.dataAmounts.includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleFilterChange('dataAmounts', option.value, !!checked)
                  }
                  data-testid={`checkbox-data-${option.value.replace('+', '-plus').toLowerCase()}`}
                />
                <label htmlFor={`data-${option.value}`} className="text-sm text-slate-300">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Carrier Type */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Carrier Type</label>
          <div className="space-y-2">
            {[
              { value: 'MNO', label: 'Major Carriers (MNO)' },
              { value: 'MVNO', label: 'MVNOs' },
              { value: 'Regional', label: 'Regional Carriers' },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${option.value}`}
                  checked={filters.carrierTypes.includes(option.value)}
                  onCheckedChange={(checked) => 
                    handleFilterChange('carrierTypes', option.value, !!checked)
                  }
                  data-testid={`checkbox-type-${option.value.toLowerCase()}`}
                />
                <label htmlFor={`type-${option.value}`} className="text-sm text-slate-300">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Button 
            onClick={applyFilters}
            className="w-full bg-electric hover:bg-blue-600"
            data-testid="button-apply-filters"
          >
            Apply Filters
          </Button>
          <Button 
            onClick={clearFilters}
            variant="outline"
            className="w-full"
            data-testid="button-clear-filters"
          >
            Clear All
          </Button>
        </div>
      </div>
    </div>
  );
}
