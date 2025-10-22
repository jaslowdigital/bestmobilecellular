import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy - The Best Mobile Cellular Plans</h1>
          
          <div className="prose prose-lg text-slate-300 max-w-none space-y-8">
            <div>
              <p className="text-sm text-slate-400 mb-4">Last updated: {new Date().toLocaleDateString()}</p>
              <p className="mb-4">
                At Best Mobile Cellular, we are committed to protecting your privacy and ensuring the security 
                of your personal information. This Privacy Policy explains how we collect, use, and protect 
                your information when you use our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
              
              <h3 className="text-lg font-semibold text-white mb-3">Information You Provide</h3>
              <ul className="list-disc pl-6 mb-4">
                <li>Contact information when you reach out to us through our contact form</li>
                <li>Preferences and filters you set when searching for plans</li>
                <li>Any other information you voluntarily provide to us</li>
              </ul>

              <h3 className="text-lg font-semibold text-white mb-3">Information We Collect Automatically</h3>
              <ul className="list-disc pl-6 mb-4">
                <li>Usage data about how you interact with our website</li>
                <li>Device information including browser type, operating system, and screen resolution</li>
                <li>IP address and approximate location</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Provide and improve our plan comparison services</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Analyze website usage to improve our user experience</li>
                <li>Comply with legal obligations</li>
                <li>Protect against fraud and ensure website security</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Information Sharing</h2>
              <p className="mb-4">
                We do not sell, rent, or share your personal information with third parties, except:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>When you click on affiliate links to carrier websites</li>
                <li>With service providers who help us operate our website</li>
                <li>When required by law or to protect our rights</li>
                <li>In connection with a business transaction (merger, acquisition, etc.)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Cookies and Tracking</h2>
              <p className="mb-4">
                We use cookies and similar technologies to enhance your experience on our website. 
                You can control cookie settings through your browser, but some features may not 
                work properly if cookies are disabled.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
              <p className="mb-4">
                We implement appropriate security measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. However, 
                no internet transmission is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
              <p className="mb-4">Depending on your location, you may have the right to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Access the personal information we have about you</li>
                <li>Correct inaccurate personal information</li>
                <li>Delete your personal information</li>
                <li>Object to or restrict processing of your information</li>
                <li>Data portability</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Children's Privacy</h2>
              <p className="mb-4">
                Our website is not intended for children under 13 years of age. We do not 
                knowingly collect personal information from children under 13.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
              <p className="mb-4">
                We may update this Privacy Policy from time to time. We will notify you of 
                any changes by posting the new Privacy Policy on this page with an updated 
                effective date.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
              <p className="mb-4">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-slate-800 p-4 rounded-lg">
                <p>
                  Email: <a href="mailto:privacy@bestmobilecellular.com" className="text-electric hover:underline">privacy@bestmobilecellular.com</a>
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