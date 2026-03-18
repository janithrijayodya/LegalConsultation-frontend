import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { Clock, CheckCircle, AlertCircle, User, FileText, Calendar } from "lucide-react";
import CaseCalendar from "../Components/CaseCalendar";

const LawyerCases = () => {
  const { auth } = useAuth();
  const [profile, setProfile] = useState(null);
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    const fetchLawyerData = async () => {
      if (!auth?.accessToken) return;

      try {
        setLoading(true);

        // Fetch lawyer profile
        const profileRes = await axios.get("/api/users/me", {
          headers: {
            Authorization: `Bearer ${auth?.accessToken}`,
          },
          withCredentials: true,
        });
        setProfile(profileRes.data);

        // Fetch cases for the lawyer (if endpoint exists)
        // This would need a backend endpoint to fetch cases assigned to the lawyer
        try {
          const casesRes = await axios.get("/api/cases/my-cases", {
            headers: {
              Authorization: `Bearer ${auth?.accessToken}`,
            },
            withCredentials: true,
          });
          setCases(casesRes.data.data || []);
        } catch (caseError) {
          // If endpoint doesn't exist yet, set demo cases
          console.log("Cases endpoint not available yet");
          setCases([]);
        }

        setError(null);
      } catch (err) {
        console.error("Failed to fetch lawyer data:", err);
        setError("Failed to fetch profile or case data");
        setCases([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLawyerData();
  }, [auth]);

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "active":
        return "bg-blue-100 text-blue-800";
      case "closed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "on-hold":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "closed":
        return <CheckCircle className="w-5 h-5" />;
      case "pending":
        return <Clock className="w-5 h-5" />;
      case "on-hold":
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const filteredCases = cases.filter((caseItem) => {
    if (filterStatus === "all") return true;
    return caseItem.status === filterStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1F7A63]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Cases</h1>
          <p className="text-gray-600">Manage and track all your active cases</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Profile Card */}
        {profile && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#1F7A63] rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                  <p className="text-gray-600">{profile.specialization || "Legal Professional"}</p>
                  <p className="text-sm text-gray-500 mt-1">{profile.email}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-[#1F7A63]">{cases.length}</p>
                <p className="text-gray-600">Total Cases</p>
              </div>
            </div>

            {/* Lawyer Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
              {profile.licenseNumber && (
                <div>
                  <p className="text-sm text-gray-500">License Number</p>
                  <p className="font-semibold text-gray-900">{profile.licenseNumber}</p>
                </div>
              )}
              {profile.experience && (
                <div>
                  <p className="text-sm text-gray-500">Experience</p>
                  <p className="font-semibold text-gray-900">{profile.experience} years</p>
                </div>
              )}
              {profile.phoneNumber && (
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold text-gray-900">{profile.phoneNumber}</p>
                </div>
              )}
              {profile.hourlyRate && (
                <div>
                  <p className="text-sm text-gray-500">Hourly Rate</p>
                  <p className="font-semibold text-gray-900">Rs. {profile.hourlyRate}/hr</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Cases Section with Calendar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cases List - 2 column span */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Filter Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex flex-wrap gap-2 p-6">
                  <button
                    onClick={() => setFilterStatus("all")}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      filterStatus === "all"
                        ? "bg-[#1F7A63] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    All Cases ({cases.length})
                  </button>
                  <button
                    onClick={() => setFilterStatus("active")}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      filterStatus === "active"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Active ({cases.filter((c) => c.status === "active").length})
                  </button>
                  <button
                    onClick={() => setFilterStatus("pending")}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      filterStatus === "pending"
                        ? "bg-yellow-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Pending ({cases.filter((c) => c.status === "pending").length})
                  </button>
                  <button
                    onClick={() => setFilterStatus("closed")}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      filterStatus === "closed"
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Closed ({cases.filter((c) => c.status === "closed").length})
                  </button>
                </div>
              </div>

              {/* Cases List */}
              <div className="p-6">
                {filteredCases.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 text-lg">
                      {cases.length === 0
                        ? "No cases assigned yet"
                        : `No ${filterStatus} cases found`}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredCases.map((caseItem, index) => (
                      <div
                        key={caseItem._id || index}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {caseItem.title || `Case #${index + 1}`}
                            </h3>
                            {caseItem.clientName && (
                              <p className="text-sm text-gray-600 mt-1">
                                Client: {caseItem.clientName}
                              </p>
                            )}
                          </div>
                          <span
                            className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusBadgeColor(
                              caseItem.status || "active"
                            )}`}
                          >
                            {getStatusIcon(caseItem.status || "active")}
                            {caseItem.status || "active"}
                          </span>
                        </div>

                        {caseItem.description && (
                          <p className="text-gray-700 mb-3">{caseItem.description}</p>
                        )}

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                          {caseItem.caseType && (
                            <div>
                              <p className="text-gray-500">Case Type</p>
                              <p className="font-medium text-gray-900">
                                {caseItem.caseType}
                              </p>
                            </div>
                          )}
                          {caseItem.startDate && (
                            <div className="flex items-start gap-2">
                              <Calendar className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                              <div>
                                <p className="text-gray-500">Start Date</p>
                                <p className="font-medium text-gray-900">
                                  {new Date(caseItem.startDate).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          )}
                          {caseItem.dueDate && (
                            <div className="flex items-start gap-2">
                              <Calendar className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                              <div>
                                <p className="text-gray-500">Due Date</p>
                                <p className="font-medium text-gray-900">
                                  {new Date(caseItem.dueDate).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          )}
                          {caseItem.budget && (
                            <div>
                              <p className="text-gray-500">Budget</p>
                              <p className="font-medium text-gray-900">
                                Rs. {caseItem.budget}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
                          <button className="px-4 py-2 bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors text-sm font-medium">
                            View Details
                          </button>
                          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            Update Status
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Calendar - 1 column */}
          <div className="lg:col-span-1">
            <CaseCalendar cases={cases} />
          </div>
        </div>

        {/* Empty State Message */}
        {cases.length === 0 && !loading && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Cases Yet
            </h3>
            <p className="text-gray-600 mb-4">
              You don't have any cases assigned yet. Check back soon or contact the
              administrator for more information.
            </p>
            <a
              href="/"
              className="inline-block px-6 py-2 bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors font-medium"
            >
              Back to Home
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyerCases;
