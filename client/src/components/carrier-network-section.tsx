import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Carrier } from "@shared/schema";

export default function CarrierNetworkSection() {
  const [activeTab, setActiveTab] = useState('Verizon');

  const { data: carriers = [] } = useQuery<Carrier[]>({
    queryKey: ['/api/carriers'],
  });

  const getCarriersByNetwork = (network: string) => {
    return carriers.filter(carrier => 
      carrier.hostNetwork === network || 
      (network === 'Verizon' && carrier.name === 'Verizon') ||
      (network === 'T-Mobile' && carrier.name === 'T-Mobile') ||
      (network === 'AT&T' && carrier.name === 'AT&T')
    );
  };

  const getTabColor = (network: string) => {
    switch (network) {
      case 'Verizon': return 'bg-red-500 text-white';
      case 'T-Mobile': return 'bg-pink-500 text-white';
      case 'AT&T': return 'bg-blue-500 text-white';
      default: return 'text-slate-300 hover:text-white';
    }
  };

  const getNetworkColor = (network: string) => {
    switch (network) {
      case 'Verizon': return 'bg-red-500';
      case 'T-Mobile': return 'bg-pink-500';
      case 'AT&T': return 'bg-blue-500';
      default: return 'bg-slate-500';
    }
  };

  const getCoveragePercent = (network: string) => {
    switch (network) {
      case 'Verizon': return 95;
      case 'T-Mobile': return 92;
      case 'AT&T': return 90;
      default: return 85;
    }
  };

  return (
    <section id="carriers" className="py-16 bg-gradient-to-br from-slate-900 to-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Carrier Network Breakdown</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Understand which networks power your favorite carriers and make informed decisions about coverage and performance.
          </p>
        </div>

        {/* Network Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-800 rounded-lg p-1 border border-slate-600">
            {['Verizon', 'T-Mobile', 'AT&T'].map((network) => (
              <button
                key={network}
                onClick={() => setActiveTab(network)}
                className={`px-6 py-2 rounded-md font-medium transition-colors ${
                  activeTab === network ? getTabColor(network) : 'text-slate-300 hover:text-white'
                }`}
                data-testid={`button-network-${network.toLowerCase()}`}
              >
                {network} Network
              </button>
            ))}
          </div>
        </div>

        {/* Carrier Cards for Active Network */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {getCarriersByNetwork(activeTab).map((carrier) => (
            <div key={carrier.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="flex items-center mb-4">
                <div className={`w-3 h-3 rounded-full mr-3 ${getNetworkColor(activeTab)}`}></div>
                <h3 className="text-lg font-semibold">{carrier.name}</h3>
              </div>
              <p className="text-slate-400 text-sm mb-3">{carrier.description}</p>
              <div className="text-sm text-slate-300">
                Type: {carrier.type}
                {carrier.commission && (
                  <div className="text-xs text-green-400 mt-1">
                    Commission: {carrier.commission}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Network Quality Comparison */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h3 className="text-xl font-semibold mb-6 text-center">Network Quality Comparison</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {['Verizon', 'T-Mobile', 'AT&T'].map((network) => (
              <div key={network} className="text-center">
                <div className={`w-16 h-16 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3 ${getNetworkColor(network)}`}>
                  <i className={`fas fa-signal text-xl ${
                    network === 'Verizon' ? 'text-red-500' :
                    network === 'T-Mobile' ? 'text-pink-500' : 'text-blue-500'
                  }`}></i>
                </div>
                <h4 className={`font-semibold ${
                  network === 'Verizon' ? 'text-red-500' :
                  network === 'T-Mobile' ? 'text-pink-500' : 'text-blue-500'
                }`}>
                  {network} Network
                </h4>
                <div className="text-sm text-slate-400 mt-1">
                  {network === 'Verizon' && 'Best rural coverage'}
                  {network === 'T-Mobile' && 'Fastest 5G speeds'}
                  {network === 'AT&T' && 'Balanced coverage'}
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2 mt-3">
                  <div 
                    className={`h-2 rounded-full ${getNetworkColor(network)}`}
                    style={{ width: `${getCoveragePercent(network)}%` }}
                  ></div>
                </div>
                <div className="text-xs text-slate-400 mt-1" data-testid={`text-coverage-${network.toLowerCase()}`}>
                  {getCoveragePercent(network)}% Coverage
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
