import Header from "@/components/header";
import Footer from "@/components/footer";
import { useQuery } from "@tanstack/react-query";
import type { Carrier } from "@shared/schema";

export default function Carriers() {
  const { data: carriers = [], isLoading } = useQuery<Carrier[]>({
    queryKey: ['/api/carriers'],
  });

  const getCarriersByType = (type: string) => {
    return carriers.filter(carrier => carrier.type === type);
  };

  const getNetworkColor = (hostNetwork: string | null) => {
    switch (hostNetwork) {
      case 'Verizon': return 'text-red-500 bg-red-500/20 border-red-500/30';
      case 'T-Mobile': return 'text-pink-500 bg-pink-500/20 border-pink-500/30';
      case 'AT&T': return 'text-blue-500 bg-blue-500/20 border-blue-500/30';
      default: return 'text-purple-500 bg-purple-500/20 border-purple-500/30';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy text-white">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <i className="fas fa-spinner fa-spin text-4xl text-electric mb-4"></i>
            <p className="text-xl">Loading carriers...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Carriers Guide for The Best Mobile Cellular Plans</h1>
            <p className="text-xl text-slate-300">
              Learn about major networks and MVNOs to make informed decisions
            </p>
          </div>

          {/* Major Networks */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">Major Networks (MNOs)</h2>
            <p className="text-slate-300 mb-6">
              Major Network Operators own and operate their own wireless infrastructure, 
              providing the most comprehensive coverage and fastest speeds.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {getCarriersByType('MNO').map((carrier) => (
                <div key={carrier.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-electric transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">{carrier.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${getNetworkColor(carrier.hostNetwork)}`}>
                      {carrier.type}
                    </span>
                  </div>
                  
                  {carrier.description && (
                    <p className="text-slate-300 mb-4">{carrier.description}</p>
                  )}
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Network Type:</span>
                      <span className="text-white">{carrier.hostNetwork || 'Own Network'}</span>
                    </div>
                    {carrier.commission && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Commission:</span>
                        <span className="text-green-400">{carrier.commission}</span>
                      </div>
                    )}
                  </div>
                  
                  {carrier.website && (
                    <div className="mt-4">
                      <a 
                        href={carrier.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-electric hover:text-blue-400 transition-colors"
                        data-testid={`link-carrier-${carrier.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Visit Website <i className="fas fa-external-link-alt ml-1 text-xs"></i>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* MVNOs */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8">MVNOs (Mobile Virtual Network Operators)</h2>
            <p className="text-slate-300 mb-6">
              MVNOs lease network access from major carriers, often providing more affordable 
              plans with competitive features. They use the same towers as major networks.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getCarriersByType('MVNO').map((carrier) => (
                <div key={carrier.id} className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-electric transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">{carrier.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm ${getNetworkColor(carrier.hostNetwork)}`}>
                      {carrier.hostNetwork}
                    </span>
                  </div>
                  
                  {carrier.description && (
                    <p className="text-slate-300 mb-4">{carrier.description}</p>
                  )}
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Uses Network:</span>
                      <span className="text-white">{carrier.hostNetwork}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Type:</span>
                      <span className="text-slate-300">{carrier.type}</span>
                    </div>
                  </div>
                  
                  {carrier.website && (
                    <div className="mt-4">
                      <a 
                        href={carrier.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-electric hover:text-blue-400 transition-colors"
                        data-testid={`link-carrier-${carrier.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Visit Website <i className="fas fa-external-link-alt ml-1 text-xs"></i>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Comparison Guide */}
          <section>
            <h2 className="text-3xl font-bold mb-8">MNO vs MVNO: What's the Difference?</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-electric mb-4">
                  <i className="fas fa-building mr-2"></i>Major Networks (MNOs)
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-400 mb-2">Advantages</h4>
                    <ul className="space-y-1 text-sm text-slate-300">
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Highest network priority</li>
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Latest network features first</li>
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Best customer service</li>
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Premium roaming agreements</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-400 mb-2">Disadvantages</h4>
                    <ul className="space-y-1 text-sm text-slate-300">
                      <li><i className="fas fa-minus text-red-400 mr-2"></i>Higher monthly costs</li>
                      <li><i className="fas fa-minus text-red-400 mr-2"></i>Long-term contracts common</li>
                      <li><i className="fas fa-minus text-red-400 mr-2"></i>Additional fees and taxes</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-electric mb-4">
                  <i className="fas fa-network-wired mr-2"></i>MVNOs
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-400 mb-2">Advantages</h4>
                    <ul className="space-y-1 text-sm text-slate-300">
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Significantly lower prices</li>
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>No contracts required</li>
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Flexible plan options</li>
                      <li><i className="fas fa-plus text-green-400 mr-2"></i>Same network coverage</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-400 mb-2">Disadvantages</h4>
                    <ul className="space-y-1 text-sm text-slate-300">
                      <li><i className="fas fa-minus text-red-400 mr-2"></i>Lower network priority during congestion</li>
                      <li><i className="fas fa-minus text-red-400 mr-2"></i>Limited customer service</li>
                      <li><i className="fas fa-minus text-red-400 mr-2"></i>Fewer premium features</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}