'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Bus, 
  User, 
  DollarSign, 
  Clock, 
  MapPin, 
  ChevronLeft,
  CheckCircle,
  XCircle,
  Armchair,
  CreditCard,
  Phone,
  Mail,
  AlertTriangle,
  Shield,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  CreditCard as CardIcon,
  Wifi,
  WifiOff,
  Users
} from 'lucide-react'

interface Seat {
  id: string
  number: string
  type: 'window' | 'aisle' | 'middle'
  deck: 'upper' | 'lower'
  status: 'available' | 'selected' | 'occupied'
  price: number
}

interface Passenger {
  id: string
  name: string
  nationality: string
  gender: string
  seatId: string
}

export default function SelectSeatPage() {
  const searchParams = useSearchParams()
  const socketRef = useRef<any>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected')
  const [realTimeUpdates, setRealTimeUpdates] = useState<string[]>([])
  const [selectedSeats, setSelectedSeats] = useState<string[]>([])
  const [journeyData, setJourneyData] = useState({
    from: 'Phnom Penh',
    to: 'Sihanoukville',
    date: 'August 12, 2025',
    returnDate: '',
    departure: '00:45',
    arrival: '06:30',
    busName: 'Luxury Hotel 29 Bus',
    basePrice: 14.5,
    scheduleId: '',
    busId: '',
    routeId: ''
  })

  useEffect(() => {
    const from = searchParams.get('from') || 'Phnom Penh'
    const to = searchParams.get('to') || 'Sihanoukville'
    const date = searchParams.get('date') || '2025-08-12'
    const returnDate = searchParams.get('returnDate') || ''
    const departure = searchParams.get('departure') || '00:45'
    const arrival = searchParams.get('arrival') || '06:30'
    const busName = searchParams.get('busName') || 'Luxury Hotel 29 Bus'
    const basePrice = parseFloat(searchParams.get('price') || '14.5')
    const scheduleId = searchParams.get('scheduleId') || ''
    const busId = searchParams.get('busId') || ''
    const routeId = searchParams.get('routeId') || ''

    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })

    const formattedReturnDate = returnDate ? new Date(returnDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) : ''

    setJourneyData({
      from: formatLocationName(from),
      to: formatLocationName(to),
      date: formattedDate,
      returnDate: formattedReturnDate,
      departure,
      arrival,
      busName,
      basePrice,
      scheduleId,
      busId,
      routeId
    })

    // Initialize WebSocket connection
    if (scheduleId) {
      initializeWebSocket(scheduleId)
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [searchParams])

  const initializeWebSocket = (scheduleId: string) => {
    setConnectionStatus('connecting')
    
    try {
      // Connect to WebSocket server
      socketRef.current = new WebSocket(`ws://localhost:3000/api/socketio`)
      
      socketRef.current.onopen = () => {
        setIsConnected(true)
        setConnectionStatus('connected')
        addRealTimeUpdate('Connected to real-time seat selection')
        
        // Join the schedule room
        socketRef.current.send(JSON.stringify({
          type: 'join_schedule',
          scheduleId: scheduleId
        }))
      }

      socketRef.current.onmessage = (event) => {
        const data = JSON.parse(event.data)
        
        switch (data.type) {
          case 'seat_selected':
            handleSeatSelected(data.seatId, data.userId)
            addRealTimeUpdate(`Seat ${data.seatNumber} selected by another user`)
            break
          case 'seat_released':
            handleSeatReleased(data.seatId)
            addRealTimeUpdate(`Seat ${data.seatNumber} is now available`)
            break
          case 'user_joined':
            addRealTimeUpdate(`Another user joined the seat selection`)
            break
          case 'user_left':
            addRealTimeUpdate(`A user left the seat selection`)
            break
          case 'seat_status_update':
            updateSeatStatus(data.seats)
            break
        }
      }

      socketRef.current.onclose = () => {
        setIsConnected(false)
        setConnectionStatus('disconnected')
        addRealTimeUpdate('Disconnected from real-time updates')
        
        // Attempt to reconnect after 3 seconds
        setTimeout(() => {
          if (scheduleId) {
            initializeWebSocket(scheduleId)
          }
        }, 3000)
      }

      socketRef.current.onerror = (error) => {
        console.error('WebSocket error:', error)
        addRealTimeUpdate('Connection error occurred')
      }
    } catch (error) {
      console.error('Failed to initialize WebSocket:', error)
      setConnectionStatus('disconnected')
      addRealTimeUpdate('Failed to connect to real-time updates')
    }
  }

  const addRealTimeUpdate = (message: string) => {
    setRealTimeUpdates(prev => {
      const newUpdates = [message, ...prev].slice(0, 5) // Keep only last 5 updates
      return newUpdates
    })
  }

  const handleSeatSelected = (seatId: string, userId: string) => {
    setSeats(prevSeats => 
      prevSeats.map(seat => 
        seat.id === seatId && seat.status !== 'selected'
          ? { ...seat, status: 'occupied' }
          : seat
      )
    )
  }

  const handleSeatReleased = (seatId: string) => {
    setSeats(prevSeats => 
      prevSeats.map(seat => 
        seat.id === seatId && seat.status === 'occupied'
          ? { ...seat, status: 'available' }
          : seat
      )
    )
  }

  const updateSeatStatus = (updatedSeats: any[]) => {
    setSeats(prevSeats => 
      prevSeats.map(seat => {
        const updatedSeat = updatedSeats.find(s => s.id === seat.id)
        if (updatedSeat && seat.status !== 'selected') {
          return { ...seat, status: updatedSeat.status }
        }
        return seat
      })
    )
  }

  const formatLocationName = (location: string) => {
    switch (location) {
      case "phnom-penh": return "Phnom Penh";
      case "siem-reap": return "Siem Reap";
      case "sihanoukville": return "Sihanoukville";
      case "battambang": return "Battambang";
      default: return location;
    }
  };
  const [seats, setSeats] = useState<Seat[]>([])

  useEffect(() => {
    const generateSeats = () => {
      const lowerDeckSeats: Seat[] = []
      const upperDeckSeats: Seat[] = []
      
      // Generate lower deck seats (13 rows, 2 seats per row)
      for (let i = 1; i <= 13; i++) {
        const seatLetter = i <= 9 ? String.fromCharCode(64 + i) : String.fromCharCode(64 + i)
        lowerDeckSeats.push({
          id: `${i}A`,
          number: `${i}A`,
          type: 'window',
          deck: 'lower',
          status: i === 13 ? 'occupied' : 'available',
          price: journeyData.basePrice
        })
        lowerDeckSeats.push({
          id: `${i}B`,
          number: `${i}B`,
          type: 'aisle',
          deck: 'lower',
          status: 'available',
          price: journeyData.basePrice
        })
      }
      
      // Generate upper deck seats (16 rows, 2 seats per row)
      for (let i = 14; i <= 29; i++) {
        const seatLetter = i <= 9 ? String.fromCharCode(64 + i) : String.fromCharCode(64 + i)
        upperDeckSeats.push({
          id: `${i}A`,
          number: `${i}A`,
          type: 'window',
          deck: 'upper',
          status: 'available',
          price: journeyData.basePrice + 2
        })
        upperDeckSeats.push({
          id: `${i}B`,
          number: `${i}B`,
          type: 'aisle',
          deck: 'upper',
          status: 'available',
          price: journeyData.basePrice + 2
        })
      }
      
      return [...lowerDeckSeats, ...upperDeckSeats]
    }
    
    setSeats(generateSeats())
  }, [journeyData.basePrice])

  const [passengers, setPassengers] = useState<Passenger[]>([])
  const [billingInfo, setBillingInfo] = useState({
    email: '',
    phone: ''
  })

  const handleSeatClick = (seatId: string) => {
    const seat = seats.find(s => s.id === seatId)
    if (!seat || seat.status === 'occupied') return

    const wasSelected = selectedSeats.includes(seatId)
    
    setSeats(prevSeats => 
      prevSeats.map(s => 
        s.id === seatId 
          ? { ...s, status: s.status === 'selected' ? 'available' : 'selected' }
          : s
      )
    )

    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    )

    // Send WebSocket message
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const message = wasSelected 
        ? {
            type: 'release_seat',
            scheduleId: journeyData.scheduleId,
            seatId: seatId,
            seatNumber: seatId
          }
        : {
            type: 'select_seat',
            scheduleId: journeyData.scheduleId,
            seatId: seatId,
            seatNumber: seatId
          }
      
      socketRef.current.send(JSON.stringify(message))
    }

    // Add passenger when seat is selected
    if (!wasSelected) {
      setPassengers(prev => [
        ...prev,
        {
          id: `passenger-${Date.now()}`,
          name: '',
          nationality: '',
          gender: '',
          seatId: seatId
        }
      ])
    } else {
      // Remove passenger when seat is deselected
      setPassengers(prev => prev.filter(p => p.seatId !== seatId))
    }
  }

  const handlePassengerChange = (passengerId: string, field: keyof Passenger, value: string) => {
    setPassengers(prev => 
      prev.map(p => 
        p.id === passengerId ? { ...p, [field]: value } : p
      )
    )
  }

  const getSeatColor = (status: string) => {
    switch (status) {
      case 'selected':
        return 'bg-gradient-to-br from-orange-500 to-orange-600 text-white border-orange-700 shadow-lg'
      case 'occupied':
        return 'bg-gradient-to-br from-red-500 to-red-600 text-white border-red-700 shadow-lg'
      default:
        return 'bg-gradient-to-br from-white to-gray-50 text-gray-700 border-gray-300 hover:from-orange-50 hover:to-orange-100 hover:border-orange-400'
    }
  }

  const getSeatIcon = (type: string) => {
    return <Armchair className="w-4 h-4" />
  }

  const selectedSeatDetails = seats.filter(seat => selectedSeats.includes(seat.id))
  const subtotal = selectedSeatDetails.reduce((sum, seat) => sum + seat.price, 0)
  const discount = subtotal * 0.05 // 5% discount
  const total = subtotal - discount

  const lowerDeckSeats = seats.filter(seat => seat.deck === 'lower')
  const upperDeckSeats = seats.filter(seat => seat.deck === 'upper')

  const renderSeatRow = (rowSeats: Seat[], startIndex: number) => {
    const rows = []
    for (let i = 0; i < rowSeats.length; i += 4) {
      const leftSeats = rowSeats.slice(i, i + 2)
      const rightSeats = rowSeats.slice(i + 2, i + 4)
      
      rows.push(
        <div key={i} className="flex justify-center items-center gap-6 mb-4">
          {/* Left side seats */}
          <div className="flex gap-4">
            {leftSeats.map((seat) => (
              <button
                key={seat.id}
                onClick={() => handleSeatClick(seat.id)}
                disabled={seat.status === 'occupied'}
                className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center w-16 h-16 shadow-sm hover:shadow-md ${getSeatColor(seat.status)} ${seat.status === 'occupied' ? 'cursor-not-allowed opacity-75' : 'cursor-pointer hover:scale-110 hover:shadow-lg'}`}
              >
                {getSeatIcon(seat.type)}
                <span className="text-xs font-bold mt-1">{seat.number}</span>
              </button>
            ))}
          </div>
          
          {/* Aisle space (invisible but maintains spacing) */}
          <div className="w-8"></div>
          
          {/* Right side seats */}
          <div className="flex gap-4">
            {rightSeats.map((seat) => (
              <button
                key={seat.id}
                onClick={() => handleSeatClick(seat.id)}
                disabled={seat.status === 'occupied'}
                className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center justify-center w-16 h-16 shadow-sm hover:shadow-md ${getSeatColor(seat.status)} ${seat.status === 'occupied' ? 'cursor-not-allowed opacity-75' : 'cursor-pointer hover:scale-110 hover:shadow-lg'}`}
              >
                {getSeatIcon(seat.type)}
                <span className="text-xs font-bold mt-1">{seat.number}</span>
              </button>
            ))}
          </div>
        </div>
      )
      
      // Add space after every 2 rows with subtle divider
      if ((i + 4) % 8 === 0 && i + 4 < rowSeats.length) {
        rows.push(
          <div key={`divider-${i}`} className="flex justify-center mb-6">
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
          </div>
        )
      }
    }
    return rows
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href={{ pathname: "/search", query: { from: searchParams.get('from'), to: searchParams.get('to'), date: searchParams.get('date'), returnDate: searchParams.get('returnDate') } }} className="flex items-center space-x-2">
              <Bus className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold text-orange-600">Vireak Buntham</span>
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">Home</Link>
              <Link href="/routes" className="text-gray-700 hover:text-orange-600 transition-colors">Routes</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-orange-600 transition-colors">Schedule</Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-colors">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</Link>
              <Link href={{ pathname: "/search", query: { from: searchParams.get('from'), to: searchParams.get('to'), date: searchParams.get('date'), returnDate: searchParams.get('returnDate') } }} className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors">
                Book Now
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Real-time Status Indicator */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-200 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {connectionStatus === 'connected' ? (
                <div className="flex items-center space-x-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Wifi className="w-4 h-4" />
                  <span>Real-time updates active</span>
                </div>
              ) : connectionStatus === 'connecting' ? (
                <div className="flex items-center space-x-2 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Wifi className="w-4 h-4 animate-pulse" />
                  <span>Connecting...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                  <WifiOff className="w-4 h-4" />
                  <span>Offline mode</span>
                </div>
              )}
              <div className="flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                <Users className="w-4 h-4" />
                <span>{selectedSeats.length} seats selected</span>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              {realTimeUpdates.length > 0 && (
                <span className="italic">{realTimeUpdates[0]}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Journey Summary */}
        <Card className="mb-8 bg-white shadow-lg border-orange-200">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{journeyData.from}</div>
                  <div className="text-sm text-gray-600">{journeyData.departure}</div>
                </div>
                <div className="flex flex-col items-center">
                  <Bus className="w-8 h-8 text-orange-500" />
                  <div className="w-24 h-0.5 bg-orange-300 my-2"></div>
                  <div className="text-xs text-gray-600">Direct</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">{journeyData.to}</div>
                  <div className="text-sm text-gray-600">{journeyData.arrival}</div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-orange-600">{journeyData.busName}</div>
                <div className="text-sm text-gray-600">{journeyData.date}</div>
                {journeyData.returnDate && (
                  <div className="text-sm text-orange-600 font-medium">Return: {journeyData.returnDate}</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:w-2/3 space-y-8">
            {/* Seat Selection Area */}
            <Card className="bg-white shadow-lg border-orange-200">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-800 flex items-center">
                  <Armchair className="w-6 h-6 mr-2 text-orange-500" />
                  Select Your Seats
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Legend */}
                <div className="flex flex-wrap gap-6 mb-8 p-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-200 shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl border-2 bg-gradient-to-br from-white to-gray-50 border-gray-300 shadow-sm"></div>
                    <span className="text-sm font-medium text-gray-700">Available</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl border-2 bg-gradient-to-br from-orange-500 to-orange-600 border-orange-700 shadow-lg"></div>
                    <span className="text-sm font-medium text-gray-700">Selected</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-xl border-2 bg-gradient-to-br from-red-500 to-red-600 border-red-700 shadow-lg"></div>
                    <span className="text-sm font-medium text-gray-700">Occupied</span>
                  </div>
                </div>

                {/* Lower Deck */}
                <div className="mb-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                      <Bus className="w-5 h-5 mr-2 text-orange-500" />
                      Lower Deck
                    </h3>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-300">
                      ${journeyData.basePrice.toFixed(2)} per seat
                    </Badge>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl border border-orange-200 shadow-sm">
                    {renderSeatRow(lowerDeckSeats, 0)}
                  </div>
                </div>

                {/* Upper Deck */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                      <Bus className="w-5 h-5 mr-2 text-orange-500" />
                      Upper Deck
                    </h3>
                    <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-300">
                      ${(journeyData.basePrice + 2).toFixed(2)} per seat
                    </Badge>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl border border-orange-200 shadow-sm">
                    {renderSeatRow(upperDeckSeats, 0)}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Passenger Details */}
            {selectedSeats.length > 0 && (
              <Card className="bg-white shadow-lg border-orange-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800 flex items-center">
                    <User className="w-6 h-6 mr-2 text-orange-500" />
                    Passenger Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {passengers.map((passenger, index) => {
                      const seat = seats.find(s => s.id === passenger.seatId)
                      return (
                        <div key={passenger.id} className="bg-gradient-to-r from-orange-50 to-white p-6 rounded-2xl border border-orange-200 shadow-sm">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-semibold text-gray-800">Passenger {index + 1}</h4>
                            <Badge className="bg-orange-500 text-white">
                              Seat {seat?.number}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <Label htmlFor={`name-${passenger.id}`} className="text-sm font-medium text-gray-700">
                                Full Name *
                              </Label>
                              <Input
                                id={`name-${passenger.id}`}
                                value={passenger.name}
                                onChange={(e) => handlePassengerChange(passenger.id, 'name', e.target.value)}
                                placeholder="Enter full name"
                                className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500"
                              />
                            </div>
                            <div>
                              <Label htmlFor={`nationality-${passenger.id}`} className="text-sm font-medium text-gray-700">
                                Nationality *
                              </Label>
                              <Input
                                id={`nationality-${passenger.id}`}
                                value={passenger.nationality}
                                onChange={(e) => handlePassengerChange(passenger.id, 'nationality', e.target.value)}
                                placeholder="Enter nationality"
                                className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500"
                              />
                            </div>
                            <div>
                              <Label htmlFor={`gender-${passenger.id}`} className="text-sm font-medium text-gray-700">
                                Gender *
                              </Label>
                              <Select value={passenger.gender} onValueChange={(value) => handlePassengerChange(passenger.id, 'gender', value)}>
                                <SelectTrigger className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500">
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="male">Male</SelectItem>
                                  <SelectItem value="female">Female</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Billing Information */}
            {selectedSeats.length > 0 && (
              <Card className="bg-white shadow-lg border-orange-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800 flex items-center">
                    <CreditCard className="w-6 h-6 mr-2 text-orange-500" />
                    Billing Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={billingInfo.email}
                        onChange={(e) => setBillingInfo(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="Enter your email"
                        className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={billingInfo.phone}
                        onChange={(e) => setBillingInfo(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="Enter your phone number"
                        className="mt-1 border-orange-200 focus:border-orange-500 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact Information */}
            <Card className="bg-gradient-to-br from-orange-50 to-white shadow-lg border-orange-200 overflow-hidden">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
                <CardTitle className="text-lg font-bold text-white flex items-center">
                  <Bus className="w-5 h-5 mr-2" />
                  Contact Information
                </CardTitle>
              </div>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Company Header */}
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Bus className="w-8 h-8 text-white" />
                    </div>
                    <div className="font-bold text-xl text-gray-800">Vireak Buntham Express</div>
                    <div className="text-sm text-gray-600 mt-1">Premium Bus Service</div>
                  </div>
                  
                  {/* Contact Details */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-orange-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <Mail className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Email Support</div>
                          <div className="text-sm text-gray-600">support@vireakbuntham.com</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                        Copy
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-orange-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <Phone className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Hotline</div>
                          <div className="text-sm text-gray-600">(+855) 81 911 911</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                        Call
                      </Button>
                    </div>
                  </div>

                  {/* Social Media */}
                  <div className="pt-4 border-t border-orange-200">
                    <div className="text-sm font-medium text-gray-700 mb-4 text-center">Follow Us</div>
                    <div className="flex justify-center space-x-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                        <Facebook className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-500 transition-colors shadow-lg hover:shadow-xl">
                        <Twitter className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:from-purple-600 hover:to-pink-600 transition-colors shadow-lg hover:shadow-xl">
                        <Instagram className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl">
                        <Globe className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="pt-4 border-t border-orange-200">
                    <div className="text-sm font-medium text-gray-700 mb-4 text-center">Accepted Payment Methods</div>
                    <div className="flex justify-center items-center space-x-4">
                      <div className="w-12 h-8 bg-gradient-to-br from-gray-700 to-gray-900 rounded flex items-center justify-center text-white text-xs font-bold shadow-md">
                        CARD
                      </div>
                      <div className="w-12 h-8 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold shadow-md">
                        MC
                      </div>
                      <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold shadow-md">
                        VISA
                      </div>
                      <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold shadow-md">
                        AMEX
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Badge */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6 shadow-lg">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-green-800 text-lg">Secure Booking</div>
                  <div className="text-green-700 text-sm">Your payment information is encrypted and secure</div>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="text-xs text-green-600">256-bit SSL Encryption</div>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="text-xs text-green-600">PCI DSS Compliant</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Fare Details */}
          <div className="lg:w-1/3">
            <div className="sticky top-8">
              <Card className="bg-white shadow-lg border-orange-200">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800 flex items-center">
                    <DollarSign className="w-6 h-6 mr-2 text-orange-500" />
                    Fare Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Route Information */}
                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Route:</span>
                        <span className="text-sm font-semibold text-gray-800">{journeyData.from} → {journeyData.to}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Date:</span>
                        <span className="text-sm font-semibold text-gray-800">{journeyData.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Bus:</span>
                        <span className="text-sm font-semibold text-gray-800">{journeyData.busName}</span>
                      </div>
                    </div>

                    {/* Selected Seats */}
                    {selectedSeatDetails.length > 0 && (
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Selected Seats:</div>
                        <div className="space-y-2">
                          {selectedSeatDetails.map((seat) => (
                            <div key={seat.id} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                              <span className="font-medium">{seat.number} ({seat.deck} deck)</span>
                              <span className="text-orange-600 font-medium">${seat.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <Separator />

                    {/* Pricing Breakdown */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Discount (5%):</span>
                        <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className="flex items-center justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-orange-600">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3"
                        disabled={selectedSeats.length === 0 || passengers.some(p => !p.name || !p.gender)}
                        onClick={() => {
                          const bookingData = {
                            bookingId: `VB-${Date.now()}`,
                            from: journeyData.from,
                            to: journeyData.to,
                            date: journeyData.date,
                            returnDate: journeyData.returnDate,
                            departure: journeyData.departure,
                            arrival: journeyData.arrival,
                            busName: journeyData.busName,
                            basePrice: journeyData.basePrice,
                            scheduleId: journeyData.scheduleId,
                            busId: journeyData.busId,
                            routeId: journeyData.routeId,
                            passengers: passengers.map(p => ({
                              ...p,
                              seatNumber: seats.find(s => s.id === p.seatId)?.number || p.seatId
                            })),
                            subtotal,
                            discount,
                            total,
                            status: 'pending' as const,
                            paymentStatus: 'pending' as const,
                            bookingDate: new Date().toISOString(),
                            travelDate: journeyData.date
                          }
                          
                          const encodedData = encodeURIComponent(JSON.stringify(bookingData))
                          window.location.href = `/booking-confirmation?bookingData=${encodedData}`
                        }}
                      >
                        Proceed to Payment
                      </Button>
                      <Link href={{ pathname: "/search", query: { from: searchParams.get('from'), to: searchParams.get('to'), date: searchParams.get('date'), returnDate: searchParams.get('returnDate') } }}>
                        <Button variant="outline" className="w-full border-orange-300 text-orange-600 hover:bg-orange-50">
                          <ChevronLeft className="w-4 h-4 mr-2" />
                          Back to Search
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Bus className="w-6 h-6 text-orange-500" />
                <span className="text-xl font-bold">Vireak Buntham</span>
              </div>
              <p className="text-gray-400">Your trusted travel partner in Cambodia</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-orange-500">Home</Link></li>
                <li><Link href={{ pathname: "/search", query: { from: searchParams.get('from'), to: searchParams.get('to'), date: searchParams.get('date'), returnDate: searchParams.get('returnDate') } }} className="hover:text-orange-500">Search Buses</Link></li>
                <li><Link href="/select-seat" className="hover:text-orange-500">Select Seats</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Bus Tickets</li>
                <li>Hotel Booking</li>
                <li>Tour Packages</li>
                <li>Car Rental</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>support@vireakbuntham.com</li>
                <li>(+855) 81 911 911</li>
                <li>Phnom Penh, Cambodia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Vireak Buntham Express. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}