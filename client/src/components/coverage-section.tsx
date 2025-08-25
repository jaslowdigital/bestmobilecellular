import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Region } from "@shared/schema";

export default function CoverageSection() {
  const [zipCode, setZipCode] = useState("");
  const [searchZip, setSearchZip] = useState("");

  const { data: coverage, isLoading } = useQuery<Region>({
    queryKey: ['/api/coverage', searchZip],
    enabled: !!searchZip && searchZip.length === 5,
  });

  const handleSearch = () => {
    if (zipCode.length === 5) {
      setSearchZip(zipCode);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getCoverageLevel = (percent: number) => {
    if (percent >= 95) return { level: 'Excellent', color: 'text-green-400' };
    if (percent >= 85) return { level: 'Very Good', color: 'text-green-400' };
    if (percent >= 75) return { level: 'Good', color: 'text-yellow-400' };
    return { level: 'Fair', color: 'text-orange-400' };
  };

  return (
    <section id="coverage" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Coverage Checker</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Enter your ZIP code to see which carriers provide the best coverage in your area.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex">
            <Input
              type="text"
              placeholder="Enter ZIP code (e.g., 90210)"
              className="flex-1 bg-slate-800 border-slate-600 text-white placeholder-slate-400 rounded-r-none"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
              onKeyPress={handleKeyPress}
              data-testid="input-zip-code"
            />
            <Button 
              onClick={handleSearch}
              disabled={zipCode.length !== 5 || isLoading}
              className="bg-electric hover:bg-blue-600 rounded-l-none"
              data-testid="button-check-coverage"
            >
              {isLoading ? 'Checking...' : 'Check Coverage'}
            </Button>
          </div>
        </div>

        {/* Coverage Results */}
        {coverage && (
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                name: 'Verizon', 
                coverage: coverage.verizonCoverage, 
                color: 'text-red-500',
                bgColor: 'bg-red-500'
              },
              { 
                name: 'T-Mobile', 
                coverage: coverage.tmobileCoverage, 
                color: 'text-pink-500',
                bgColor: 'bg-pink-500'
              },
              { 
                name: 'AT&T', 
                coverage: coverage.attCoverage, 
                color: 'text-blue-500',
                bgColor: 'bg-blue-500'
              },
            ].map((network) => {
              const coverageLevel = getCoverageLevel(network.coverage || 0);
              return (
                <div key={network.name} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">{network.name} Coverage</h3>
                    <span className={`font-medium ${coverageLevel.color}`}>
                      {coverageLevel.level}
                    </span>
                  </div>
                  
                  {/* Mock coverage map */}
                  <div className="bg-slate-700 rounded-lg h-32 mb-4 flex items-center justify-center">
                    <i className={`fas fa-map text-3xl ${network.color}`}></i>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">5G Coverage:</span>
                      <span className={coverageLevel.color} data-testid={`text-5g-${network.name.toLowerCase()}`}>
                        {network.coverage}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">4G LTE:</span>
                      <span className="text-green-400">
                        {Math.min(99, (network.coverage || 0) + 5)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Rural Areas:</span>
                      <span className={coverageLevel.color}>
                        {coverageLevel.level}
                      </span>
                    </div>
                    
                    {/* Coverage bar */}
                    <div className="w-full bg-slate-700 rounded-full h-2 mt-3">
                      <div 
                        className={`h-2 rounded-full ${network.bgColor}`}
                        style={{ width: `${network.coverage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!coverage && !isLoading && searchZip && (
          <div className="text-center text-slate-400">
            <p>No coverage data found for ZIP code {searchZip}</p>
          </div>
        )}
      </div>
    </section>
  );
}
