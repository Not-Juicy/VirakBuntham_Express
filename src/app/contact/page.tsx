"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bus, Phone, Mail, MapPin as MapPinIcon, Clock, Send, MessageCircle, HeadphonesIcon, Building, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        inquiryType: ""
      });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-orange-500" />,
      title: "Phone Support",
      details: ["+855 23 222 000", "+855 17 888 999"],
      description: "Available 24/7 for urgent inquiries"
    },
    {
      icon: <Mail className="w-6 h-6 text-orange-500" />,
      title: "Email Support",
      details: ["info@vireakbuntham.com", "support@vireakbuntham.com"],
      description: "Response within 24 hours"
    },
    {
      icon: <MapPinIcon className="w-6 h-6 text-orange-500" />,
      title: "Main Office",
      details: ["Street 123, Sangkat Wat Phnom", "Khan Daun Penh, Phnom Penh"],
      description: "Open Monday to Saturday, 8AM - 6PM"
    }
  ];

  const offices = [
    {
      city: "Phnom Penh",
      address: "Street 123, Sangkat Wat Phnom",
      phone: "+855 23 222 000",
      hours: "8:00 AM - 6:00 PM",
      manager: "Sokha Chan"
    },
    {
      city: "Siem Reap",
      address: "Near Angkor Wat Ticket Office",
      phone: "+855 63 765 432",
      hours: "7:00 AM - 8:00 PM",
      manager: "Borey Kim"
    },
    {
      city: "Sihanoukville",
      address: "Serendipity Beach Road",
      phone: "+855 34 888 777",
      hours: "8:00 AM - 7:00 PM",
      manager: "Ratanak Te"
    }
  ];

  const faqs = [
    {
      question: "How do I book a ticket?",
      answer: "You can book tickets through our website, mobile app, or by visiting any of our offices. Online booking is available 24/7."
    },
    {
      question: "What is your cancellation policy?",
      answer: "You can cancel your booking up to 24 hours before departure for a full refund. Cancellations within 24 hours are subject to a 50% fee."
    },
    {
      question: "Do you offer group discounts?",
      answer: "Yes, we offer special rates for groups of 10 or more passengers. Please contact our group booking department for details."
    },
    {
      question: "What amenities are available on your buses?",
      answer: "Our buses feature WiFi, air conditioning, comfortable seating, TV entertainment, and refreshments on most routes."
    },
    {
      question: "How early should I arrive for departure?",
      answer: "We recommend arriving at least 30 minutes before departure time. Boarding typically begins 15-20 minutes prior to departure."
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
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-all duration-300 hover:scale-105 font-medium">About</Link>
              <Link href="/contact" className="text-orange-600 font-semibold transition-all duration-300 hover:scale-105">Contact</Link>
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
            Contact Us
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Get In Touch
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 max-w-3xl mx-auto leading-relaxed">
            We're here to help! Reach out to us for any inquiries, support, or feedback
          </p>
        </div>
      </section>

      {/* Enhanced Contact Information */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-orange-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 px-8 py-3 text-sm font-bold shadow-xl rounded-full">
              Contact Information
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent">
              Reach Out to Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Multiple ways to get in touch with our dedicated team
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="group border-0 shadow-xl bg-gradient-to-br from-white to-orange-50 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    {info.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">{info.title}</h3>
                  <div className="space-y-3 mb-6">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-lg text-gray-700 font-medium bg-orange-50 rounded-lg px-4 py-2">{detail}</p>
                    ))}
                  </div>
                  <p className="text-gray-600 font-medium">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Offices */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Enhanced Contact Form */}
            <div>
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-orange-50 overflow-hidden rounded-3xl">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                    <MessageCircle className="w-10 h-10 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold mb-3">Send us a Message</CardTitle>
                  <CardDescription className="text-orange-100 text-lg">
                    Fill out the form below and we'll get back to you as soon as possible
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                        <Send className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
                      <p className="text-lg text-gray-600 max-w-md mx-auto">
                        Thank you for contacting us. We've received your message and will get back to you within 24 hours.
                      </p>
                      <Button 
                        onClick={() => setIsSubmitted(false)}
                        className="mt-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            required
                            placeholder="Enter your full name"
                            className="border-orange-200 focus:border-orange-500 focus:ring-orange-500 h-12 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                            placeholder="Enter your email address"
                            className="border-orange-200 focus:border-orange-500 focus:ring-orange-500 h-12 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">Phone Number</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            placeholder="Enter your phone number"
                            className="border-orange-200 focus:border-orange-500 focus:ring-orange-500 h-12 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="inquiryType" className="text-sm font-semibold text-gray-700">Inquiry Type</Label>
                          <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange("inquiryType", value)}>
                            <SelectTrigger className="border-orange-200 focus:border-orange-500 focus:ring-orange-500 h-12 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                              <SelectValue placeholder="Select inquiry type" />
                            </SelectTrigger>
                            <SelectContent className="border-orange-200 rounded-xl">
                              <SelectItem value="booking" className="rounded-lg hover:bg-orange-50">🎫 Booking Inquiry</SelectItem>
                              <SelectItem value="support" className="rounded-lg hover:bg-orange-50">🛟 Customer Support</SelectItem>
                              <SelectItem value="feedback" className="rounded-lg hover:bg-orange-50">💬 Feedback</SelectItem>
                              <SelectItem value="partnership" className="rounded-lg hover:bg-orange-50">🤝 Partnership</SelectItem>
                              <SelectItem value="other" className="rounded-lg hover:bg-orange-50">📋 Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-sm font-semibold text-gray-700">Subject *</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                          required
                          placeholder="Enter message subject"
                          className="border-orange-200 focus:border-orange-500 focus:ring-orange-500 h-12 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-sm font-semibold text-gray-700">Message *</Label>
                        <Textarea
                          id="message"
                          rows={6}
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          required
                          placeholder="Type your detailed message here..."
                          className="border-orange-200 focus:border-orange-500 focus:ring-orange-500 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 h-14 text-lg font-bold rounded-2xl"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center">
                            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                            Sending Message...
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <Send className="w-6 h-6 mr-3" />
                            Send Message
                          </div>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Office Locations */}
            <div>
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-orange-50 overflow-hidden rounded-3xl">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                    <Building className="w-10 h-10 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold mb-3">Our Offices</CardTitle>
                  <CardDescription className="text-orange-100 text-lg">
                    Visit us at any of our convenient locations across Cambodia
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {offices.map((office, index) => (
                      <div key={index} className="group">
                        <div className="bg-gradient-to-r from-orange-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-orange-200">
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                              <MapPinIcon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">{office.city}</h4>
                              <p className="text-gray-600 mb-3 font-medium">{office.address}</p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                <div className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2">
                                  <Phone className="w-4 h-4 text-orange-500" />
                                  <span className="text-gray-700 font-medium">{office.phone}</span>
                                </div>
                                <div className="flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2">
                                  <Clock className="w-4 h-4 text-orange-500" />
                                  <span className="text-gray-700 font-medium">{office.hours}</span>
                                </div>
                              </div>
                              <div className="mt-3 flex items-center space-x-2">
                                <Users className="w-4 h-4 text-orange-500" />
                                <span className="text-sm font-semibold text-orange-600">Manager: {office.manager}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              FAQ
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-orange-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Support */}
      <section className="py-16 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
              Support
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">24/7 Customer Support</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our dedicated support team is always ready to assist you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-orange-200">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <HeadphonesIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Support</h3>
                <p className="text-gray-600 mb-4">Call us anytime for immediate assistance</p>
                <div className="space-y-2">
                  <p className="font-semibold text-orange-600">+855 23 222 000</p>
                  <p className="text-sm text-gray-600">24/7 Available</p>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center border-orange-200">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 mb-4">Chat with our support team online</p>
                <div className="space-y-2">
                  <Button className="bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-300">
                    Start Chat
                  </Button>
                  <p className="text-sm text-gray-600">Available 8AM - 10PM</p>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center border-orange-200">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">In-Person Support</h3>
                <p className="text-gray-600 mb-4">Visit our offices for personal assistance</p>
                <div className="space-y-2">
                  <p className="font-semibold text-orange-600">3 Locations</p>
                  <p className="text-sm text-gray-600">Phnom Penh, Siem Reap, Sihanoukville</p>
                </div>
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