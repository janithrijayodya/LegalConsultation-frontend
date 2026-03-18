import { UserCheck, Calendar, CreditCard, MessageSquare, Phone, Star } from "lucide-react"

const features = [
  {
    icon: UserCheck,
    number: "1",
    title: "Browse Verified Lawyers",
    description: "Search through our database of qualified and verified legal professionals across various specializations.",
  },
  {
    icon: Calendar,
    number: "2",
    title: "Check Availability",
    description: "View lawyer schedules and book consultations at times that work best for you.",
  },
  {
    icon: CreditCard,
    number: "3",
    title: "Select a Package",
    description: "Choose from flexible consultation packages based on duration and your specific needs.",
  },
  {
    icon: MessageSquare,
    number: "4",
    title: "Chat Consultation",
    description: "Communicate securely through our encrypted messaging platform for text-based consultations.",
  },
  {
    icon: Phone,
    number: "5",
    title: "Voice Consultation",
    description: "Connect via secure voice calls for more detailed discussions with your lawyer.",
  },
  {
    icon: Star,
    number: "6",
    title: "Rate Your Experience",
    description: "Share feedback and help others find reliable legal professionals through ratings.",
  },
]

export function Features() {
  return (
    <section id="how-it-works" className="py-24 bg-[#F3F7F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm uppercase tracking-widest text-[#1F7A63] mb-4">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6 text-[#0F3D2E]">
            Simple steps to get professional legal advice
          </h2>
          <p className="text-[#2F2F2F] leading-relaxed">
            Our platform makes it easy to connect with qualified lawyers and get the legal guidance you need in just a few steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.number} className="bg-white border border-[#E0E7E3] rounded-lg p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4 mb-6">
                <span className="text-5xl font-light text-[#D4AF37]">{feature.number}</span>
                <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mt-2">
                  <feature.icon className="h-6 w-6 text-[#1F7A63]" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-3 text-[#0F3D2E]">{feature.title}</h3>
              <p className="text-[#2F2F2F] text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
