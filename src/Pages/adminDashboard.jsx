import React, { useState, useEffect } from 'react'
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Check, X } from 'lucide-react';

const AdminDashboard = () => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  const fetchPendingRequests = async () => {
    try {
      setLoadingRequests(true);
      console.log("Fetching pending lawyer requests...");
      const response = await axios.get("/api/admin/lawyer-requests/pending", {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${auth?.accessToken}`
        }
      });
      console.log("Response data:", response.data);
      setPendingRequests(response.data);
      setError("");
    } catch (error) {
      console.error("Error details:", error.response || error);
      setError(error.response?.data?.message || "Failed to fetch pending requests");
    } finally {
      setLoadingRequests(false);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      await axios.post(`/api/admin/lawyer-requests/${requestId}/approve`, {}, {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${auth?.accessToken}`
        }
      });
      setSuccess("Lawyer approved successfully!");
      fetchPendingRequests();
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to approve request");
      console.error(error);
    }
  };

  const handleReject = async (requestId) => {
    if (!rejectionReason.trim()) {
      setError("Please provide a rejection reason");
      return;
    }

    try {
      await axios.post(`/api/admin/lawyer-requests/${requestId}/reject`, 
        { rejectionReason },
        { 
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${auth?.accessToken}`
          }
        }
      );
      setSuccess("Lawyer request rejected!");
      setRejectingId(null);
      setRejectionReason("");
      fetchPendingRequests();
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to reject request");
      console.error(error);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });
      setAuth(null);
      navigate("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 mb-6">Welcome, Administrator!</p>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
              {success}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h2 className="text-lg font-semibold text-blue-900 mb-2">Pending Lawyer Requests</h2>
              <p className="text-3xl font-bold text-blue-600">{pendingRequests.length}</p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h2 className="text-lg font-semibold text-green-900 mb-2">Total Cases</h2>
              <p className="text-3xl font-bold text-green-600">0</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <h2 className="text-lg font-semibold text-purple-900 mb-2">Active Lawyers</h2>
              <p className="text-3xl font-bold text-purple-600">0</p>
            </div>
          </div>

          {/* Pending Lawyer Requests Section */}
          <div className="border-t pt-8 mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Pending Lawyer Applications</h3>
            
            {loadingRequests ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Loading requests...</p>
              </div>
            ) : pendingRequests.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-600">No pending lawyer requests</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div key={request._id} className="border rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {/* Left Column */}
                      <div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">Name</p>
                          <p className="text-lg font-semibold text-gray-900">{request.name}</p>
                        </div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="text-sm text-gray-900">{request.email}</p>
                        </div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">Phone</p>
                          <p className="text-sm text-gray-900">{request.phoneNumber}</p>
                        </div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">NIC</p>
                          <p className="text-sm text-gray-900">{request.NIC}</p>
                        </div>
                      </div>

                      {/* Right Column */}
                      <div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">Specialization</p>
                          <p className="text-lg font-semibold text-[#1F7A63]">{request.specialization}</p>
                        </div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">License Number</p>
                          <p className="text-sm text-gray-900">{request.licenseNumber}</p>
                        </div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">Experience</p>
                          <p className="text-sm text-gray-900">{request.experience} years</p>
                        </div>
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">Hourly Rate</p>
                          <p className="text-sm text-gray-900">${request.hourlyRate || "Not set"}</p>
                        </div>
                      </div>
                    </div>

                    {request.bio && (
                      <div className="mb-4 p-3 bg-gray-50 rounded">
                        <p className="text-sm text-gray-600 mb-1">Bio</p>
                        <p className="text-sm text-gray-900">{request.bio}</p>
                      </div>
                    )}

                    {/* Reject Form */}
                    {rejectingId === request._id && (
                      <div className="mb-4 p-4 bg-red-50 rounded border border-red-200">
                        <p className="text-sm font-medium text-red-900 mb-2">Provide rejection reason:</p>
                        <textarea
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder="Reason for rejection..."
                          className="w-full px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                          rows="3"
                        />
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {rejectingId === request._id ? (
                        <>
                          <button
                            onClick={() => handleReject(request._id)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
                          >
                            <X className="h-4 w-4" />
                            Confirm Rejection
                          </button>
                          <button
                            onClick={() => {
                              setRejectingId(null);
                              setRejectionReason("");
                            }}
                            className="px-4 py-2 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 transition-colors font-medium text-sm"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleApprove(request._id)}
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
                          >
                            <Check className="h-4 w-4" />
                            Approve
                          </button>
                          <button
                            onClick={() => setRejectingId(request._id)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
                          >
                            <X className="h-4 w-4" />
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Admin Tools</h3>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                Manage Users
              </button>
              <button className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                View Reports
              </button>
              <button onClick={handleLogout} className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                Logout
              </button>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-700">
              <strong>Admin Info:</strong> Role: <span className="font-mono font-semibold">{auth?.role}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard
