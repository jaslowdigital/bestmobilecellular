import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // For now, just alert success
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-navy text-white">
      <Header />
      
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Contact Us About The Best Mobile Cellular Plans</h1>
            <p className="text-xl text-slate-300">
              Have questions about wireless plans or our service? We're here to help!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-slate-800 border-slate-600"
                    data-testid="input-contact-name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-slate-800 border-slate-600"
                    data-testid="input-contact-email"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <Input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-slate-800 border-slate-600"
                    data-testid="input-contact-subject"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-slate-800 border-slate-600"
                    data-testid="textarea-contact-message"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-electric hover:bg-blue-600"
                  data-testid="button-contact-submit"
                >
                  Send Message
                </Button>
              </form>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Other Ways to Reach Us</h2>
              
              <div className="space-y-6">
                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-electric mb-3">
                    <i className="fas fa-envelope mr-2"></i>Email Support
                  </h3>
                  <p className="text-slate-300 mb-2">
                    For general inquiries and support questions
                  </p>
                  <a 
                    href="mailto:support@bestmobilecellular.com" 
                    className="text-electric hover:underline"
                  >
                    support@bestmobilecellular.com
                  </a>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-electric mb-3">
                    <i className="fas fa-business-time mr-2"></i>Business Inquiries
                  </h3>
                  <p className="text-slate-300 mb-2">
                    For partnerships and business opportunities
                  </p>
                  <a 
                    href="mailto:business@bestmobilecellular.com" 
                    className="text-electric hover:underline"
                  >
                    business@bestmobilecellular.com
                  </a>
                </div>

                <div className="bg-slate-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-electric mb-3">
                    <i className="fas fa-clock mr-2"></i>Response Time
                  </h3>
                  <p className="text-slate-300">
                    We typically respond to all inquiries within 24-48 hours during business days.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Frequently Asked Questions</h3>
                <div className="space-y-3">
                  <details className="bg-slate-800 p-4 rounded-lg">
                    <summary className="cursor-pointer font-medium">
                      How do you make money?
                    </summary>
                    <p className="mt-2 text-slate-300">
                      We earn small commissions when users sign up for plans through our affiliate links. 
                      This doesn't affect the price you pay or our recommendations.
                    </p>
                  </details>
                  <details className="bg-slate-800 p-4 rounded-lg">
                    <summary className="cursor-pointer font-medium">
                      How often do you update plan information?
                    </summary>
                    <p className="mt-2 text-slate-300">
                      We update our database regularly to ensure accuracy. Plan prices and features are 
                      checked at least weekly, with major promotions updated more frequently.
                    </p>
                  </details>
                  <details className="bg-slate-800 p-4 rounded-lg">
                    <summary className="cursor-pointer font-medium">
                      Can you help me choose a plan?
                    </summary>
                    <p className="mt-2 text-slate-300">
                      While we provide comprehensive comparison tools, we don't offer personalized 
                      consultation services. Our filters and comparison features are designed to help 
                      you make the best choice for your needs.
                    </p>
                  </details>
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