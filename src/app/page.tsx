"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Clock, Users, Star, Shield, Wifi, Coffee, Plane, Car, Bus, Phone, Mail, MapPin as MapPinIcon, ArrowRight, Quote, User, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

export default function Home() {
  const [bookingForm, setBookingForm] = useState({
    from: "",
    to: "",
    date: "",
    returnDate: ""
  });
  
  const [tripType, setTripType] = useState<"one-way" | "round-trip">("one-way");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        console.error('Error parsing user data:', err);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  // All available locations
  const allLocations = [
    { value: "phnom-penh", label: "🏛️ Phnom Penh" },
    { value: "siem-reap", label: "🏯 Siem Reap" },
    { value: "sihanoukville", label: "🏖️ Sihanoukville" },
    { value: "battambang", label: "🏘️ Battambang" },
    { value: "kampot", label: "🌴 Kampot" },
    { value: "kep", label: "🦀 Kep" },
    { value: "poipet", label: "🚉 Poipet" },
    { value: "koh-kong", label: "🏝️ Koh Kong" },
    { value: "pursat", label: "🏞️ Pursat" },
    { value: "kampong-cham", label: "🌊 Kampong Cham" },
    { value: "kampong-thom", label: "🏔️ Kampong Thom" },
    { value: "prey-veng", label: "🌾 Prey Veng" },
    { value: "svay-rieng", label: "🛣️ Svay Rieng" },
    { value: "takeo", label: "🏛️ Takeo" },
    { value: "kandal", label: "🏘️ Kandal" }
  ];

  // Get available locations for "From" dropdown (exclude selected "To" location)
  const getFromLocations = () => {
    return allLocations.filter(location => location.value !== bookingForm.to);
  };

  // Get available locations for "To" dropdown (exclude selected "From" location)
  const getToLocations = () => {
    return allLocations.filter(location => location.value !== bookingForm.from);
  };

  // Function to get tomorrow's date in YYYY-MM-DD format
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const handleInputChange = (field: string, value: string) => {
    setBookingForm(prev => {
      const newState = { ...prev, [field]: value };
      
      // If setting "from" and it matches the current "to", clear "to"
      if (field === "from" && value === prev.to) {
        newState.to = "";
      }
      
      // If setting "to" and it matches the current "from", clear "from"
      if (field === "to" && value === prev.from) {
        newState.from = "";
      }
      
      return newState;
    });
  };

  const handleTripTypeChange = (type: "one-way" | "round-trip") => {
    setTripType(type);
    // Clear return date when switching to one-way
    if (type === "one-way") {
      setBookingForm(prev => ({ ...prev, returnDate: "" }));
    }
  };

  const handleBookNow = () => {
    // Check if we have valid from and to locations
    if (bookingForm.from && bookingForm.to && bookingForm.from !== bookingForm.to) {
      // Navigate to search with current form data
      const searchParams = new URLSearchParams({
        from: bookingForm.from,
        to: bookingForm.to,
        date: bookingForm.date || getTomorrowDate(),
      });
      
      if (bookingForm.returnDate) {
        searchParams.append('returnDate', bookingForm.returnDate);
      }
      
      window.location.href = `/search?${searchParams.toString()}`;
    } else {
      // Scroll to booking form
      const bookingFormElement = document.getElementById('booking-form');
      if (bookingFormElement) {
        bookingFormElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        // Navigate to search with default values
        window.location.href = '/search?from=phnom-penh&to=siem-reap&date=' + getTomorrowDate();
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-orange-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <Bus className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Vireak Buntham</h1>
                <p className="text-orange-600 text-sm font-semibold">Express Travel</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Home</Link>
              <Link href="/routes" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Routes</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Schedule</Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Contact</Link>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 bg-orange-50 rounded-full px-4 py-2">
                    <User className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-800">{user.name}</span>
                  </div>
                  <Button 
                    onClick={handleLogout}
                    variant="outline"
                    className="border-orange-300 text-orange-600 hover:bg-orange-50 flex items-center space-x-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              ) : (
                <Link href="/auth">
                  <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    Sign In
                  </Button>
                </Link>
              )}
              
              <Button 
                onClick={handleBookNow}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Book Now
              </Button>
            </nav>
            <Button variant="outline" className="md:hidden border-orange-300 text-orange-600 hover:bg-orange-50">
              Menu
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-orange-50 to-white">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-orange-400/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-4 py-2 text-sm font-semibold shadow-lg">
              Premium Bus Service
            </Badge>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Travel in
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                {" "}Comfort & Style
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Experience luxury bus transportation across Cambodia with premium amenities, 
              professional service, and unforgettable comfort.
            </p>
          </div>

          {/* Enhanced Booking Form */}
          <div id="booking-form" className="max-w-6xl mx-auto mb-20">
            <div className="relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl blur-2xl opacity-20"></div>
              
              <Card className="relative bg-white border-0 shadow-2xl rounded-3xl overflow-hidden backdrop-blur-sm">
                {/* Header with gradient background */}
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 text-white">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                      <Bus className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-4xl font-bold mb-2">Plan Your Journey</CardTitle>
                    <CardDescription className="text-orange-100 text-lg font-medium">
                      Experience premium travel with just a few clicks
                    </CardDescription>
                  </div>
                </div>
                
                <CardContent className="p-8 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Trip Type Selection */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">Trip Type</h3>
                      <div className="flex gap-4">
                        <button 
                          onClick={() => handleTripTypeChange("one-way")}
                          className={`flex-1 p-4 rounded-xl font-medium shadow-lg transition-all duration-300 hover:scale-105 ${
                            tripType === "one-way" 
                              ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white" 
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          One Way
                        </button>
                        <button 
                          onClick={() => handleTripTypeChange("round-trip")}
                          className={`flex-1 p-4 rounded-xl font-medium shadow-lg transition-all duration-300 hover:scale-105 ${
                            tripType === "round-trip" 
                              ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white" 
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          Round Trip
                        </button>
                      </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">Why Travel With Us?</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                          <Shield className="w-5 h-5 text-orange-500" />
                          <span className="text-sm font-medium text-gray-700">Safe & Secure</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                          <Clock className="w-5 h-5 text-orange-500" />
                          <span className="text-sm font-medium text-gray-700">On Time</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Main Booking Form */}
                  <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 md:p-8 border border-orange-200">
                    <div className={`grid grid-cols-1 md:grid-cols-2 ${tripType === "round-trip" ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-6`}>
                      {/* From Location */}
                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                            <MapPin className="w-3 h-3 text-white" />
                          </div>
                          From
                        </label>
                        <Select onValueChange={(value) => handleInputChange("from", value)}>
                          <SelectTrigger className="h-12 border-orange-200 focus:border-orange-500 focus:ring-orange-500 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                            <SelectValue placeholder="Departure city" />
                          </SelectTrigger>
                          <SelectContent className="border-orange-200 rounded-xl">
                            {getFromLocations().map((location) => (
                              <SelectItem key={location.value} value={location.value} className="rounded-lg">
                                {location.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* To Location */}
                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                            <MapPin className="w-3 h-3 text-white" />
                          </div>
                          To
                        </label>
                        <Select onValueChange={(value) => handleInputChange("to", value)}>
                          <SelectTrigger className="h-12 border-orange-200 focus:border-orange-500 focus:ring-orange-500 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
                            <SelectValue placeholder="Destination city" />
                          </SelectTrigger>
                          <SelectContent className="border-orange-200 rounded-xl">
                            {getToLocations().map((location) => (
                              <SelectItem key={location.value} value={location.value} className="rounded-lg">
                                {location.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {/* Departure Date */}
                      <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                            <Calendar className="w-3 h-3 text-white" />
                          </div>
                          Departure
                        </label>
                        <Input 
                          type="date" 
                          onChange={(e) => handleInputChange("date", e.target.value)}
                          className="h-12 border-orange-200 focus:border-orange-500 focus:ring-orange-500 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                        />
                      </div>
                      
                      {/* Return Date - Only show for round trip */}
                      {tripType === "round-trip" && (
                        <div className="space-y-3">
                          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                              <Calendar className="w-3 h-3 text-white" />
                            </div>
                            Return
                          </label>
                          <Input 
                            type="date" 
                            onChange={(e) => handleInputChange("returnDate", e.target.value)}
                            className="h-12 border-orange-200 focus:border-orange-500 focus:ring-orange-500 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                          />
                        </div>
                      )}
                    </div>
                    
                    {/* Search Button */}
                    <div className="mt-8 flex justify-center">
                      <Link href={{ pathname: "/search", query: { from: bookingForm.from, to: bookingForm.to, date: bookingForm.date, returnDate: bookingForm.returnDate } }}>
                        <Button size="lg" className="px-12 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 h-14 text-lg font-semibold rounded-xl">
                          <Bus className="w-5 h-5 mr-2" />
                          Search Buses
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  
                  {/* Popular Routes */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">Popular Routes</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                      <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-200 transition-all duration-300">
                        Phnom Penh → Siem Reap
                      </button>
                      <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-200 transition-all duration-300">
                        Phnom Penh → Sihanoukville
                      </button>
                      <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-200 transition-all duration-300">
                        Siem Reap → Battambang
                      </button>
                      <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-200 transition-all duration-300">
                        Phnom Penh → Kampot
                      </button>
                      <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-200 transition-all duration-300">
                        Sihanoukville → Kep
                      </button>
                      <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:bg-orange-200 transition-all duration-300">
                        Phnom Penh → Poipet
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-orange-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-orange-400/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-6 py-2 text-sm font-semibold shadow-lg">
              Why Choose Vireak Buntham
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Premium Travel
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                {" "}Experience
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Discover the difference with our exceptional service, modern fleet, and commitment to your comfort
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Safety First Feature */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-orange-100 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Shield className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Safety First</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Professional drivers and rigorously maintained vehicles ensure your safety throughout every journey
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Free WiFi Feature */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-orange-100 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Wifi className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Free WiFi</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Stay connected with complimentary high-speed internet available on all our premium buses
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Premium Comfort Feature */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-orange-100 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Coffee className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Premium Comfort</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Luxurious reclining seats, climate control, and complimentary refreshments for your ultimate comfort
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Always On Time Feature */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-orange-100 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Clock className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Always On Time</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Punctual service with real-time tracking and instant updates for your peace of mind
                  </p>
                  <div className="mt-6 flex justify-center">
                    <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Features Row */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-orange-100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bus className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Modern Fleet</h4>
              <p className="text-gray-600">State-of-the-art buses equipped with latest technology</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-orange-100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Expert Staff</h4>
              <p className="text-gray-600">Professional and friendly crew dedicated to your service</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-orange-100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">5-Star Service</h4>
              <p className="text-gray-600">Consistently rated excellent by our valued passengers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              Testimonials
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Our Passengers Say
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Real experiences from satisfied travelers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-orange-200 shadow-lg">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-orange-500 mb-4" />
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "Amazing service! The bus was clean, comfortable, and the staff was incredibly professional. I'll definitely use Vireak Buntham again."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    SC
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sophie Chan</h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-orange-200 shadow-lg">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-orange-500 mb-4" />
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "Best bus service in Cambodia! On-time departure, comfortable seats, and the WiFi was a lifesaver. Highly recommended!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    MK
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Mike Kim</h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-orange-200 shadow-lg">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-orange-500 mb-4" />
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "Excellent experience from start to finish. The booking process was easy, and the journey was smooth and comfortable."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    LP
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Lisa Park</h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Popular Routes Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-orange-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-orange-200/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-300/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-orange-400/5 rounded-full blur-2xl animate-pulse delay-2000"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-6 py-2 text-sm font-semibold shadow-lg">
              Popular Routes
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Explore Our Most Popular
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                {" "}Destinations
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Discover our most traveled destinations with premium service and unforgettable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Phnom Penh → Siem Reap Route */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                {/* Enhanced Header with Route Visualization */}
                <div className="relative h-56 bg-gradient-to-br from-orange-500 to-orange-600 overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Bus className="w-10 h-10 text-white" />
                    </div>
                    
                    {/* Route Visualization */}
                    <div className="flex items-center space-x-4 text-white mb-4">
                      <div className="text-center">
                        <div className="text-sm font-medium opacity-90">From</div>
                        <div className="text-lg font-bold">PP</div>
                      </div>
                      <div className="flex-1 flex items-center">
                        <div className="w-full h-0.5 bg-white/30"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-full h-0.5 bg-white/30"></div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium opacity-90">To</div>
                        <div className="text-lg font-bold">SR</div>
                      </div>
                    </div>
                    
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">Phnom Penh → Siem Reap</CardTitle>
                      <CardDescription className="text-lg text-gray-700 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-500" />
                        6 hours • 320 km
                      </CardDescription>
                    </div>
                    <MapPin className="w-6 h-6 text-orange-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      </div>
                      <span className="text-sm text-gray-600 font-medium">4.8 (2,341 reviews)</span>
                    </div>
                    <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 shadow-sm">
                      Popular
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-orange-600">$15</span>
                      <span className="text-gray-600 text-sm"> / person</span>
                    </div>
                    <Link href={{ pathname: "/search", query: { from: "phnom-penh", to: "siem-reap", date: getTomorrowDate() } }}>
                      <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-2 rounded-xl font-semibold">
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Phnom Penh → Sihanoukville Route */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                {/* Enhanced Header with Route Visualization */}
                <div className="relative h-56 bg-gradient-to-br from-green-500 to-green-600 overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Bus className="w-10 h-10 text-white" />
                    </div>
                    
                    {/* Route Visualization */}
                    <div className="flex items-center space-x-4 text-white mb-4">
                      <div className="text-center">
                        <div className="text-sm font-medium opacity-90">From</div>
                        <div className="text-lg font-bold">PP</div>
                      </div>
                      <div className="flex-1 flex items-center">
                        <div className="w-full h-0.5 bg-white/30"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-full h-0.5 bg-white/30"></div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium opacity-90">To</div>
                        <div className="text-lg font-bold">SV</div>
                      </div>
                    </div>
                    
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 px-4 py-1 rounded-full text-sm font-semibold">
                      Beach Route
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">Phnom Penh → Sihanoukville</CardTitle>
                      <CardDescription className="text-lg text-gray-700 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-green-500" />
                        4 hours • 230 km
                      </CardDescription>
                    </div>
                    <MapPin className="w-6 h-6 text-green-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 text-gray-300" />
                      </div>
                      <span className="text-sm text-gray-600 font-medium">4.7 (1,892 reviews)</span>
                    </div>
                    <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 shadow-sm">
                      Beach Route
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-green-600">$12</span>
                      <span className="text-gray-600 text-sm"> / person</span>
                    </div>
                    <Link href={{ pathname: "/search", query: { from: "phnom-penh", to: "sihanoukville", date: getTomorrowDate() } }}>
                      <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-2 rounded-xl font-semibold">
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Siem Reap → Battambang Route */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-10 transition-all duration-500"></div>
              <Card className="relative bg-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden h-full">
                {/* Enhanced Header with Route Visualization */}
                <div className="relative h-56 bg-gradient-to-br from-purple-500 to-purple-600 overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Car className="w-10 h-10 text-white" />
                    </div>
                    
                    {/* Route Visualization */}
                    <div className="flex items-center space-x-4 text-white mb-4">
                      <div className="text-center">
                        <div className="text-sm font-medium opacity-90">From</div>
                        <div className="text-lg font-bold">SR</div>
                      </div>
                      <div className="flex-1 flex items-center">
                        <div className="w-full h-0.5 bg-white/30"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                        <div className="w-full h-0.5 bg-white/30"></div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-medium opacity-90">To</div>
                        <div className="text-lg font-bold">BT</div>
                      </div>
                    </div>
                    
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 px-4 py-1 rounded-full text-sm font-semibold">
                      Scenic Route
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">Siem Reap → Battambang</CardTitle>
                      <CardDescription className="text-lg text-gray-700 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-500" />
                        3 hours • 170 km
                      </CardDescription>
                    </div>
                    <MapPin className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      </div>
                      <span className="text-sm text-gray-600 font-medium">4.6 (987 reviews)</span>
                    </div>
                    <Badge className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 shadow-sm">
                      Scenic
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-purple-600">$10</span>
                      <span className="text-gray-600 text-sm"> / person</span>
                    </div>
                    <Link href={{ pathname: "/search", query: { from: "siem-reap", to: "battambang", date: getTomorrowDate() } }}>
                      <Button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-2 rounded-xl font-semibold">
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-white/20 text-white border-0">
              Stay Connected
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get Exclusive Offers & Updates
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about special promotions, new routes, and travel tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border-white/20 text-white placeholder-orange-200 focus:border-orange-300 focus:ring-orange-300"
              />
              <Button className="bg-white text-orange-600 hover:bg-orange-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Bus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Vireak Buntham</h3>
                  <p className="text-orange-400 text-sm">Express Travel</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Premium bus transportation service across Cambodia, providing safe, comfortable, and reliable travel experiences.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Routes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Schedule</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> About Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Our Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Online Booking</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Group Travel</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Cargo Service</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Charter Bus</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-400">+855 12 345 678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-400">info@vireakbuntham.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPinIcon className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-400">Phnom Penh, Cambodia</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Vireak Buntham Express. All rights reserved. | 
              <a href="#" className="hover:text-orange-400 transition-colors duration-300 ml-2">Privacy Policy</a> | 
              <a href="#" className="hover:text-orange-400 transition-colors duration-300 ml-2">Terms of Service</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}