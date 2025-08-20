"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Clock, Users, Star, Shield, Wifi, Coffee, Plane, Car, Bus, Phone, Mail, MapPin as MapPinIcon, ArrowRight, Quote, User, CreditCard, Armchair, Tv, AirVent, Utensils, Power, Wifi as WifiIcon, Snowflake, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function SearchResults() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState({
    sortBy: "departure",
    priceRange: "all",
    amenities: [] as string[]
  });

  const [searchData, setSearchData] = useState({
    from: "Phnom Penh",
    to: "Sihanoukville",
    date: "2025-08-12",
    returnDate: ""
  });

  const [selectedBus, setSelectedBus] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (bus: any) => {
    setSelectedBus(bus);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBus(null);
  };

  useEffect(() => {
    const from = searchParams.get('from') || "Phnom Penh";
    const to = searchParams.get('to') || "Sihanoukville";
    const date = searchParams.get('date') || "2025-08-12";
    const returnDate = searchParams.get('returnDate') || "";
    
    setSearchData({
      from: formatLocationName(from),
      to: formatLocationName(to),
      date,
      returnDate
    });
  }, [searchParams]);

  const formatLocationName = (location: string) => {
    switch (location) {
      case "phnom-penh": return "Phnom Penh";
      case "siem-reap": return "Siem Reap";
      case "sihanoukville": return "Sihanoukville";
      case "battambang": return "Battambang";
      default: return location;
    }
  };

  const [availableBuses, setAvailableBuses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const from = searchParams.get('from') || "Phnom Penh";
    const to = searchParams.get('to') || "Sihanoukville";
    const date = searchParams.get('date') || "2025-08-12";
    const returnDate = searchParams.get('returnDate') || "";
    
    setSearchData({
      from: formatLocationName(from),
      to: formatLocationName(to),
      date,
      returnDate
    });

    // Fetch real data from API
    fetchBusData(from, to, date);
  }, [searchParams]);

  const fetchBusData = async (from: string, to: string, date: string) => {
    try {
      setLoading(true);
      setError(null);
      
      // First get locations to find IDs
      const locationsResponse = await fetch('/api/locations');
      const locationsData = await locationsResponse.json();
      
      if (!locationsData.success) {
        throw new Error('Failed to fetch locations');
      }

      const fromLocation = locationsData.data.find((loc: any) => 
        loc.name.toLowerCase().replace(/\s+/g, '-') === from
      );
      const toLocation = locationsData.data.find((loc: any) => 
        loc.name.toLowerCase().replace(/\s+/g, '-') === to
      );

      if (!fromLocation || !toLocation) {
        throw new Error('Invalid locations');
      }

      // Get routes with schedules
      const routesResponse = await fetch(`/api/routes?from=${fromLocation.id}&to=${toLocation.id}`);
      const routesData = await routesResponse.json();
      
      if (!routesData.success) {
        throw new Error('Failed to fetch routes');
      }

      // Transform API data to match the format expected by the component
      const transformedBuses = routesData.data.flatMap((route: any) => 
        route.schedules.map((schedule: any) => ({
          id: schedule.id,
          name: schedule.bus.name,
          departure: schedule.departure,
          arrival: schedule.arrival,
          duration: `${Math.floor(route.duration / 60)}:${(route.duration % 60).toString().padStart(2, '0')}h`,
          price: schedule.price,
          availableSeats: Math.floor(Math.random() * 20) + 5, // Simulated available seats
          totalSeats: schedule.bus.type.capacity,
          rating: (Math.random() * 1.5 + 3.5).toFixed(1), // Random rating between 3.5-5.0
          reviews: Math.floor(Math.random() * 2000) + 100, // Random reviews
          amenities: JSON.parse(schedule.bus.type.amenities || '[]'),
          image: `bus-${schedule.bus.id}`,
          type: schedule.bus.type.name,
          scheduleId: schedule.id,
          busId: schedule.bus.id,
          routeId: route.id
        }))
      );

      setAvailableBuses(transformedBuses);
    } catch (err) {
      console.error('Error fetching bus data:', err);
      setError(err instanceof Error ? err.message : 'Failed to load bus data');
      
      // Fallback to sample data if API fails
      setAvailableBuses([
        {
          id: "fallback-1",
          name: "Luxury Hotel 29 Bus",
          departure: "00:45",
          arrival: "05:00",
          duration: "04:15h",
          price: 14.5,
          availableSeats: 3,
          totalSeats: 29,
          rating: 4.8,
          reviews: 1234,
          amenities: ["WiFi", "AC", "TV", "Power Outlet", "Refreshments"],
          image: "bus1",
          type: "Luxury"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "WiFi": return <WifiIcon className="w-4 h-4" />;
      case "AC": return <Snowflake className="w-4 h-4" />;
      case "TV": return <Tv className="w-4 h-4" />;
      case "Power Outlet": return <Power className="w-4 h-4" />;
      case "Refreshments": return <Utensils className="w-4 h-4" />;
      case "Reclining Seats": return <Armchair className="w-4 h-4" />;
      case "Blanket": return <Coffee className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Luxury": return "bg-gradient-to-r from-purple-500 to-purple-600";
      case "Premium": return "bg-gradient-to-r from-orange-500 to-orange-600";
      case "Standard": return "bg-gradient-to-r from-blue-500 to-blue-600";
      case "Deluxe": return "bg-gradient-to-r from-green-500 to-green-600";
      default: return "bg-gradient-to-r from-gray-500 to-gray-600";
    }
  };

  // Filter and sort buses based on current filters
  const getFilteredAndSortedBuses = () => {
    let filtered = [...availableBuses];

    // Apply price range filter
    if (filters.priceRange !== "all") {
      switch (filters.priceRange) {
        case "low":
          filtered = filtered.filter(bus => bus.price < 15);
          break;
        case "medium":
          filtered = filtered.filter(bus => bus.price >= 15 && bus.price <= 20);
          break;
        case "high":
          filtered = filtered.filter(bus => bus.price > 20);
          break;
      }
    }

    // Apply sorting
    switch (filters.sortBy) {
      case "departure":
        filtered.sort((a, b) => {
          const timeA = a.departure.split(':').map(Number);
          const timeB = b.departure.split(':').map(Number);
          return timeA[0] * 60 + timeA[1] - (timeB[0] * 60 + timeB[1]);
        });
        break;
      case "price":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "duration":
        filtered.sort((a, b) => {
          const durationA = parseInt(a.duration.replace(':', ''));
          const durationB = parseInt(b.duration.replace(':', ''));
          return durationA - durationB;
        });
        break;
    }

    return filtered;
  };

  const filteredAndSortedBuses = getFilteredAndSortedBuses();

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Link href={{ pathname: "/search", query: { from: searchParams.get('from'), to: searchParams.get('to'), date: searchParams.get('date'), returnDate: searchParams.get('returnDate') } }} className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Search</Link>
              <Link href="/routes" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Routes</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Schedule</Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Contact</Link>
              <Link href={{ pathname: "/search", query: { from: searchParams.get('from'), to: searchParams.get('to'), date: searchParams.get('date'), returnDate: searchParams.get('returnDate') } }}>
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Book Now
                </Button>
              </Link>
            </nav>
            <Button variant="outline" className="md:hidden border-orange-300 text-orange-600 hover:bg-orange-50">
              Menu
            </Button>
          </div>
        </div>
      </header>

      {/* Enhanced Search Summary */}
      <section className="relative bg-gradient-to-r from-orange-500 to-orange-600 py-8">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mx-auto max-w-4xl">
            <div className="flex flex-col md:flex-row items-center justify-between text-white">
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mb-4 md:mb-0">
                <div className="flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">{searchData.from}</span>
                </div>
                <ArrowRight className="w-5 h-5 hidden md:block" />
                <div className="flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">{searchData.to}</span>
                </div>
                <div className="flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                  <Calendar className="w-5 h-5" />
                  <span className="font-semibold">{searchData.date}</span>
                </div>
                {searchData.returnDate && (
                  <div className="flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                    <Calendar className="w-5 h-5" />
                    <span className="font-semibold">Return: {searchData.returnDate}</span>
                  </div>
                )}
              </div>
              <Link href="/">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 bg-white/10 backdrop-blur-sm rounded-xl px-6 py-2 font-medium transition-all duration-300 hover:scale-105">
                  Modify Search
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Filters Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 border-b border-orange-200 py-8 sticky top-16 z-40 backdrop-blur-sm shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <span className="text-sm font-semibold text-white">Sort by:</span>
                <Select value={filters.sortBy} onValueChange={(value) => setFilters(prev => ({ ...prev, sortBy: value }))}>
                  <SelectTrigger className="w-48 border-white/20 bg-white/10 text-white focus:border-white focus:ring-white/50 rounded-xl backdrop-blur-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-orange-200 rounded-xl bg-white shadow-xl">
                    <SelectItem value="departure" className="rounded-lg hover:bg-orange-50">🕐 Departure Time</SelectItem>
                    <SelectItem value="price" className="rounded-lg hover:bg-orange-50">💰 Price (Low to High)</SelectItem>
                    <SelectItem value="rating" className="rounded-lg hover:bg-orange-50">⭐ Rating</SelectItem>
                    <SelectItem value="duration" className="rounded-lg hover:bg-orange-50">⏱️ Duration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20">
                <span className="text-sm font-semibold text-white">Price range:</span>
                <Select value={filters.priceRange} onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value }))}>
                  <SelectTrigger className="w-40 border-white/20 bg-white/10 text-white focus:border-white focus:ring-white/50 rounded-xl backdrop-blur-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-orange-200 rounded-xl bg-white shadow-xl">
                    <SelectItem value="all" className="rounded-lg hover:bg-orange-50">🎯 All Prices</SelectItem>
                    <SelectItem value="low" className="rounded-lg hover:bg-orange-50">💵 Under $15</SelectItem>
                    <SelectItem value="medium" className="rounded-lg hover:bg-orange-50">💸 $15-$20</SelectItem>
                    <SelectItem value="high" className="rounded-lg hover:bg-orange-50">💎 Over $20</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/30 shadow-lg">
              <Bus className="w-6 h-6 text-white" />
              <span className="text-lg font-bold text-white">{filteredAndSortedBuses.length} buses available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Bus Results */}
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 via-white to-orange-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-orange-200/20 to-orange-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-br from-orange-300/20 to-orange-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto relative z-10">
          {loading && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
                <Bus className="w-8 h-8 text-orange-600 animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Loading available buses...</h3>
              <p className="text-gray-600">Finding the best routes for your journey</p>
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
                <X className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Unable to load buses</h3>
              <p className="text-gray-600 mb-6">{error}</p>
              <Button onClick={() => window.location.reload()} className="bg-orange-600 hover:bg-orange-700 text-white">
                Try Again
              </Button>
            </div>
          )}

          {!loading && !error && filteredAndSortedBuses.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
                <Bus className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">No buses available</h3>
              <p className="text-gray-600 mb-6">No buses found for this route. Please try different dates or locations.</p>
              <Link href="/">
                <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                  Modify Search
                </Button>
              </Link>
            </div>
          )}

          {!loading && !error && filteredAndSortedBuses.length > 0 && (
            <>
              <div className="text-center mb-16">
                <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-8 py-3 text-sm font-bold shadow-xl rounded-full">
                  Available Buses
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent">
                  Choose Your Perfect Journey
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Select from our premium fleet of comfortable and reliable buses for an unforgettable travel experience
                </p>
              </div>
              
              <div className="space-y-12">
            {filteredAndSortedBuses.map((bus) => (
              <Card key={bus.id} className="group hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 border-0 shadow-xl overflow-hidden bg-white rounded-3xl relative">
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/8 to-orange-600/8 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <CardContent className="p-0 relative">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Enhanced Bus Image & Type */}
                    <div className="lg:col-span-3 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 p-10 flex flex-col justify-center items-center text-white relative overflow-hidden">
                      {/* Background pattern */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23fff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>
                      </div>
                      
                      <div className="relative z-10">
                        <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl">
                          <Bus className="w-12 h-12 text-white" />
                        </div>
                        <Badge className="bg-white/20 backdrop-blur-sm text-white border-0 mb-4 px-6 py-3 rounded-full text-sm font-bold shadow-lg">
                          {bus.type}
                        </Badge>
                        <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          <span className="text-base font-bold">{bus.rating}</span>
                          <span className="text-xs text-white/80">({bus.reviews})</span>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Bus Details */}
                    <div className="lg:col-span-6 p-10">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-4xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-500">{bus.name}</h3>
                        <div className="flex items-center space-x-3 bg-gradient-to-r from-orange-100 to-orange-200 rounded-full px-6 py-3 shadow-md hover:shadow-lg transition-shadow duration-300">
                          <Users className="w-5 h-5 text-orange-700" />
                          <span className="text-base font-bold text-orange-800">
                            {bus.availableSeats}/{bus.totalSeats} seats
                          </span>
                        </div>
                      </div>

                      {/* Enhanced Schedule */}
                      <div className="grid grid-cols-3 gap-6 mb-8">
                        <div className="text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                          <div className="text-3xl font-bold text-gray-900 mb-2">{bus.departure}</div>
                          <div className="text-sm text-gray-600 font-semibold">Departure</div>
                        </div>
                        <div className="text-center bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                          <div className="text-2xl font-bold text-orange-600 mb-2">{bus.duration}</div>
                          <div className="text-sm text-orange-700 font-semibold">Duration</div>
                        </div>
                        <div className="text-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                          <div className="text-3xl font-bold text-gray-900 mb-2">{bus.arrival}</div>
                          <div className="text-sm text-gray-600 font-semibold">Arrival</div>
                        </div>
                      </div>

                      {/* Enhanced Amenities */}
                      <div>
                        <div className="text-base font-bold text-gray-800 mb-4">Amenities:</div>
                        <div className="flex flex-wrap gap-3">
                          {bus.amenities.map((amenity, index) => (
                            <Badge key={index} variant="outline" className="border-orange-200 text-orange-700 bg-gradient-to-r from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 transition-all duration-300 rounded-full px-4 py-2 shadow-md hover:shadow-lg hover:scale-105">
                              <span className="flex items-center gap-2">
                                {getAmenityIcon(amenity)}
                                {amenity}
                              </span>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Pricing & Action */}
                    <div className="lg:col-span-3 bg-gradient-to-b from-orange-50 via-white to-orange-50 p-10 flex flex-col justify-center items-center border-l border-orange-200 relative">
                      {/* Background decoration */}
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0 bg-repeat" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ea580c\' fill-opacity=\'0.3\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>
                      </div>
                      
                      <div className="relative z-10">
                        <div className="text-center mb-8">
                          <div className="text-5xl font-bold text-orange-600 mb-3">${bus.price}</div>
                          <div className="text-base text-gray-600 font-semibold">per person</div>
                        </div>
                        <div className="text-center mb-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                          <div className="text-sm text-gray-600 mb-2 font-semibold">Total price</div>
                          <div className="text-3xl font-bold text-gray-900">${bus.price.toFixed(2)}</div>
                        </div>
                        <Link href={{ pathname: "/select-seat", query: { 
                          from: searchParams.get('from'), 
                          to: searchParams.get('to'), 
                          date: searchParams.get('date'), 
                          returnDate: searchParams.get('returnDate'),
                          busId: bus.busId,
                          busName: bus.name,
                          departure: bus.departure,
                          arrival: bus.arrival,
                          price: bus.price,
                          scheduleId: bus.scheduleId,
                          routeId: bus.routeId
                        } }}>
                          <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 h-14 text-xl font-bold rounded-2xl mb-4">
                            Select Seats
                          </Button>
                        </Link>
                        <Button 
                          variant="outline" 
                          className="w-full border-orange-300 text-orange-600 hover:bg-orange-50 rounded-2xl h-12 font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                          onClick={() => handleViewDetails(bus)}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 mt-16">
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
                <li><Link href="/" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Home</Link></li>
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

      {/* Bus Details Modal */}
      {isModalOpen && selectedBus && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">{selectedBus.name}</h3>
                  <p className="text-orange-100">Detailed Information</p>
                </div>
                <button 
                  onClick={closeModal}
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Bus Type and Rating */}
              <div className="flex items-center justify-between mb-6">
                <Badge className={`${getTypeColor(selectedBus.type)} text-white border-0 px-4 py-2 rounded-full text-sm font-semibold`}>
                  {selectedBus.type}
                </Badge>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{selectedBus.rating}</span>
                  <span className="text-gray-500">({selectedBus.reviews} reviews)</span>
                </div>
              </div>

              {/* Schedule Information */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Schedule Information</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-sm text-gray-600 mb-1">Departure</div>
                    <div className="text-xl font-bold text-gray-900">{selectedBus.departure}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600 mb-1">Duration</div>
                    <div className="text-xl font-bold text-gray-900">{selectedBus.duration}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600 mb-1">Arrival</div>
                    <div className="text-xl font-bold text-gray-900">{selectedBus.arrival}</div>
                  </div>
                </div>
              </div>

              {/* Seat Information */}
              <div className="bg-orange-50 rounded-xl p-6 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Seat Availability</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-orange-600" />
                    <span className="text-gray-700">Available Seats</span>
                  </div>
                  <div className="text-xl font-bold text-orange-600">
                    {selectedBus.availableSeats} / {selectedBus.totalSeats}
                  </div>
                </div>
                <div className="mt-3 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full"
                    style={{ width: `${(selectedBus.availableSeats / selectedBus.totalSeats) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Available Amenities</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedBus.amenities.map((amenity: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2 bg-gray-50 rounded-lg p-3">
                      <div className="text-orange-600">
                        {getAmenityIcon(amenity)}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Information */}
              <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Price Details</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600">Price per person</div>
                    <div className="text-3xl font-bold text-orange-600">${selectedBus.price}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Total price</div>
                    <div className="text-2xl font-bold text-gray-900">${selectedBus.price.toFixed(2)}</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  onClick={closeModal}
                  className="flex-1 border-orange-300 text-orange-600 hover:bg-orange-50 rounded-xl h-12 font-semibold"
                >
                  Close
                </Button>
                <Link href={{ pathname: "/select-seat", query: { 
                  from: searchParams.get('from'), 
                  to: searchParams.get('to'), 
                  date: searchParams.get('date'), 
                  returnDate: searchParams.get('returnDate'),
                  busId: selectedBus.busId,
                  busName: selectedBus.name,
                  departure: selectedBus.departure,
                  arrival: selectedBus.arrival,
                  price: selectedBus.price,
                  scheduleId: selectedBus.scheduleId,
                  routeId: selectedBus.routeId
                } }}>
                  <Button className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-12 font-semibold rounded-xl">
                    Select Seats
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}