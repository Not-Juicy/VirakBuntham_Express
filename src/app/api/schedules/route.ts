import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const date = searchParams.get('date');

    let whereClause: any = { isActive: true };
    
    if (from && to) {
      whereClause = {
        ...whereClause,
        route: {
          fromId: from,
          toId: to,
          isActive: true
        }
      };
    }

    const schedules = await db.schedule.findMany({
      where: whereClause,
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

    // Process schedules to check availability and format data
    const processedSchedules = schedules.map(schedule => {
      const amenities = schedule.bus.type.amenities ? 
        JSON.parse(schedule.bus.type.amenities) : [];
      
      // Get booked seats for this schedule on the given date
      const bookedSeats = 0; // This would be calculated from bookings in real implementation
      
      return {
        id: schedule.id,
        name: schedule.bus.name,
        departure: schedule.departure,
        arrival: schedule.arrival,
        duration: `${Math.floor(schedule.route.duration / 60)}h${schedule.route.duration % 60}m`,
        price: schedule.price,
        availableSeats: schedule.bus.type.capacity - bookedSeats,
        totalSeats: schedule.bus.type.capacity,
        rating: 4.5 + Math.random() * 0.4, // Mock rating
        reviews: Math.floor(Math.random() * 1000) + 100, // Mock reviews
        amenities: amenities,
        type: schedule.bus.type.name,
        route: {
          from: schedule.route.from.displayName,
          to: schedule.route.to.displayName
        }
      };
    });

    return NextResponse.json({
      success: true,
      data: processedSchedules
    });
  } catch (error) {
    console.error('Error fetching schedules:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch schedules' },
      { status: 500 }
    );
  }
}