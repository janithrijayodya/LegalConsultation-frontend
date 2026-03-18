import React from 'react'
import { useState } from 'react'
import {useNavigate} from "react-router-dom"
import axios from "axios"
import { X } from "lucide-react"

const Register = ({ isOpen = false, onClose = () => {} }) => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    NIC: "",
    phoneNumber: "",
    gender: "",
    password: "",
    role: "client",
    // Lawyer-specific fields
    specialization: "",
    licenseNumber: "",
    experience: "",
    bio: "",
    hourlyRate: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = async(e) =>{
    e.preventDefault();
    try {
      await axios.post("/api/auth/register", form,{withCredentials:true,});
      setForm({ 
        name: "", 
        email: "", 
        NIC: "", 
        phoneNumber: "", 
        gender: "", 
        password: "", 
        role: "client",
        specialization: "",
        licenseNumber: "",
        experience: "",
        bio: "",
        hourlyRate: "",
      });
      alert("Registration successful! Please log in.");
      onClose();
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed");
      console.error(error);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6 p-6 border-b">
          <h2 className="text-2xl font-semibold text-[#0F3D2E]">Sign Up</h2>
          <button
            onClick={onClose}
            className="text-[#2F2F2F] hover:text-[#0F3D2E] transition-colors"
            type="button"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6">

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Sign Up As</label>
            <select value={form.role} 
            onChange={(e) => setForm({...form, role: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            >
              <option value="client">Client</option>
              <option value="lawyer">Lawyer</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Name</label>
            <input type="text" placeholder='Full Name' 
            value={form.name} 
            onChange={(e) => setForm({...form, name: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Email</label>
            <input type="email" placeholder='Email' 
            value={form.email} 
            onChange={(e) => setForm({...form, email: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">NIC</label>
            <input type="text" placeholder='National ID Card' 
            value={form.NIC} 
            onChange={(e) => setForm({...form, NIC: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Phone Number</label>
            <input type="tel" placeholder='Phone Number' 
            value={form.phoneNumber} 
            onChange={(e) => setForm({...form, phoneNumber: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Gender</label>
            <select value={form.gender} 
            onChange={(e) => setForm({...form, gender: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Lawyer-specific fields */}
          {form.role === "lawyer" && (
            <>
              <div className="mb-4 p-4 bg-[#F3F7F5] rounded-lg border border-[#1F7A63]">
                <h3 className="text-sm font-semibold text-[#0F3D2E] mb-4">Lawyer Information</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Specialization</label>
                  <input type="text" placeholder='e.g., Criminal Law, Corporate Law' 
                  value={form.specialization} 
                  onChange={(e) => setForm({...form, specialization: e.target.value})} 
                  className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                  required={form.role === "lawyer"}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">License Number</label>
                  <input type="text" placeholder='License Number' 
                  value={form.licenseNumber} 
                  onChange={(e) => setForm({...form, licenseNumber: e.target.value})} 
                  className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                  required={form.role === "lawyer"}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Years of Experience</label>
                  <input type="number" placeholder='e.g., 5' 
                  value={form.experience} 
                  onChange={(e) => setForm({...form, experience: e.target.value})} 
                  className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                  required={form.role === "lawyer"}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Bio (Optional)</label>
                  <textarea placeholder='Brief bio or introduction' 
                  value={form.bio} 
                  onChange={(e) => setForm({...form, bio: e.target.value})} 
                  className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                  rows="3"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Hourly Rate (Optional)</label>
                  <input type="number" placeholder='e.g., 50' 
                  value={form.hourlyRate} 
                  onChange={(e) => setForm({...form, hourlyRate: e.target.value})} 
                  className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
                  />
                </div>
              </div>
            </>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Password</label>
            <input type="password" placeholder='Password' 
            value={form.password} 
            onChange={(e) => setForm({...form, password: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            />
          </div>

          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

          <button type="submit" className="w-full bg-[#1F7A63] text-white py-2 rounded-lg hover:bg-[#0F3D2E] transition-colors font-medium">Sign Up</button>
        </form>
      </div>
    </div>
  )
}

export default Register
