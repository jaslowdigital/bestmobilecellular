import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Terms of Service - The Best Mobile Cellular Plans</h1>
          
          <div className="prose prose-lg text-slate-300 max-w-none space-y-8">
            <div>
              <p className="text-sm text-slate-400 mb-4">Last updated: {new Date().toLocaleDateString()}</p>
              <p className="mb-4">
                Welcome to Best Mobile Cellular. These Terms of Service ("Terms") govern your use of our 
                website and services. By using our website, you agree to these Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Acceptance of Terms</h2>
              <p className="mb-4">
                By accessing and using Best Mobile Cellular, you accept and agree to be bound by these 
                Terms and our Privacy Policy. If you do not agree to these Terms, you should not 
                use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Description of Service</h2>
              <p className="mb-4">
                Best Mobile Cellular is a comparison platform that helps users find and compare wireless 
                plans from various carriers. We provide information, reviews, and links to carrier 
                websites but do not sell wireless services directly.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">User Responsibilities</h2>
              <p className="mb-4">You agree to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Use our website only for lawful purposes</li>
                <li>Not interfere with or disrupt our services</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Provide accurate information when contacting us</li>
                <li>Verify plan details directly with carriers before making purchases</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Information Accuracy</h2>
              <p className="mb-4">
                While we strive to provide accurate and up-to-date information about wireless plans 
                and carriers, we cannot guarantee the accuracy, completeness, or timeliness of all 
                information. Plan details, pricing, and availability may change without notice. 
                Always verify information directly with the carrier before making a purchase.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Affiliate Relationships</h2>
              <p className="mb-4">
                We may earn commissions when you sign up for plans through our affiliate links. 
                This helps support our service at no additional cost to you. Our recommendations 
                are based on our analysis and are not influenced by commission rates.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Intellectual Property</h2>
              <p className="mb-4">
                The content on our website, including text, graphics, logos, and software, is 
                owned by Best Mobile Cellular and protected by copyright and other intellectual 
                property laws. You may not reproduce, distribute, or create derivative works 
                without our written permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Disclaimers</h2>
              <p className="mb-4">
                Our website and services are provided "as is" without warranties of any kind. 
                We disclaim all warranties, express or implied, including but not limited to 
                warranties of merchantability, fitness for a particular purpose, and non-infringement.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Limitation of Liability</h2>
              <p className="mb-4">
                To the maximum extent permitted by law, Best Mobile Cellular shall not be liable for 
                any indirect, incidental, special, consequential, or punitive damages, or any 
                loss of profits or revenues, whether incurred directly or indirectly, or any 
                loss of data, use, goodwill, or other intangible losses.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Third-Party Links</h2>
              <p className="mb-4">
                Our website contains links to third-party websites. We are not responsible for 
                the content, privacy policies, or practices of these third-party sites. Use of 
                third-party sites is at your own risk.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Termination</h2>
              <p className="mb-4">
                We reserve the right to terminate or suspend your access to our services at any 
                time, without notice, for conduct that we believe violates these Terms or is 
                harmful to other users or our business.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Changes to Terms</h2>
              <p className="mb-4">
                We may modify these Terms at any time by posting the revised Terms on our website. 
                Your continued use of our services after any changes indicates your acceptance of 
                the new Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Governing Law</h2>
              <p className="mb-4">
                These Terms are governed by and construed in accordance with the laws of the 
                United States, without regard to conflict of law principles.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Information</h2>
              <p className="mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p>
                  Email: <a href="mailto:legal@bestmobilecellular.com" className="text-electric hover:underline">legal@bestmobilecellular.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}