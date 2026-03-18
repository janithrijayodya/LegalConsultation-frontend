import { Check } from "lucide-react"

const packages = [
  {
    name: "Quick Consultation",
    duration: "15 minutes",
    price: "$29",
    description: "Perfect for quick legal questions",
    features: [
      "Text or voice consultation",
      "Immediate booking",
      "Chat history access",
      "Basic legal guidance",
    ],
    popular: false,
  },
  {
    name: "Standard Consultation",
    duration: "30 minutes",
    price: "$49",
    description: "Ideal for detailed discussions",
    features: [
      "Text or voice consultation",
      "Priority booking",
      "Chat history access",
      "Document review (up to 5 pages)",
      "Follow-up questions",
    ],
    popular: true,
  },
  {
    name: "Extended Consultation",
    duration: "60 minutes",
    price: "$89",
    description: "Comprehensive legal advice",
    features: [
      "Text or voice consultation",
      "VIP booking priority",
      "Unlimited chat history",
      "Document review (up to 15 pages)",
      "Follow-up questions",
      "Written summary",
    ],
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-widest text-[#1F7A63] mb-4">
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6 text-[#0F3D2E]">
            Transparent consultation packages
          </h2>
          <p className="text-[#2F2F2F] leading-relaxed">
            Choose a package that fits your needs. All consultations include access to verified legal professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative bg-white rounded-lg border ${
                pkg.popular
                  ? "border-[#1F7A63] shadow-xl scale-105 z-10"
                  : "border-gray-200"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#1F7A63] text-white text-xs font-medium px-4 py-1.5 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center pb-4 pt-8 px-6">
                <p className="text-sm text-[#1F7A63] mb-2">{pkg.duration}</p>
                <h3 className="text-xl font-semibold mb-2 text-[#0F3D2E]">{pkg.name}</h3>
                <p className="text-4xl font-semibold text-[#D4AF37]">{pkg.price}</p>
                <p className="text-sm text-[#2F2F2F] mt-2">{pkg.description}</p>
              </div>
              <div className="px-6 pb-8 pt-4">
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-[#1F7A63] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#2F2F2F]">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    pkg.popular
                      ? "bg-[#1F7A63] text-white hover:bg-[#0F3D2E]"
                      : "border border-[#1F7A63] text-[#1F7A63] hover:bg-[#1F7A63]/10"
                  }`}
                >
                  Select Package
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-[#2F2F2F] mt-12">
          Need more time? You can extend your consultation at any point.
        </p>
      </div>
    </section>
  )
}
