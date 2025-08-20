import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    let whereClause: any = { isActive: true };
    
    if (from && to) {
      whereClause = {
        ...whereClause,
        fromId: from,
        toId: to
      };
    }

    const routes = await db.route.findMany({
      where: whereClause,
      include: {
        from: true,
        to: true,
        schedules: {
          where: { isActive: true },
          include: {
            bus: {
              include: {
                type: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'asc' }
    });

    return NextResponse.json({
      success: true,
      data: routes
    });
  } catch (error) {
    console.error('Error fetching routes:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch routes' },
      { status: 500 }
    );
  }
}