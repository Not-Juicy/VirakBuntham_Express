import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    let whereClause: any = {};
    
    if (userId) {
      whereClause.userId = userId;
    }

    const bookings = await db.booking.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        },
        schedule: {
          include: {
            route: {
              include: {
                from: true,
                to: true
              }
            },
            bus: {
              include: {
                type: true
              }
            }
          }
        }
      },
      orderBy: { bookingDate: 'desc' }
    });

    return NextResponse.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userId,
      scheduleId,
      travelDate,
      seatNumbers,
      totalPrice,
      passengerInfo
    } = body;

    // Validate required fields
    if (!userId || !scheduleId || !travelDate || !seatNumbers || !totalPrice || !passengerInfo) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if schedule exists and is active
    const schedule = await db.schedule.findUnique({
      where: { id: scheduleId, isActive: true },
      include: {
        bus: {
          include: {
            type: true
          }
        }
      }
    });

    if (!schedule) {
      return NextResponse.json(
        { success: false, error: 'Schedule not found or inactive' },
        { status: 404 }
      );
    }

    // Check seat availability (simplified check)
    const bookedSeats = await db.booking.count({
      where: {
        scheduleId,
        travelDate: new Date(travelDate),
        status: { not: 'CANCELLED' }
      }
    });

    const requestedSeats = Array.isArray(seatNumbers) ? seatNumbers.length : JSON.parse(seatNumbers).length;
    const availableSeats = schedule.bus.type.capacity - bookedSeats;

    if (requestedSeats > availableSeats) {
      return NextResponse.json(
        { success: false, error: 'Not enough seats available' },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await db.booking.create({
      data: {
        userId,
        scheduleId,
        travelDate: new Date(travelDate),
        seatNumbers: Array.isArray(seatNumbers) ? JSON.stringify(seatNumbers) : seatNumbers,
        totalPrice,
        passengerInfo,
        status: 'PENDING',
        paymentStatus: 'PENDING'
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true
          }
        },
        schedule: {
          include: {
            route: {
              include: {
                from: true,
                to: true
              }
            },
            bus: {
              include: {
                type: true
              }
            }
          }
        }
      }
    });

    return NextResponse.json({
      success: true,
      data: booking,
      message: 'Booking created successfully'
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}