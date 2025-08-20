import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      subject,
      message,
      inquiryType,
      userId
    } = body;

    // Validate required fields
    if (!name || !email || !subject || !message || !inquiryType) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create contact form entry
    const contactForm = await db.contactForm.create({
      data: {
        name,
        email,
        phone: phone || null,
        subject,
        message,
        inquiryType,
        userId: userId || null,
        status: 'new'
      }
    });

    return NextResponse.json({
      success: true,
      data: contactForm,
      message: 'Message sent successfully'
    });
  } catch (error) {
    console.error('Error creating contact form:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    );
  }
}