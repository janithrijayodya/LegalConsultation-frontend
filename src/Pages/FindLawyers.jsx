import { useState, useEffect } from "react"
import { Search, MapPin, Star, MessageCircle, Phone, Badge, Briefcase } from "lucide-react"
import axios from "axios"
import { useAuth } from "../context/AuthContext"

export function FindLawyers() {
  const { auth } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all")
  const [selectedRating, setSelectedRating] = useState("all")
  const [lawyers, setLawyers] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        setLoading(true)
        const res = await axios.get("/api/lawyers/findAllLawyers", { withCredentials: true })
        console.log("Fetched lawyers:", res.data);
        setLawyers(res.data.data || [])
        setError(null)
      } catch (err) {
        console.log("Failed to fetch lawyers", err)
        setError("Failed to fetch lawyers")
      } finally {
        setLoading(false)
      }
    }
    fetchLawyers()
  }, []);


  const specialties = [
    "All Specialties",
    "Business Law",
    "Real Estate",
    "Family Law",
    "Employment Law",
    "Criminal Defense",
    "Civil Litigation",
  ]

  const filteredLawyers = lawyers.filter((lawyer) => {
    const matchesSearch =
      lawyer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lawyer.specialization && lawyer.specialization.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesSpecialty =
      selectedSpecialty === "all" || lawyer.specialization === selectedSpecialty

    const matchesRating =
      selectedRating === "all" || (lawyer.rating && Math.floor(lawyer.rating) >= parseInt(selectedRating))

    return matchesSearch && matchesSpecialty && matchesRating
  })

  return (
    <main className="min-h-screen bg-[#F3F7F5] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-[#0F3D2E] mb-2">Find Your Lawyer</h1>
          <p className="text-lg text-[#2F2F2F]">
            Browse and connect with qualified legal professionals
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 shadow-sm">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by name, specialty, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63] focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Specialty Filter */}
            <div>
              <label className="block text-sm font-medium text-[#0F3D2E] mb-3">
                Practice Area
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63] focus:border-transparent"
              >
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty === "All Specialties" ? "all" : specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-medium text-[#0F3D2E] mb-3">
                Minimum Rating
              </label>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63] focus:border-transparent"
              >
                <option value="all">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          {loading ? (
            <p className="text-gray-600">Loading lawyers...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : (
            <p className="text-gray-600">
              Showing {filteredLawyers.length} lawyer{filteredLawyers.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Lawyers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLawyers.map((lawyer) => (
            <div
              key={lawyer._id || lawyer.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-[#1F7A63] transition-all duration-300"
            >
              {/* Header Section */}
              <div className="bg-gradient-to-r from-[#1F7A63] to-[#0F3D2E] p-6 text-white">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-16 w-16 rounded-full border-2 border-white bg-white flex items-center justify-center text-[#1F7A63] font-bold text-xl">
                    {lawyer.name.charAt(0)}
                  </div>
                  <Badge className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold mb-1">{lawyer.name}</h3>
                <p className="text-[#D4AF37] text-sm mb-3">{lawyer.specialization || "Law"}</p>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <p className="text-[#2F2F2F] text-sm mb-4">{lawyer.bio || "Experienced legal professional"}</p>

                {/* Info Rows */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-[#2F2F2F]">
                    <Briefcase className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">${lawyer.hourlyRate || "TBD"}/hour</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#2F2F2F]">
                    <Badge className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{lawyer.experience || "0"} years experience</span>
                  </div>
                  {lawyer.licenseNumber && (
                    <div className="flex items-center gap-3 text-[#0F3D2E] bg-[#F3F7F5] p-2 rounded-lg">
                      <span className="text-sm font-medium">License: {lawyer.licenseNumber}</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-[#1F7A63] text-[#1F7A63] rounded-lg hover:bg-[#1F7A63] hover:text-white transition-colors font-medium text-sm">
                    <MessageCircle className="h-4 w-4" />
                    Chat
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-[#1F7A63] text-[#1F7A63] rounded-lg hover:bg-[#1F7A63] hover:text-white transition-colors font-medium text-sm">
                    <Phone className="h-4 w-4" />
                    Call
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {!loading && filteredLawyers.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-[#1F7A63] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#0F3D2E] mb-2">No lawyers found</h3>
            <p className="text-[#2F2F2F]">
              Try adjusting your search filters or try a different search term.
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
