'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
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
  Calendar,
  Receipt,
  Download,
  Share2
} from 'lucide-react'

interface Passenger {
  id: string
  name: string
  nationality: string
  gender: string
  seatId: string
  seatNumber: string
}

interface BookingDetails {
  bookingId: string
  from: string
  to: string
  date: string
  returnDate: string
  departure: string
  arrival: string
  busName: string
  basePrice: number
  scheduleId: string
  busId: string
  routeId: string
  passengers: Passenger[]
  subtotal: number
  discount: number
  total: number
  status: 'pending' | 'confirmed' | 'cancelled'
  paymentStatus: 'pending' | 'completed' | 'failed'
  bookingDate: string
  travelDate: string
}

export default function BookingConfirmationPage() {
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null)
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const bookingData = searchParams.get('bookingData')
    if (bookingData) {
      try {
        const parsedData = JSON.parse(decodeURIComponent(bookingData))
        setBookingDetails(parsedData)
      } catch (err) {
        console.error('Error parsing booking data:', err)
        setError('Invalid booking data')
      }
    } else {
      setError('No booking data provided')
    }
    setLoading(false)
  }, [searchParams])

  const handlePayment = async () => {
    if (!bookingDetails) return

    setPaymentProcessing(true)
    setError(null)

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000))

      // Create booking in database
      const bookingResponse = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          scheduleId: bookingDetails.scheduleId,
          travelDate: bookingDetails.travelDate,
          seatNumbers: bookingDetails.passengers.map(p => p.seatNumber),
          totalPrice: bookingDetails.total,
          passengerInfo: bookingDetails.passengers,
        }),
      })

      const bookingResult = await bookingResponse.json()

      if (bookingResult.success) {
        setPaymentSuccess(true)
        setBookingDetails(prev => prev ? {
          ...prev,
          status: 'confirmed',
          paymentStatus: 'completed',
          bookingId: bookingResult.data.id
        } : null)
      } else {
        throw new Error(bookingResult.error || 'Payment failed')
      }
    } catch (err) {
      console.error('Payment error:', err)
      setError(err instanceof Error ? err.message : 'Payment failed')
    } finally {
      setPaymentProcessing(false)
    }
  }

  const handleDownloadTicket = () => {
    if (!bookingDetails) return
    
    // Simulate ticket download
    const ticketData = {
      bookingId: bookingDetails.bookingId,
      passenger: bookingDetails.passengers[0]?.name || 'Passenger',
      from: bookingDetails.from,
      to: bookingDetails.to,
      date: bookingDetails.date,
      departure: bookingDetails.departure,
      busName: bookingDetails.busName,
      seats: bookingDetails.passengers.map(p => p.seatNumber).join(', ')
    }

    const ticketContent = `
BOOKING CONFIRMATION
===================
Booking ID: ${ticketData.bookingId}
Passenger: ${ticketData.passenger}
Route: ${ticketData.from} to ${ticketData.to}
Date: ${ticketData.date}
Departure: ${ticketData.departure}
Bus: ${ticketData.busName}
Seats: ${ticketData.seats}

Thank you for choosing Vireak Buntham Express Travel!
    `.trim()

    const blob = new Blob([ticketContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ticket-${ticketData.bookingId}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleShareBooking = async () => {
    if (!bookingDetails) return

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Vireak Buntham Booking Confirmation',
          text: `I've booked a trip from ${bookingDetails.from} to ${bookingDetails.to} on ${bookingDetails.date}`,
          url: window.location.href
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      const shareText = `Vireak Buntham Booking - ${bookingDetails.from} to ${bookingDetails.to} on ${bookingDetails.date}`
      navigator.clipboard.writeText(shareText)
      alert('Booking details copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bus className="w-8 h-8 text-orange-600 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading booking details...</h2>
          <p className="text-gray-600">Please wait while we prepare your booking confirmation</p>
        </div>
      </div>
    )
  }

  if (error || !bookingDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Error</h2>
          <p className="text-gray-600 mb-6">{error || 'Unable to load booking details'}</p>
          <Link href="/search">
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Back to Search
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Bus className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold text-orange-600">Vireak Buntham</span>
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors">Home</Link>
              <Link href="/routes" className="text-gray-700 hover:text-orange-600 transition-colors">Routes</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-orange-600 transition-colors">Schedule</Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-colors">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          {paymentSuccess && (
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-8 mb-8 text-center">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" />
              <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
              <p className="text-green-100 text-lg">Your payment has been processed successfully</p>
            </div>
          )}

          {/* Booking Summary Card */}
          <Card className="bg-white shadow-lg border-orange-200 mb-8">
            <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-t-2xl">
              <CardTitle className="text-2xl font-bold flex items-center">
                <Receipt className="w-6 h-6 mr-2" />
                Booking Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Journey Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Journey Details</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Booking ID:</span>
                      <span className="font-semibold text-orange-600">{bookingDetails.bookingId || 'Pending'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Route:</span>
                      <span className="font-semibold">{bookingDetails.from} → {bookingDetails.to}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-semibold">{bookingDetails.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Departure:</span>
                      <span className="font-semibold">{bookingDetails.departure}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bus:</span>
                      <span className="font-semibold">{bookingDetails.busName}</span>
                    </div>
                  </div>
                </div>

                {/* Passenger Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Passenger Details</h3>
                  <div className="space-y-3">
                    {bookingDetails.passengers.map((passenger, index) => (
                      <div key={passenger.id} className="bg-gray-50 rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-semibold">{passenger.name || `Passenger ${index + 1}`}</div>
                            <div className="text-sm text-gray-600">Seat {passenger.seatNumber}</div>
                          </div>
                          <Badge className="bg-orange-100 text-orange-700">
                            {passenger.seatNumber}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Payment Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">${bookingDetails.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount (5%):</span>
                    <span className="font-semibold text-green-600">-${bookingDetails.discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Paid:</span>
                    <span className="text-orange-600">${bookingDetails.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex gap-4 mt-6">
                <Badge className={`${
                  bookingDetails.status === 'confirmed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {bookingDetails.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                </Badge>
                <Badge className={`${
                  bookingDetails.paymentStatus === 'completed' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {bookingDetails.paymentStatus === 'completed' ? 'Paid' : 'Payment Pending'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {!paymentSuccess ? (
            <Card className="bg-white shadow-lg border-orange-200 mb-8">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Complete Your Booking</h3>
                
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                      <XCircle className="w-5 h-5 text-red-600 mr-2" />
                      <span className="text-red-800">{error}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold text-gray-800">Total Amount:</span>
                      <span className="text-2xl font-bold text-orange-600">${bookingDetails.total.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Shield className="w-4 h-4 mr-1" />
                      Secure payment processing
                    </div>
                  </div>

                  <Button 
                    onClick={handlePayment}
                    disabled={paymentProcessing}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-14 text-lg font-bold rounded-xl"
                  >
                    {paymentProcessing ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing Payment...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <CreditCard className="w-5 h-5 mr-2" />
                        Pay Now
                      </div>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-white shadow-lg border-orange-200 mb-8">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Complete!</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button 
                    onClick={handleDownloadTicket}
                    className="bg-blue-600 hover:bg-blue-700 text-white h-12"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Ticket
                  </Button>
                  
                  <Button 
                    onClick={handleShareBooking}
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50 h-12"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Booking
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Important Information</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Please arrive at the station 30 minutes before departure</li>
                    <li>• Bring a valid ID for verification</li>
                    <li>• Keep your booking confirmation email handy</li>
                    <li>• Contact support if you need to make changes</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-center">
            <Link href="/search">
              <Button variant="outline" className="border-orange-300 text-orange-600 hover:bg-orange-50">
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Search
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}