import React from 'react'
import { useState } from 'react'
import {useAuth} from "../context/AuthContext";
import {useNavigate} from "react-router-dom"
import axios from "axios"
import { X } from "lucide-react";

const login = ({ isOpen = false, onClose = () => {} }) => {

  const {setAuth} = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email:"",
    password:"",
  });

  const [error, setError] = useState("");

  const handleLoging = async(e) =>{
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/login", form,{withCredentials:true,});
      setAuth({accessToken: res.data.accessToken, role:res.data.user.role});
      console.log(res.data);
      onClose();
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Login failed");
      console.error(error);
    }

  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-[#0F3D2E]">Log In</h2>
          <button
            onClick={onClose}
            className="text-[#2F2F2F] hover:text-[#0F3D2E]"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleLoging}>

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
            <label className="block text-sm font-medium text-[#2F2F2F] mb-2">Password</label>
            <input type="password" placeholder='Password' 
            value={form.password} 
            onChange={(e) => setForm({...form, password: e.target.value})} 
            className="w-full px-4 py-2 border border-[#1F7A63] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1F7A63]"
            required
            />
          </div>

          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

          <button type="submit" className="w-full bg-[#1F7A63] text-white py-2 rounded-lg hover:bg-[#0F3D2E] transition-colors font-medium">Login</button>
        </form>
      </div>
    </div>
  )
}

export default login
