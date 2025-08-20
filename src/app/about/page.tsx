"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bus, Users, Award, Shield, Globe, Clock, Star, Phone, Mail, MapPin as MapPinIcon, Target, Heart } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const milestones = [
    { year: "2010", title: "Founded", description: "Started with just 5 buses serving Phnom Penh-Siem Reap route" },
    { year: "2015", title: "Expansion", description: "Expanded to 15 destinations with 50 buses in our fleet" },
    { year: "2018", title: "Modernization", description: "Introduced luxury buses with modern amenities" },
    { year: "2020", title: "Digital Transformation", description: "Launched online booking system and mobile app" },
    { year: "2024", title: "Market Leader", description: "Became Cambodia's premier bus service provider" }
  ];

  const stats = [
    { number: "15+", label: "Destinations", icon: <MapPinIcon className="w-8 h-8" /> },
    { number: "100+", label: "Buses", icon: <Bus className="w-8 h-8" /> },
    { number: "1M+", label: "Happy Customers", icon: <Users className="w-8 h-8" /> },
    { number: "14", label: "Years Experience", icon: <Award className="w-8 h-8" /> }
  ];

  const values = [
    {
      title: "Safety First",
      description: "Your safety is our top priority. All buses undergo regular maintenance and our drivers are professionally trained.",
      icon: <Shield className="w-12 h-12 text-orange-500" />
    },
    {
      title: "Customer Service",
      description: "We provide exceptional customer service with 24/7 support and a commitment to your satisfaction.",
      icon: <Heart className="w-12 h-12 text-orange-500" />
    },
    {
      title: "Reliability",
      description: "Count on us for punctual departures and arrivals. We understand that your time is valuable.",
      icon: <Clock className="w-12 h-12 text-orange-500" />
    },
    {
      title: "Innovation",
      description: "We continuously improve our services with modern technology and comfortable amenities.",
      icon: <Target className="w-12 h-12 text-orange-500" />
    }
  ];

  const team = [
    {
      name: "Vireak Buntham",
      role: "Founder & CEO",
      bio: "Visionary leader with over 20 years in transportation industry"
    },
    {
      name: "Sokha Chan",
      role: "Operations Manager",
      bio: "Ensures smooth daily operations across all routes"
    },
    {
      name: "Borey Kim",
      role: "Customer Service Head",
      bio: "Leads our customer support team with excellence"
    },
    {
      name: "Ratanak Te",
      role: "Fleet Manager",
      bio: "Manages our modern bus fleet and maintenance"
    }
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
              <Link href="/routes" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Routes</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">Schedule</Link>
              <Link href="/about" className="text-orange-600 font-semibold transition-all duration-300 hover:scale-105">About</Link>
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
            About Us
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Cambodia's Premier Bus Service
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
            Connecting Cambodia with safe, reliable, and comfortable transportation since 2010
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
                Our Story
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                From Humble Beginnings to Market Leader
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Vireak Buntham Express was founded in 2010 with a simple mission: provide safe, reliable, and comfortable transportation across Cambodia. What started with just 5 buses on a single route has grown into Cambodia's premier bus service provider.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our commitment to excellence, customer satisfaction, and safety has driven our growth. Today, we serve over 15 destinations with a modern fleet of 100+ buses, carrying millions of passengers to their destinations safely and comfortably.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We're proud to contribute to Cambodia's tourism and transportation infrastructure, connecting communities and supporting economic growth throughout the country.
              </p>
            </div>
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <Card key={index} className="border-orange-200">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                          <span className="text-white font-bold">{milestone.year}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.title}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              Our Values
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Drives Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our core values guide every decision we make and every service we provide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-orange-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              Leadership Team
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The experienced professionals behind Vireak Buntham's success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-orange-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{member.name}</h3>
                  <Badge className="mb-3 bg-orange-100 text-orange-700 border-orange-300">
                    {member.role}
                  </Badge>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              Our Mission
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Connecting Cambodia, One Journey at a Time
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Our mission is to provide safe, reliable, and comfortable transportation that connects communities across Cambodia. We strive to exceed customer expectations through exceptional service, modern amenities, and a commitment to safety and sustainability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Connect</h3>
                <p className="text-gray-600">Linking communities across Cambodia</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Protect</h3>
                <p className="text-gray-600">Ensuring passenger safety and security</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Excel</h3>
                <p className="text-gray-600">Delivering exceptional service quality</p>
              </div>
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