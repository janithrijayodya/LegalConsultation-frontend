import { ArrowRight, Shield, Clock, MessageCircle } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-white to-[#1F7A63]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-widest text-[#1F7A63] mb-6">
            Professional Legal Advice Online
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight tracking-tight mb-8 text-[#0F3D2E]">
            Expert Legal Counsel at Your Fingertips
          </h1>
          <p className="text-lg md:text-xl text-[#2F2F2F] max-w-2xl mx-auto mb-12 leading-relaxed">
            Connect with qualified lawyers for secure consultations via chat or voice calls. Get professional legal guidance from the comfort of your home.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="inline-flex items-center px-8 py-4 text-base font-medium bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors font-semibold">
              Find a Lawyer
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="inline-flex items-center px-8 py-4 text-base font-medium border border-[#1F7A63] text-[#1F7A63] rounded-lg hover:bg-[#1F7A63]/10 transition-colors">
              Learn More
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1F7A63]/20 flex items-center justify-center">
                <Shield className="h-6 w-6 text-[#1F7A63]" />
              </div>
              <div>
                <p className="font-medium text-[#0F3D2E]">Verified Lawyers</p>
                <p className="text-sm text-[#2F2F2F]">All lawyers are vetted</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1F7A63]/20 flex items-center justify-center">
                <Clock className="h-6 w-6 text-[#1F7A63]" />
              </div>
              <div>
                <p className="font-medium text-[#0F3D2E]">24/7 Availability</p>
                <p className="text-sm text-[#2F2F2F]">Consult anytime</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#1F7A63]/20 flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-[#1F7A63]" />
              </div>
              <div>
                <p className="font-medium text-[#0F3D2E]">Secure Chat & Calls</p>
                <p className="text-sm text-[#2F2F2F]">End-to-end encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1F7A63] to-transparent" />
    </section>
  )
}
