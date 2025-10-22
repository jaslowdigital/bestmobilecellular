import Header from "@/components/header";
import Footer from "@/components/footer";
import ComparisonSection from "@/components/comparison-section";

export default function Compare() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Compare The Best Mobile Cellular Plans</h1>
            <p className="text-xl text-slate-300">
              Compare wireless plans side-by-side to find the best value for your needs
            </p>
          </div>

          {/* Comparison Tool */}
          <ComparisonSection />

          {/* Comparison Guide */}
          <div className="mt-16 space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-8">How to Compare Plans Effectively</h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-slate-800 p-6 rounded-lg text-center">
                  <div className="bg-electric/20 text-electric w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-lg">1</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Check Total Cost</h3>
                  <p className="text-slate-300 text-sm">
                    Include taxes, fees, and activation charges in your comparison, not just the advertised monthly price.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg text-center">
                  <div className="bg-electric/20 text-electric w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-lg">2</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Data Needs</h3>
                  <p className="text-slate-300 text-sm">
                    Estimate your monthly data usage accurately. Unlimited doesn't always mean unrestricted.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg text-center">
                  <div className="bg-electric/20 text-electric w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-lg">3</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Network Quality</h3>
                  <p className="text-slate-300 text-sm">
                    Verify network coverage and speeds in areas where you spend the most time.
                  </p>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg text-center">
                  <div className="bg-electric/20 text-electric w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold text-lg">4</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Contract Terms</h3>
                  <p className="text-slate-300 text-sm">
                    Understand contract lengths, early termination fees, and promotional pricing periods.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-8">Key Features to Compare</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-slate-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-electric mb-3">
                      <i className="fas fa-wifi mr-2"></i>Data & Speed
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Monthly data allowance</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Speed throttling thresholds</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>5G access and speeds</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Hotspot data included</li>
                    </ul>
                  </div>

                  <div className="bg-slate-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-electric mb-3">
                      <i className="fas fa-phone mr-2"></i>Voice & Messaging
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Unlimited talk and text</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>International calling options</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Visual voicemail included</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Spam protection features</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-slate-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-electric mb-3">
                      <i className="fas fa-star mr-2"></i>Premium Features
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Streaming service subscriptions</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Cloud storage included</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Device insurance options</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>International roaming</li>
                    </ul>
                  </div>

                  <div className="bg-slate-800 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-electric mb-3">
                      <i className="fas fa-dollar-sign mr-2"></i>Pricing Structure
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Base monthly rate</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Taxes and regulatory fees</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Activation and setup costs</li>
                      <li><i className="fas fa-circle text-electric mr-2 text-xs"></i>Multi-line discounts</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-8">Common Gotchas to Watch For</h2>
              
              <div className="bg-slate-800 p-8 rounded-lg">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-4">
                      <i className="fas fa-exclamation-triangle mr-2"></i>Price Traps
                    </h3>
                    <ul className="space-y-2 text-slate-300">
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Promotional rates that increase after 12 months</li>
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Autopay discounts that require specific payment methods</li>
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Hidden fees for activation, upgrade, or early termination</li>
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Device financing costs not included in plan price</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-red-400 mb-4">
                      <i className="fas fa-ban mr-2"></i>Service Limitations
                    </h3>
                    <ul className="space-y-2 text-slate-300">
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Data deprioritization during network congestion</li>
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Video streaming quality restrictions</li>
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Limited customer service hours or channels</li>
                      <li><i className="fas fa-warning text-red-400 mr-2"></i>Restricted roaming or international usage</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}