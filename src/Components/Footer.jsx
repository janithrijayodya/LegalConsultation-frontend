import { Scale } from "lucide-react"

const footerLinks = {
  navigation: [
    { name: "Home", href: "/" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Find Lawyers", href: "#lawyers" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
  resources: [
    { name: "Help Center", href: "/help" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ],
  forLawyers: [
    { name: "Join as a Lawyer", href: "/lawyers/register" },
    { name: "Lawyer Dashboard", href: "/lawyers/dashboard" },
    { name: "Verification Process", href: "/lawyers/verification" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#0F3D2E] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <Scale className="h-6 w-6 text-[#D4AF37]" />
              <span className="text-lg font-semibold text-white">LegalConnect</span>
            </a>
            <p className="text-sm text-[#D4AF37] leading-relaxed">
              Connecting you with qualified legal professionals for secure online consultations.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-[#D4AF37]">Navigation</h4>
            <ul className="space-y-2">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-[#D4AF37]">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-[#D4AF37]">For Lawyers</h4>
            <ul className="space-y-2">
              {footerLinks.forLawyers.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm text-[#D4AF37]">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1F7A63] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#F3F7F5]">
            &copy; {new Date().getFullYear()} LegalConnect. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors">
              Twitter
            </a>
            <a href="#" className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-sm text-[#F3F7F5] hover:text-[#D4AF37] transition-colors">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
