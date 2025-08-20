import { Server } from 'socket.io';
import { db } from './db';

export const setupSocket = (io: Server) => {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    
    // Handle booking updates
    socket.on('join-booking-room', (bookingId: string) => {
      socket.join(`booking-${bookingId}`);
      console.log(`Client ${socket.id} joined booking room: ${bookingId}`);
    });

    // Handle seat selection updates
    socket.on('seat-selection', (data: { scheduleId: string; date: string; seats: number[] }) => {
      // Broadcast seat selection to all clients in the same schedule room
      socket.to(`schedule-${data.scheduleId}-${data.date}`).emit('seat-updated', {
        scheduleId: data.scheduleId,
        date: data.date,
        seats: data.seats,
        timestamp: new Date().toISOString()
      });
    });

    // Handle booking status updates
    socket.on('booking-status-update', async (data: { bookingId: string; status: string }) => {
      try {
        // Update booking in database
        await db.booking.update({
          where: { id: data.bookingId },
          data: { status: data.status }
        });

        // Broadcast status update to all clients in the booking room
        io.to(`booking-${data.bookingId}`).emit('booking-status-changed', {
          bookingId: data.bookingId,
          status: data.status,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        console.error('Error updating booking status:', error);
        socket.emit('error', { message: 'Failed to update booking status' });
      }
    });

    // Handle real-time schedule updates
    socket.on('join-schedule-room', (data: { scheduleId: string; date: string }) => {
      const roomName = `schedule-${data.scheduleId}-${data.date}`;
      socket.join(roomName);
      console.log(`Client ${socket.id} joined schedule room: ${roomName}`);
    });

    // Handle contact form submissions
    socket.on('contact-form-submitted', async (data: any) => {
      try {
        // Create contact form entry
        const contactForm = await db.contactForm.create({
          data: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            subject: data.subject,
            message: data.message,
            inquiryType: data.inquiryType,
            status: 'new'
          }
        });

        // Notify admin clients (in real app, you'd have proper admin authentication)
        io.emit('new-contact-form', {
          id: contactForm.id,
          name: contactForm.name,
          email: contactForm.email,
          subject: contactForm.subject,
          inquiryType: contactForm.inquiryType,
          timestamp: contactForm.createdAt
        });

        socket.emit('contact-form-confirmed', {
          success: true,
          message: 'Contact form submitted successfully'
        });
      } catch (error) {
        console.error('Error handling contact form:', error);
        socket.emit('error', { message: 'Failed to submit contact form' });
      }
    });

    // Handle booking creation
    socket.on('create-booking', async (data: any) => {
      try {
        const booking = await db.booking.create({
          data: {
            userId: data.userId,
            scheduleId: data.scheduleId,
            travelDate: new Date(data.travelDate),
            seatNumbers: JSON.stringify(data.seatNumbers),
            totalPrice: data.totalPrice,
            passengerInfo: data.passengerInfo,
            status: 'PENDING',
            paymentStatus: 'PENDING'
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            schedule: {
              include: {
                route: {
                  include: {
                    from: true,
                    to: true
                  }
                }
              }
            }
          }
        });

        // Notify client of successful booking
        socket.emit('booking-created', {
          success: true,
          booking: booking
        });

        // Notify admin clients about new booking
        io.emit('new-booking', {
          id: booking.id,
          userName: booking.user.name,
          userEmail: booking.user.email,
          route: `${booking.schedule.route.from.displayName} to ${booking.schedule.route.to.displayName}`,
          travelDate: booking.travelDate,
          totalPrice: booking.totalPrice,
          timestamp: booking.createdAt
        });

      } catch (error) {
        console.error('Error creating booking:', error);
        socket.emit('error', { message: 'Failed to create booking' });
      }
    });

    // Handle payment status updates
    socket.on('payment-status-update', async (data: { bookingId: string; status: string }) => {
      try {
        await db.booking.update({
          where: { id: data.bookingId },
          data: { paymentStatus: data.status }
        });

        io.to(`booking-${data.bookingId}`).emit('payment-status-changed', {
          bookingId: data.bookingId,
          status: data.status,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        console.error('Error updating payment status:', error);
        socket.emit('error', { message: 'Failed to update payment status' });
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });

    // Send welcome message with available features
    socket.emit('connected', {
      message: 'Welcome to Vireak Buntham WebSocket Server!',
      features: [
        'Real-time seat selection',
        'Booking status updates',
        'Payment status notifications',
        'Contact form submissions',
        'Live schedule updates'
      ],
      timestamp: new Date().toISOString()
    });
  });
};