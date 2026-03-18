import { ArrowRight, Briefcase, Home, Users, FileText, Scale, Building } from "lucide-react"

const services = [
  {
    icon: Briefcase,
    title: "Business Law",
    description: "Corporate contracts, compliance, and business formation guidance.",
  },
  {
    icon: Home,
    title: "Real Estate",
    description: "Property transactions, lease agreements, and title disputes.",
  },
  {
    icon: Users,
    title: "Family Law",
    description: "Divorce, custody, adoption, and family-related legal matters.",
  },
  {
    icon: FileText,
    title: "Employment Law",
    description: "Workplace disputes, contracts, and employee rights.",
  },
  {
    icon: Scale,
    title: "Civil Litigation",
    description: "Personal injury, contract disputes, and civil claims.",
  },
  {
    icon: Building,
    title: "Criminal Defense",
    description: "Legal representation and guidance for criminal matters.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <p className="text-sm uppercase tracking-widest text-[#1F7A63] mb-4">
              Legal Services
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6 text-[#0F3D2E]">
              Comprehensive legal expertise across all practice areas
            </h2>
            <p className="text-[#2F2F2F] leading-relaxed mb-8">
              Whether you need business advice, family law guidance, or criminal defense, our network of verified lawyers covers all major legal practice areas.
            </p>
            <button className="inline-flex items-center px-6 py-3 font-medium bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors group">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group p-6 bg-white rounded-lg border border-[#E0E7E3] hover:border-[#1F7A63] hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F3F7F5] text-[#1F7A63] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold mb-2 text-[#0F3D2E]">{service.title}</h3>
                  <p className="text-sm text-[#2F2F2F] leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
