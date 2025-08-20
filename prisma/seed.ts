import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.booking.deleteMany();
  await prisma.contactForm.deleteMany();
  await prisma.schedule.deleteMany();
  await prisma.bus.deleteMany();
  await prisma.busType.deleteMany();
  await prisma.route.deleteMany();
  await prisma.location.deleteMany();
  await prisma.user.deleteMany();

  // Create Locations
  const locations = await Promise.all([
    prisma.location.create({
      data: {
        name: 'phnom-penh',
        displayName: 'Phnom Penh',
        description: 'Capital city of Cambodia'
      }
    }),
    prisma.location.create({
      data: {
        name: 'siem-reap',
        displayName: 'Siem Reap',
        description: 'Home to Angkor Wat temple complex'
      }
    }),
    prisma.location.create({
      data: {
        name: 'sihanoukville',
        displayName: 'Sihanoukville',
        description: 'Coastal city with beautiful beaches'
      }
    }),
    prisma.location.create({
      data: {
        name: 'battambang',
        displayName: 'Battambang',
        description: 'Rice bowl of Cambodia'
      }
    }),
    prisma.location.create({
      data: {
        name: 'kampot',
        displayName: 'Kampot',
        description: 'Famous for pepper plantations'
      }
    }),
    prisma.location.create({
      data: {
        name: 'kep',
        displayName: 'Kep',
        description: 'Charming seaside town'
      }
    }),
    prisma.location.create({
      data: {
        name: 'poipet',
        displayName: 'Poipet',
        description: 'Border crossing to Thailand'
      }
    }),
    prisma.location.create({
      data: {
        name: 'koh-kong',
        displayName: 'Koh Kong',
        description: 'Coastal province with Cardamom Mountains'
      }
    }),
    prisma.location.create({
      data: {
        name: 'pursat',
        displayName: 'Pursat',
        description: 'Central province of Cambodia'
      }
    }),
    prisma.location.create({
      data: {
        name: 'kampong-cham',
        displayName: 'Kampong Cham',
        description: 'Mekong riverside town'
      }
    }),
    prisma.location.create({
      data: {
        name: 'kampong-thom',
        displayName: 'Kampong Thom',
        description: 'Central province'
      }
    }),
    prisma.location.create({
      data: {
        name: 'prey-veng',
        displayName: 'Prey Veng',
        description: 'Southeastern province'
      }
    }),
    prisma.location.create({
      data: {
        name: 'svay-rieng',
        displayName: 'Svay Rieng',
        description: 'Eastern province'
      }
    }),
    prisma.location.create({
      data: {
        name: 'takeo',
        displayName: 'Takeo',
        description: 'Southern province'
      }
    }),
    prisma.location.create({
      data: {
        name: 'kandal',
        displayName: 'Kandal',
        description: 'Province surrounding Phnom Penh'
      }
    })
  ]);

  console.log('✅ Created locations');

  // Create Bus Types
  const busTypes = await Promise.all([
    prisma.busType.create({
      data: {
        name: 'Standard',
        description: 'Basic comfortable bus with essential amenities',
        capacity: 40,
        amenities: JSON.stringify(['AC', 'TV'])
      }
    }),
    prisma.busType.create({
      data: {
        name: 'Luxury',
        description: 'Premium bus with enhanced comfort and amenities',
        capacity: 29,
        amenities: JSON.stringify(['WiFi', 'AC', 'TV', 'Power Outlet', 'Refreshments'])
      }
    }),
    prisma.busType.create({
      data: {
        name: 'Premium',
        description: 'High-end bus with luxury features',
        capacity: 30,
        amenities: JSON.stringify(['WiFi', 'AC', 'TV', 'Power Outlet', 'Refreshments', 'Reclining Seats'])
      }
    }),
    prisma.busType.create({
      data: {
        name: 'Deluxe',
        description: 'Ultra-luxury bus with premium amenities',
        capacity: 25,
        amenities: JSON.stringify(['WiFi', 'AC', 'TV', 'Power Outlet', 'Refreshments', 'Reclining Seats', 'Blanket'])
      }
    })
  ]);

  console.log('✅ Created bus types');

  // Create Routes
  const routes = await Promise.all([
    prisma.route.create({
      data: {
        fromId: locations[0].id, // Phnom Penh
        toId: locations[1].id,   // Siem Reap
        distance: 314,
        duration: 360 // 6 hours
      }
    }),
    prisma.route.create({
      data: {
        fromId: locations[0].id, // Phnom Penh
        toId: locations[2].id,   // Sihanoukville
        distance: 230,
        duration: 270 // 4.5 hours
      }
    }),
    prisma.route.create({
      data: {
        fromId: locations[1].id, // Siem Reap
        toId: locations[3].id,   // Battambang
        distance: 175,
        duration: 210 // 3.5 hours
      }
    }),
    prisma.route.create({
      data: {
        fromId: locations[0].id, // Phnom Penh
        toId: locations[4].id,   // Kampot
        distance: 148,
        duration: 300 // 5 hours
      }
    }),
    prisma.route.create({
      data: {
        fromId: locations[2].id, // Sihanoukville
        toId: locations[5].id,   // Kep
        distance: 50,
        duration: 90 // 1.5 hours
      }
    }),
    prisma.route.create({
      data: {
        fromId: locations[0].id, // Phnom Penh
        toId: locations[6].id,   // Poipet
        distance: 365,
        duration: 420 // 7 hours
      }
    })
  ]);

  console.log('✅ Created routes');

  // Create Buses
  const buses = await Promise.all([
    prisma.bus.create({
      data: {
        plateNumber: 'PP-1234',
        name: 'Luxury Hotel 29 Bus',
        typeId: busTypes[1].id // Luxury
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'PP-5678',
        name: 'Luxury Hotel Bus',
        typeId: busTypes[2].id // Premium
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'SR-9012',
        name: 'Express Comfort Bus',
        typeId: busTypes[0].id // Standard
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'PP-3456',
        name: 'Night Rider Deluxe',
        typeId: busTypes[3].id // Deluxe
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'PP-7890',
        name: 'Premium Executive Coach',
        typeId: busTypes[2].id // Premium
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'SH-1122',
        name: 'Budget Express',
        typeId: busTypes[0].id // Standard
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'PP-3344',
        name: 'Ultra Luxury VIP',
        typeId: busTypes[3].id // Deluxe
      }
    }),
    prisma.bus.create({
      data: {
        plateNumber: 'PP-5566',
        name: 'Mid-Range Comfort',
        typeId: busTypes[2].id // Premium
      }
    })
  ]);

  console.log('✅ Created buses');

  // Create Schedules
  const schedules = await Promise.all([
    // Phnom Penh to Siem Reap
    prisma.schedule.create({
      data: {
        routeId: routes[0].id,
        busId: buses[0].id,
        departure: '00:45',
        arrival: '06:00',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 14.5
      }
    }),
    prisma.schedule.create({
      data: {
        routeId: routes[0].id,
        busId: buses[1].id,
        departure: '01:00',
        arrival: '07:00',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 14.5
      }
    }),
    prisma.schedule.create({
      data: {
        routeId: routes[0].id,
        busId: buses[2].id,
        departure: '02:30',
        arrival: '08:30',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 12.0
      }
    }),
    // Phnom Penh to Sihanoukville
    prisma.schedule.create({
      data: {
        routeId: routes[1].id,
        busId: buses[0].id,
        departure: '07:00',
        arrival: '11:30',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 14.0
      }
    }),
    prisma.schedule.create({
      data: {
        routeId: routes[1].id,
        busId: buses[5].id,
        departure: '13:00',
        arrival: '17:30',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 10.0
      }
    }),
    // Siem Reap to Battambang
    prisma.schedule.create({
      data: {
        routeId: routes[2].id,
        busId: buses[2].id,
        departure: '09:00',
        arrival: '12:30',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 12.0
      }
    }),
    // Phnom Penh to Kampot
    prisma.schedule.create({
      data: {
        routeId: routes[3].id,
        busId: buses[2].id,
        departure: '08:00',
        arrival: '13:00',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6]),
        price: 10.0
      }
    }),
    // Sihanoukville to Kep
    prisma.schedule.create({
      data: {
        routeId: routes[4].id,
        busId: buses[5].id,
        departure: '10:00',
        arrival: '11:30',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6, 7]),
        price: 6.0
      }
    }),
    // Phnom Penh to Poipet
    prisma.schedule.create({
      data: {
        routeId: routes[5].id,
        busId: buses[3].id,
        departure: '07:30',
        arrival: '14:30',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6]),
        price: 18.0
      }
    }),
    // Additional schedules for variety
    prisma.schedule.create({
      data: {
        routeId: routes[0].id,
        busId: buses[3].id,
        departure: '23:00',
        arrival: '05:00',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5, 6]),
        price: 16.0
      }
    }),
    prisma.schedule.create({
      data: {
        routeId: routes[1].id,
        busId: buses[4].id,
        departure: '06:00',
        arrival: '10:15',
        daysOfWeek: JSON.stringify([1, 2, 3, 4, 5]),
        price: 18.5
      }
    }),
    prisma.schedule.create({
      data: {
        routeId: routes[5].id,
        busId: buses[6].id,
        departure: '10:00',
        arrival: '17:00',
        daysOfWeek: JSON.stringify([1, 3, 5]),
        price: 25.0
      }
    })
  ]);

  console.log('✅ Created schedules');

  // Create a sample user
  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      name: 'John Doe',
      phone: '+855 12 345 678',
      password: 'hashed_password_here' // In real app, use proper hashing
    }
  });

  console.log('✅ Created sample user');

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });