"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bus, Clock, Calendar, MapPin, Star, ArrowRight, Phone, Mail, MapPin as MapPinIcon, Download } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SchedulePage() {
  const [selectedRoute, setSelectedRoute] = useState("all");
  const [selectedDay, setSelectedDay] = useState("all");

  const schedules = [
    {
      id: 1,
      route: "Phnom Penh - Siem Reap",
      departure: "06:00",
      arrival: "12:00",
      duration: "6h",
      busType: "Luxury",
      price: 15,
      frequency: "Daily",
      amenities: ["WiFi", "AC", "TV", "Refreshments"]
    },
    {
      id: 2,
      route: "Phnom Penh - Siem Reap",
      departure: "08:00",
      arrival: "14:00",
      duration: "6h",
      busType: "Premium",
      price: 18,
      frequency: "Daily",
      amenities: ["WiFi", "AC", "TV", "Power Outlet", "Refreshments"]
    },
    {
      id: 3,
      route: "Phnom Penh - Siem Reap",
      departure: "14:00",
      arrival: "20:00",
      duration: "6h",
      busType: "Standard",
      price: 12,
      frequency: "Daily",
      amenities: ["WiFi", "AC", "TV"]
    },
    {
      id: 4,
      route: "Phnom Penh - Sihanoukville",
      departure: "07:00",
      arrival: "11:30",
      duration: "4.5h",
      busType: "Luxury",
      price: 14,
      frequency: "Daily",
      amenities: ["WiFi", "AC", "TV", "Refreshments"]
    },
    {
      id: 5,
      route: "Phnom Penh - Sihanoukville",
      departure: "13:00",
      arrival: "17:30",
      duration: "4.5h",
      busType: "Standard",
      price: 10,
      frequency: "Daily",
      amenities: ["WiFi", "AC"]
    },
    {
      id: 6,
      route: "Siem Reap - Battambang",
      departure: "09:00",
      arrival: "12:30",
      duration: "3.5h",
      busType: "Standard",
      price: 12,
      frequency: "Daily",
      amenities: ["WiFi", "AC", "TV"]
    },
    {
      id: 7,
      route: "Phnom Penh - Kampot",
      departure: "08:00",
      arrival: "13:00",
      duration: "5h",
      busType: "Standard",
      price: 10,
      frequency: "Daily",
      amenities: ["WiFi", "AC"]
    },
    {
      id: 8,
      route: "Sihanoukville - Kep",
      departure: "10:00",
      arrival: "11:30",
      duration: "1.5h",
      busType: "Standard",
      price: 6,
      frequency: "Daily",
      amenities: ["AC"]
    },
    {
      id: 9,
      route: "Phnom Penh - Poipet",
      departure: "07:30",
      arrival: "14:30",
      duration: "7h",
      busType: "Luxury",
      price: 18,
      frequency: "Daily",
      amenities: ["WiFi", "AC", "TV", "Refreshments", "Power Outlet"]
    }
  ];

  const routes = [
    "all",
    "Phnom Penh - Siem Reap",
    "Phnom Penh - Sihanoukville", 
    "Siem Reap - Battambang",
    "Phnom Penh - Kampot",
    "Sihanoukville - Kep",
    "Phnom Penh - Poipet"
  ];

  const days = [
    { value: "all", label: "All Days" },
    { value: "monday", label: "Monday" },
    { value: "tuesday", label: "Tuesday" },
    { value: "wednesday", label: "Wednesday" },
    { value: "thursday", label: "Thursday" },
    { value: "friday", label: "Friday" },
    { value: "saturday", label: "Saturday" },
    { value: "sunday", label: "Sunday" }
  ];

  const filteredSchedules = schedules.filter(schedule => {
    const routeMatch = selectedRoute === "all" || schedule.route === selectedRoute;
    // For demo purposes, we'll assume all schedules run daily
    const dayMatch = selectedDay === "all" || true;
    return routeMatch && dayMatch;
  });

  const getBusTypeColor = (type: string) => {
    switch (type) {
      case "Luxury": return "bg-gradient-to-r from-purple-500 to-purple-600";
      case "Premium": return "bg-gradient-to-r from-orange-500 to-orange-600";
      case "Standard": return "bg-gradient-to-r from-blue-500 to-blue-600";
      default: return "bg-gradient-to-r from-gray-500 to-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-orange-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <Bus className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Vireak Buntham</h1>
                <p className="text-orange-600 text-sm font-semibold">Express Travel</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Home</Link>
              <Link href="/routes" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Routes</Link>
              <Link href="/schedule" className="text-orange-600 font-semibold transition-all duration-300 hover:scale-105">Schedule</Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Contact</Link>
              <Link href="/">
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

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-white/20 backdrop-blur-sm text-white border-0 px-6 py-2 text-sm font-semibold shadow-lg">
            Bus Schedule
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Departure Times & Routes
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
            Plan your journey with our comprehensive bus schedule and real-time departure information
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 bg-white border-b border-orange-200">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-semibold text-gray-700">Route:</span>
                <Select value={selectedRoute} onValueChange={setSelectedRoute}>
                  <SelectTrigger className="w-48 border-orange-200 focus:border-orange-500 focus:ring-orange-500 rounded-xl bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-orange-200 rounded-xl">
                    {routes.map((route) => (
                      <SelectItem key={route} value={route} className="rounded-lg">
                        {route === "all" ? "All Routes" : route}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-semibold text-gray-700">Day:</span>
                <Select value={selectedDay} onValueChange={setSelectedDay}>
                  <SelectTrigger className="w-40 border-orange-200 focus:border-orange-500 focus:ring-orange-500 rounded-xl bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-orange-200 rounded-xl">
                    {days.map((day) => (
                      <SelectItem key={day.value} value={day.value} className="rounded-lg">
                        {day.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button className="bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-300">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Table */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bus Schedule</h2>
            <p className="text-lg text-gray-600">
              Showing {filteredSchedules.length} departures
            </p>
          </div>

          <div className="space-y-4">
            {filteredSchedules.map((schedule) => (
              <Card key={schedule.id} className="hover:shadow-lg transition-all duration-300 border-orange-200">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    {/* Route */}
                    <div className="md:col-span-3">
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-orange-500" />
                        <div>
                          <div className="font-semibold text-gray-900">{schedule.route}</div>
                          <div className="text-sm text-gray-600">{schedule.frequency}</div>
                        </div>
                      </div>
                    </div>

                    {/* Departure/Arrival */}
                    <div className="md:col-span-3">
                      <div className="flex items-center justify-between">
                        <div className="text-center">
                          <div className="text-lg font-bold text-gray-900">{schedule.departure}</div>
                          <div className="text-sm text-gray-600">Departure</div>
                        </div>
                        <div className="flex flex-col items-center">
                          <ArrowRight className="w-5 h-5 text-orange-500 mb-1" />
                          <div className="text-xs text-gray-600">{schedule.duration}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-gray-900">{schedule.arrival}</div>
                          <div className="text-sm text-gray-600">Arrival</div>
                        </div>
                      </div>
                    </div>

                    {/* Bus Type */}
                    <div className="md:col-span-2">
                      <Badge className={`${getBusTypeColor(schedule.busType)} text-white border-0`}>
                        {schedule.busType}
                      </Badge>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-2">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-orange-600">${schedule.price}</div>
                        <div className="text-sm text-gray-600">per person</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="md:col-span-2">
                      <Link href={`/search?from=${encodeURIComponent(schedule.route.split(' - ')[0])}&to=${encodeURIComponent(schedule.route.split(' - ')[1])}`}>
                        <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {schedule.amenities.map((amenity, index) => (
                        <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-700 border-orange-300">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Information */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Schedule Information</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about our bus schedules
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-6 h-6 mr-2 text-orange-500" />
                  Departure Times
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• All times are local Cambodia time</li>
                  <li>• Departures are guaranteed within 15 minutes</li>
                  <li>• Early arrival possible depending on traffic</li>
                  <li>• Boarding begins 30 minutes before departure</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-6 h-6 mr-2 text-orange-500" />
                  Frequency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Most routes operate daily</li>
                  <li>• Some routes have limited weekend service</li>
                  <li>• Holiday schedules may vary</li>
                  <li>• Additional services during peak seasons</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-6 h-6 mr-2 text-orange-500" />
                  Service Quality
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Professional drivers with safety training</li>
                  <li>• Regular maintenance and safety checks</li>
                  <li>• Customer service available 24/7</li>
                  <li>• Comfortable seating and climate control</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                  <Bus className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Vireak Buntham</span>
              </div>
              <p className="text-gray-400">Your trusted travel partner in Cambodia</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
                <li><Link href="/routes" className="hover:text-orange-500">Routes</Link></li>
                <li><Link href="/schedule" className="hover:text-orange-500">Schedule</Link></li>
                <li><Link href="/about" className="hover:text-orange-500">About</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/search" className="hover:text-orange-500">Bus Booking</Link></li>
                <li><Link href="/contact" className="hover:text-orange-500">Customer Support</Link></li>
                <li><Link href="#" className="hover:text-orange-500">Group Travel</Link></li>
                <li><Link href="#" className="hover:text-orange-500">Cargo Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+855 23 222 000</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>info@vireakbuntham.com</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPinIcon className="w-4 h-4" />
                  <span>Phnom Penh, Cambodia</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Vireak Buntham Express. All rights reserved. | 
              <Link href="#" className="hover:text-orange-400 transition-colors duration-300 ml-2">Privacy Policy</Link> | 
              <Link href="#" className="hover:text-orange-400 transition-colors duration-300 ml-2">Terms of Service</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}