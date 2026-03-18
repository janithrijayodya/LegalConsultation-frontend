import { useState } from "react";
import { Scale, Menu, X, User, ChevronDown, Settings } from "lucide-react";
import { Link ,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import Login from "../Pages/login";
import Register from "../Pages/Register";
import { useEffect } from "react";

export  default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const {auth,setAuth} = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      if (!auth?.accessToken) return;
      
      try {
        const res = await axios.get("/api/users/me", {
          headers: {
            Authorization: `Bearer ${auth?.accessToken}`,
          },
          withCredentials: true,
        });
        setProfile(res.data);
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };
    
    fetchProfile();
  }, [auth]);

  const handleLogout = async() => {
    try{
        await axios.post("/api/auth/logout", {}, { withCredentials: true });
        setAuth(null);
        setProfile(null);
        setLoginModalOpen(false);
        setRegisterModalOpen(false);
        setProfileDropdownOpen(false);
        // Add small delay to ensure state updates before navigation
        setTimeout(() => {
          navigate("/", { replace: true });
          window.location.href = "/";
        }, 100);
    }catch(error){
        console.error("Error logging out:", error);
        navigate("/", { replace: true });
    }
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F3D2E] backdrop-blur-md border-b border-[#0F3D2E]">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Scale className="h-7 w-7 text-white" />
            <span className="text-xl font-semibold tracking-tight text-white">LegalConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {auth?.role !== "admin" && (
              <>
                <button onClick={() => scrollToSection('how-it-works')} className="text-sm text-white hover:text-[#D4AF37] transition-colors cursor-pointer bg-none border-none p-0">
                  How It Works
                </button>
                <button onClick={() => scrollToSection('services')} className="text-sm text-white hover:text-[#D4AF37] transition-colors cursor-pointer bg-none border-none p-0">
                  Services
                </button>
                <button onClick={() => scrollToSection('pricing')} className="text-sm text-white hover:text-[#D4AF37] transition-colors cursor-pointer bg-none border-none p-0">
                  Pricing
                </button>
              </>
            )}

            {auth?.role ==="admin" && (
              <Link to="/lawyer-dashboard" className="text-sm text-white hover:text-[#D4AF37] transition-colors">
                Dashboard
              </Link>                           
            )}
            {auth?.role ==="admin" && (
              <Link to="/reports" className="text-sm text-white hover:text-[#D4AF37] transition-colors">
                Reports
              </Link>                           
            )}
            {auth?.role ==="admin" && (
              <Link to="/seeLawyers" className="text-sm text-white hover:text-[#D4AF37] transition-colors">
                Lawyers
              </Link>                           
            )}
            {auth?.role ==="lawyer" && (
              <Link to="/myCases" className="text-sm text-white hover:text-[#D4AF37] transition-colors">
                My Cases
              </Link>                           
            )}
            {auth?.role ==="client" && (
              <Link to="/find-lawyers" className="text-sm text-white hover:text-[#D4AF37] transition-colors">
                Find Lawyers
              </Link>                           
            )}
            
          </div>

          <div className="hidden md:flex items-center gap-4">
              {auth?.accessToken ? (
                  <div className="relative">
                    <button 
                      onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#1F7A63] transition-colors"
                    >
                      <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-[#0F3D2E]" />
                      </div>
                      <ChevronDown className="h-4 w-4 text-white" />
                    </button>

                    {/* Profile Dropdown */}
                    {profileDropdownOpen && profile && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                        {/* Profile Info */}
                        <div className="p-4 border-b border-gray-200 bg-gray-50">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 bg-[#1F7A63] rounded-full flex items-center justify-center">
                              <User className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{profile.name}</p>
                              <p className="text-xs text-gray-600">{profile.email}</p>
                            </div>
                          </div>
                        </div>

                        {/* Profile Details */}
                        <div className="p-4 space-y-2 text-sm border-t border-gray-200">
                          <Link 
                            to="/profile"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1F7A63] rounded-lg hover:bg-[#0F3D2E] transition-colors"
                          >
                            <Settings className="h-4 w-4" />
                            View & Edit Profile
                          </Link>
                        </div>

                        {/* Logout Button */}
                        <div className="p-3 border-t border-gray-200">
                          <button 
                            onClick={handleLogout}
                            className="w-full px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Log Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
              ):(
                  <>
                  <button onClick={() => setLoginModalOpen(true)} className="px-4 py-2 text-sm font-medium text-white hover:text-[#D4AF37] transition-colors">
                      Log In
                  </button>
                  <button onClick={() => setRegisterModalOpen(true)} className="px-4 py-2 text-sm font-medium bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors">
                      Get Started
                  </button>
                  </>
              )}        
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0F3D2E] border-b border-[#0F3D2E]">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
              {auth?.accessToken && profile && (
                <div className="pb-4 border-b border-[#1F7A63]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-[#0F3D2E]" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{profile.name}</p>
                      <p className="text-xs text-gray-300">{profile.email}</p>
                    </div>
                  </div>
                </div>
              )}
              {auth?.role !== "admin" && (
                <>
                  <button onClick={() => scrollToSection('how-it-works')} className="text-sm text-white hover:text-[#D4AF37] transition-colors text-left bg-none border-none p-0 cursor-pointer">
                    How It Works
                  </button>
                  <button onClick={() => scrollToSection('services')} className="text-sm text-white hover:text-[#D4AF37] transition-colors text-left bg-none border-none p-0 cursor-pointer">
                    Services
                  </button>
                  <Link to="#lawyers" className="text-sm text-white hover:text-[#D4AF37] transition-colors">
                    Find Lawyers
                  </Link>
                  <button onClick={() => scrollToSection('pricing')} className="text-sm text-white hover:text-[#D4AF37] transition-colors text-left bg-none border-none p-0 cursor-pointer">
                    Pricing
                  </button>
                </>
              )}
              <div className="flex flex-col gap-2 pt-4 border-t border-[#1F7A63]">
                {auth?.accessToken ? (
                  <button onClick={handleLogout} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
                    Log Out
                  </button>
                ) : (
                  <>
                    <button onClick={() => setLoginModalOpen(true)} className="px-4 py-2 text-sm font-medium text-white hover:text-[#D4AF37] text-left transition-colors">
                      Log In
                    </button>
                    <button onClick={() => setRegisterModalOpen(true)} className="px-4 py-2 text-sm font-medium bg-[#1F7A63] text-white rounded-lg hover:bg-[#0F3D2E] transition-colors">
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
      <Login isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
      <Register isOpen={registerModalOpen} onClose={() => setRegisterModalOpen(false)} />
    </>
  )
}
