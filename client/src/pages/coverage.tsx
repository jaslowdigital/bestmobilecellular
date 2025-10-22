import Header from "@/components/header";
import Footer from "@/components/footer";
import CoverageSection from "@/components/coverage-section";

export default function Coverage() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Coverage Checker for The Best Mobile Cellular Plans</h1>
            <p className="text-xl text-slate-300">
              Check network coverage quality in your area before choosing a plan
            </p>
          </div>

          {/* Coverage Checker Section */}
          <CoverageSection />

          {/* Coverage Information */}
          <div className="mt-16 space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-8">Understanding Network Coverage</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-slate-800 p-6 rounded-lg">
                  <div className="text-center mb-4">
                    <i className="fas fa-signal text-4xl text-green-400"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-center text-green-400 mb-3">Excellent Coverage</h3>
                  <p className="text-slate-300 text-center text-sm">
                    90%+ coverage with strong 5G and 4G LTE signals. Best performance for all activities.
                  </p>
                </div>
                
                <div className="bg-slate-800 p-6 rounded-lg">
                  <div className="text-center mb-4">
                    <i className="fas fa-signal text-4xl text-yellow-400"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-center text-yellow-400 mb-3">Good Coverage</h3>
                  <p className="text-slate-300 text-center text-sm">
                    70-90% coverage with reliable 4G LTE and some 5G. Good for most users.
                  </p>
                </div>
                
                <div className="bg-slate-800 p-6 rounded-lg">
                  <div className="text-center mb-4">
                    <i className="fas fa-signal text-4xl text-red-400"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-center text-red-400 mb-3">Limited Coverage</h3>
                  <p className="text-slate-300 text-center text-sm">
                    Below 70% coverage. May have dead spots or slower speeds in some areas.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-8">Network Comparison</h2>
              
              <div className="bg-slate-800 p-8 rounded-lg">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="bg-red-500/20 text-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-tower-broadcast text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-semibold text-red-500 mb-3">Verizon</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">5G Coverage:</span>
                        <span className="text-white">Best nationwide</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Rural Coverage:</span>
                        <span className="text-white">Excellent</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Speed:</span>
                        <span className="text-white">Fast</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Network Type:</span>
                        <span className="text-white">CDMA/LTE/5G</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="bg-pink-500/20 text-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-tower-broadcast text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-semibold text-pink-500 mb-3">T-Mobile</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">5G Coverage:</span>
                        <span className="text-white">Largest 5G network</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Rural Coverage:</span>
                        <span className="text-white">Good</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Speed:</span>
                        <span className="text-white">Very Fast</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Network Type:</span>
                        <span className="text-white">GSM/LTE/5G</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="bg-blue-500/20 text-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-tower-broadcast text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-semibold text-blue-500 mb-3">AT&T</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">5G Coverage:</span>
                        <span className="text-white">Growing rapidly</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Rural Coverage:</span>
                        <span className="text-white">Very Good</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Speed:</span>
                        <span className="text-white">Fast</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Network Type:</span>
                        <span className="text-white">GSM/LTE/5G</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-8">Coverage Tips & Advice</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-4">
                    <i className="fas fa-lightbulb mr-2"></i>Before You Switch
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Test coverage at your home and work locations</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Check coverage maps for frequently visited areas</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Ask friends and neighbors about their experience</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Consider your data usage patterns</li>
                    <li><i className="fas fa-check text-green-400 mr-2"></i>Look for trial periods or money-back guarantees</li>
                  </ul>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-4">
                    <i className="fas fa-info-circle mr-2"></i>Coverage Factors
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    <li><i className="fas fa-building text-yellow-400 mr-2"></i>Building materials affect indoor coverage</li>
                    <li><i className="fas fa-mountain text-yellow-400 mr-2"></i>Terrain and elevation impact signal strength</li>
                    <li><i className="fas fa-users text-yellow-400 mr-2"></i>Network congestion varies by time and location</li>
                    <li><i className="fas fa-phone text-yellow-400 mr-2"></i>Device compatibility affects network access</li>
                    <li><i className="fas fa-weather text-yellow-400 mr-2"></i>Weather conditions can impact signal quality</li>
                  </ul>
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