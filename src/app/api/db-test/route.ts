import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // Test database connection and get some stats
    const [
      locationCount,
      routeCount,
      busCount,
      scheduleCount,
      bookingCount,
      contactFormCount
    ] = await Promise.all([
      db.location.count(),
      db.route.count(),
      db.bus.count(),
      db.schedule.count(),
      db.booking.count(),
      db.contactForm.count()
    ]);

    // Get some sample data
    const locations = await db.location.findMany({
      take: 5,
      orderBy: { displayName: 'asc' }
    });

    const schedules = await db.schedule.findMany({
      take: 3,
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
      },
      orderBy: { departure: 'asc' }
    });

    return NextResponse.json({
      success: true,
      message: "Database connection successful",
      stats: {
        locations: locationCount,
        routes: routeCount,
        buses: busCount,
        schedules: scheduleCount,
        bookings: bookingCount,
        contactForms: contactFormCount
      },
      sampleData: {
        locations,
        schedules
      }
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Database connection failed',
        details: error.message 
      },
      { status: 500 }
    );
  }
}