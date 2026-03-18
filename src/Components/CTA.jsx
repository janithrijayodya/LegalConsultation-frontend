import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24 bg-[#F3F7F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6 text-[#0F3D2E]">
            Ready to get the legal advice you need?
          </h2>
          <p className="text-[#2F2F2F] leading-relaxed mb-10 max-w-xl mx-auto">
            Join thousands of clients who have found trusted legal professionals through LegalConnect. Start your consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="inline-flex items-center px-8 py-4 text-base font-medium bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="inline-flex items-center px-8 py-4 text-base font-medium border border-[#1F7A63] text-[#1F7A63] rounded-lg hover:bg-[#1F7A63]/10 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
