const stats = [
  {
    value: "500+",
    label: "Verified Lawyers",
    description: "Across all practice areas",
  },
  {
    value: "10,000+",
    label: "Consultations",
    description: "Successfully completed",
  },
  {
    value: "98%",
    label: "Satisfaction Rate",
    description: "From client feedback",
  },
  {
    value: "24/7",
    label: "Availability",
    description: "Support when you need it",
  },
]

export function Stats() {
  return (
    <section className="py-20 bg-[#1F7A63] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center lg:text-left ${
                index < stats.length - 1 ? "lg:border-r lg:border-white/20" : ""
              } lg:px-8 first:lg:pl-0 last:lg:pr-0`}
            >
              <p className="text-4xl md:text-5xl font-semibold mb-2 text-[#D4AF37]">{stat.value}</p>
              <p className="font-medium mb-1 text-white">{stat.label}</p>
              <p className="text-sm text-[#F3F7F5]">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
