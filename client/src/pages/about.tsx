import Header from "@/components/header";
import Footer from "@/components/footer";

export default function About() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">About The Best Mobile Cellular Plans</h1>
          
          <div className="prose prose-lg text-slate-300 max-w-none">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="mb-4">
                At Best Mobile Cellular, we believe everyone deserves access to affordable wireless service without 
                compromising on quality. Our mission is to help consumers navigate the complex world of wireless 
                plans by providing transparent, unbiased comparisons of over 50 carriers nationwide.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">What We Do</h2>
              <p className="mb-4">
                We aggregate data from major carriers (MNOs) and Mobile Virtual Network Operators (MVNOs) to 
                provide you with comprehensive plan comparisons. Our platform helps you find the best wireless 
                deals based on your specific needs, whether you're looking for unlimited data, family plans, 
                or budget-friendly options.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Why Choose Us</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-3">Comprehensive Coverage</h3>
                  <p>We track plans from over 50 carriers, including major networks and MVNOs, ensuring you see all available options.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-3">Real-Time Updates</h3>
                  <p>Our pricing and plan information is updated regularly to ensure you get the most current deals available.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-3">Unbiased Reviews</h3>
                  <p>We provide honest, transparent reviews without favoring any particular carrier or plan.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-electric mb-3">Easy Comparison</h3>
                  <p>Our intuitive filters and comparison tools make it simple to find the perfect plan for your needs and budget.</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">How It Works</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-electric text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">1</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Browse Plans</h3>
                    <p>Use our filters to narrow down plans based on price, data amount, network type, and carrier preferences.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-electric text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">2</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Compare Options</h3>
                    <p>Review detailed plan features, restrictions, and coverage information side by side.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-electric text-white rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 font-bold">3</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Get the Best Deal</h3>
                    <p>Click through to the carrier's website to sign up for your chosen plan and start saving.</p>
                  </div>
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