import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { User, Mail, Phone, Briefcase, Award, FileText, Save, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { auth, setAuth, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth?.accessToken) return;

      try {
        setLoading(true);
        const res = await axios.get("/api/users/me", {
          headers: {
            Authorization: `Bearer ${auth?.accessToken}`,
          },
          withCredentials: true,
        });
        setProfile(res.data);
        setFormData(res.data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [auth]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const deleteProfile = async () => {
    if (!auth?.accessToken) return;
  
    try{
      setLoading(true);
      const res = await axios.delete(`/api/users/delete/${profile._id}`, {
        headers: {
          Authorization: `Bearer ${auth?.accessToken}`,
        },
        withCredentials: true,
      });
      setSuccess("Profile deleted successfully");
      // Clear authentication and logout user
      setAuth(null);
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.error("Failed to delete profile:", error);
      setError(error.response?.data?.message || "Failed to delete profile");      
    } finally {
      setLoading(false);
    }
  }

  const handleSave = async () => {
    if (!auth?.accessToken) return;

    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      const res = await axios.put(`/api/users/update/${profile._id}`, formData, {
        headers: {
          Authorization: `Bearer ${auth?.accessToken}`,
        },
        withCredentials: true,
      });

      setProfile(res.data);
      setIsEditing(false);
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error("Failed to update profile:", err);
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1F7A63]"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 text-lg">Failed to load profile</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Profile</h1>
          <p className="text-gray-600">Manage and update your account information</p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center justify-between">
            <span>{success}</span>
            <button onClick={() => setSuccess(null)} className="text-green-700 hover:text-green-900">
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-red-700 hover:text-red-900">
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-[#1F7A63] to-[#0F3D2E] p-8 text-white">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-[#D4AF37] rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-[#0F3D2E]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold">{profile.name}</h2>
                <p className="text-[#D4AF37] text-lg">{profile.role}</p>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-8">
            {/* Basic Information */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <User className="h-4 w-4" />
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name || ""}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                    />
                  ) : (
                    <p className="text-gray-900 font-medium">{profile.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </label>
                  <p className="text-gray-900 font-medium">{profile.email}</p>
                  <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                {/* Phone */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Phone className="h-4 w-4" />
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber || ""}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                    />
                  ) : (
                    <p className="text-gray-900 font-medium">{profile.phoneNumber || "Not provided"}</p>
                  )}
                </div>

                {/* Gender */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  {isEditing ? (
                    <select
                      name="gender"
                      value={formData.gender || ""}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  ) : (
                    <p className="text-gray-900 font-medium">{profile.gender || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Professional Information (for Lawyers) */}
            {profile.role === "lawyer" && (
              <div className="mb-8 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Professional Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Specialization */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Briefcase className="h-4 w-4" />
                      Specialization
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="specialization"
                        value={formData.specialization || ""}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                      />
                    ) : (
                      <p className="text-gray-900 font-medium">{profile.specialization || "Not provided"}</p>
                    )}
                  </div>

                  {/* License Number */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Award className="h-4 w-4" />
                      License Number
                    </label>
                    <p className="text-gray-900 font-medium">{profile.licenseNumber || "Not provided"}</p>
                    <p className="text-xs text-gray-500 mt-1">Cannot be changed</p>
                  </div>

                  {/* Years of Experience */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Briefcase className="h-4 w-4" />
                      Years of Experience
                    </label>
                    {isEditing ? (
                      <input
                        type="number"
                        name="experience"
                        value={formData.experience || ""}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                      />
                    ) : (
                      <p className="text-gray-900 font-medium">{profile.experience ? `${profile.experience} years` : "Not provided"}</p>
                    )}
                  </div>

                  {/* Hourly Rate */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                      <Briefcase className="h-4 w-4" />
                      Hourly Rate
                    </label>
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600">Rs.</span>
                        <input
                          type="number"
                          name="hourlyRate"
                          value={formData.hourlyRate || ""}
                          onChange={handleInputChange}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                        />
                        <span className="text-gray-600">/hr</span>
                      </div>
                    ) : (
                      <p className="text-gray-900 font-medium">Rs. {profile.hourlyRate || "Not set"}/hr</p>
                    )}
                  </div>
                </div>

                {/* Bio */}
                <div className="mt-6">
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <FileText className="h-4 w-4" />
                    Professional Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      name="bio"
                      value={formData.bio || ""}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                      placeholder="Write a brief bio about yourself..."
                    />
                  ) : (
                    <p className="text-gray-900 font-medium">{profile.bio || "Not provided"}</p>
                  )}
                </div>
              </div>
            )}

            {/* NIC (if available) */}
            {profile.NIC && (
              <div className="pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Government ID</h3>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">NIC/ID Number</p>
                  <p className="text-gray-900 font-medium">{profile.NIC}</p>
                  <p className="text-xs text-gray-500 mt-1">Cannot be changed</p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-8 pt-8 border-t border-gray-200 flex gap-4">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3 bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors font-medium disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </button>
                </>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-3 bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors font-medium"
                  >
                    Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      if(window.confirm('Are you sure you want to delete your profile? This action cannot be undone.')) {
                        deleteProfile();
                      }
                    }}
                    className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
                  >
                    Delete Profile
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
