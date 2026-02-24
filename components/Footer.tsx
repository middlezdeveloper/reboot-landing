export default function Footer() {
  return (
    <footer className="bg-charcoal pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1 - Brand */}
          <div>
            <span className="text-2xl font-bold text-cream">Reboot</span>
            <p className="text-warm-grey mt-2">
              The gym app for the rest of us.
            </p>
          </div>

          {/* Col 2 - Product */}
          <div>
            <h4 className="text-cream font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Download
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 - Company */}
          <div>
            <h4 className="text-cream font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 - Legal */}
          <div>
            <h4 className="text-cream font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-warm-grey hover:text-cream transition-colors"
                >
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom section */}
        <div className="flex justify-between items-center flex-wrap gap-4">
          <p className="text-warm-grey text-sm">
            &copy; 2024 Reboot. Made with ☀️ in Australia
          </p>

          <div className="flex gap-3">
            <a
              href="#"
              className="bg-white/10 w-10 h-10 rounded-full flex items-center justify-center text-warm-grey hover:text-cream transition-colors text-xs"
            >
              X
            </a>
            <a
              href="#"
              className="bg-white/10 w-10 h-10 rounded-full flex items-center justify-center text-warm-grey hover:text-cream transition-colors text-xs"
            >
              IG
            </a>
            <a
              href="#"
              className="bg-white/10 w-10 h-10 rounded-full flex items-center justify-center text-warm-grey hover:text-cream transition-colors text-xs"
            >
              TT
            </a>
          </div>
        </div>

        {/* Cheeky footer line */}
        <p className="text-center text-warm-grey/60 text-xs mt-8">
          Go on, close this tab and keep scrolling Instagram. Or download Reboot.
          Your call.
        </p>
      </div>
    </footer>
  );
}
