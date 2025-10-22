export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-slate-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              <i className="fas fa-signal mr-2 text-electric"></i>Best Mobile Cellular
            </h3>
            <p className="text-slate-400 text-sm">
              Your trusted source for finding the cheapest wireless plans from over 50 carriers nationwide.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="/plans" className="hover:text-white transition-colors" data-testid="link-footer-plans">
                  Best Plans
                </a>
              </li>
              <li>
                <a href="/carriers" className="hover:text-white transition-colors" data-testid="link-footer-carriers">
                  Carrier Guide
                </a>
              </li>
              <li>
                <a href="/coverage" className="hover:text-white transition-colors" data-testid="link-footer-coverage">
                  Coverage Map
                </a>
              </li>
              <li>
                <a href="/compare" className="hover:text-white transition-colors" data-testid="link-footer-compare">
                  Plan Comparison
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Carriers</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">Verizon MVNOs</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">T-Mobile MVNOs</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">AT&T MVNOs</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Regional Carriers</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">FAQ</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">How MVNOs Work</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Network Comparison</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>
            &copy; 2025 bestmobilecellular.com. All rights reserved. |{' '}
            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a> |{' '}
            <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
          </p>
          <p className="mt-2">
            *Prices and promotions subject to change. Commission may be earned from affiliate links.
          </p>
        </div>
      </div>
    </footer>
  );
}
