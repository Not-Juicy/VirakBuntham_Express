"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bus, MapPin, Clock, Star, ArrowRight, Phone, Mail, MapPin as MapPinIcon } from "lucide-react";
import Link from "next/link";

export default function RoutesPage() {
  const popularRoutes = [
    {
      id: 1,
      from: "Phnom Penh",
      to: "Siem Reap",
      duration: "6 hours",
      distance: "314 km",
      price: 15,
      frequency: "Daily departures",
      description: "Direct service between capital and Angkor Wat",
      highlights: ["Express service", "WiFi onboard", "Comfortable seats"]
    },
    {
      id: 2,
      from: "Phnom Penh",
      to: "Sihanoukville",
      duration: "4.5 hours",
      distance: "230 km",
      price: 14,
      frequency: "Multiple daily",
      description: "Coastal route to beaches and islands",
      highlights: ["Scenic route", "Air conditioning", "Rest stops"]
    },
    {
      id: 3,
      from: "Siem Reap",
      to: "Battambang",
      duration: "3.5 hours",
      distance: "175 km",
      price: 12,
      frequency: "Daily service",
      description: "Cultural heritage route",
      highlights: ["Historical sites", "Local markets", "Temple visits"]
    },
    {
      id: 4,
      from: "Phnom Penh",
      to: "Kampot",
      duration: "5 hours",
      distance: "148 km",
      price: 10,
      frequency: "Daily departures",
      description: "Riverside town with pepper plantations",
      highlights: ["Mountain views", "French colonial", "Pepper farms"]
    },
    {
      id: 5,
      from: "Sihanoukville",
      to: "Kep",
      duration: "1.5 hours",
      distance: "50 km",
      price: 6,
      frequency: "Multiple daily",
      description: "Short coastal hop between beach towns",
      highlights: ["Beach access", "Seafood", "Quick transit"]
    },
    {
      id: 6,
      from: "Phnom Penh",
      to: "Poipet",
      duration: "7 hours",
      distance: "365 km",
      price: 18,
      frequency: "Daily service",
      description: "Border crossing to Thailand",
      highlights: ["Border service", "Immigration support", "International travel"]
    }
  ];

  const allDestinations = [
    "Phnom Penh", "Siem Reap", "Sihanoukville", "Battambang", 
    "Kampot", "Kep", "Poipet", "Koh Kong", "Pursat", 
    "Kampong Cham", "Kampong Thom", "Prey Veng", "Svay Rieng", "Takeo", "Kandal"
  ];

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
              <Link href="/routes" className="text-orange-600 font-semibold transition-all duration-300 hover:scale-105">Routes</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Schedule</Link>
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
            Explore Cambodia
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Our Routes & Destinations
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
            Discover our extensive network connecting Cambodia's major cities, towns, and attractions
          </p>
        </div>
      </section>

      {/* Route Network Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">15+ Destinations</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We connect major cities, tourist destinations, and border crossings across Cambodia
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-orange-50 to-white rounded-3xl p-8 border border-orange-200 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {allDestinations.map((destination, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white rounded-xl p-3 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-gray-700">{destination}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-6 py-2 text-sm font-semibold shadow-lg">
              Popular Routes
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Most Traveled Routes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our most popular routes with frequent departures and excellent service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularRoutes.map((route) => (
              <Card key={route.id} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-0 shadow-xl overflow-hidden bg-white rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                      Popular
                    </Badge>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-orange-600">${route.price}</div>
                      <div className="text-sm text-gray-600">from</div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{route.from}</div>
                        <div className="text-sm text-gray-600">Departure</div>
                      </div>
                      <div className="flex flex-col items-center">
                        <ArrowRight className="w-6 h-6 text-orange-500 mb-1" />
                        <div className="text-xs text-gray-600">{route.duration}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-gray-900">{route.to}</div>
                        <div className="text-sm text-gray-600">Arrival</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{route.distance}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{route.frequency}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 text-sm">{route.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {route.highlights.map((highlight, index) => (
                        <Badge key={index} variant="secondary" className="bg-orange-100 text-orange-700 border-orange-300">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Link href={`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}>
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                      Book This Route
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Route Features */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Routes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the best in class service across all our routes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Bus className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Modern Fleet</h3>
              <p className="text-gray-600">Comfortable, air-conditioned buses with modern amenities</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">On Time</h3>
              <p className="text-gray-600">Punctual departures and arrivals you can rely on</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Excellent Service</h3>
              <p className="text-gray-600">Professional staff and customer-focused service</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Wide Coverage</h3>
              <p className="text-gray-600">Extensive network across Cambodia and beyond</p>
            </div>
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