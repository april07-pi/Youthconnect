import { db } from "./db";
import { jobs, courses, users, userProgress } from "@shared/schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database with real South African market data...");

  // Create demo user - realistic profile
  try {
    await db.insert(users).values({
      username: "thabo",
      password: "demo123",
      name: "Thabo Mokoena",
      location: "Soweto, Johannesburg",
      skillLevel: 4,
      skillType: "Phone & Electronics Repair",
      totalEarnings: 875000, // R8,750 in cents (realistic monthly income)
      points: 1250,
      rating: 5,
    }).onConflictDoNothing();
    console.log("✓ Demo user created");
  } catch (e) {
    console.log("Demo user already exists");
  }

  // Clear existing jobs and add real South African gig economy jobs
  await db.delete(jobs);
  
  const realJobs = [
    {
      title: "iPhone 13 Screen Replacement",
      description: "Screen cracked from drop. Need replacement ASAP - phone is for work. Located in Diepkloof Zone 3.",
      location: "Diepkloof, Soweto",
      price: 95000, // R950
      priceDisplay: "R950",
      type: "Tech Repair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Samsung A54 Battery Replacement",
      description: "Battery drains within 2 hours, need replacement. Can drop off at your location.",
      location: "Orlando East, Soweto",
      price: 45000, // R450
      priceDisplay: "R450",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Grade 12 Maths & Physics Tutor",
      description: "Preparing for matric finals. Need help with calculus and mechanics. 3x per week for 2 hours.",
      location: "Protea Glen (can do online)",
      price: 25000, // R250/session
      priceDisplay: "R250/session",
      type: "Education",
      isUrgent: true,
      status: "open"
    },
    {
      title: "School Uniform Alterations - 5 Items",
      description: "Need pants shortened and blazers taken in for 2 kids starting new school. Meadowlands area.",
      location: "Meadowlands, Soweto",
      price: 35000, // R350 for all
      priceDisplay: "R350",
      type: "Fashion & Tailoring",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Traditional Dress Design & Sewing",
      description: "Need a modern Shweshwe dress for wedding. Have fabric. Need design consultation and sewing.",
      location: "Pimville, Soweto",
      price: 120000, // R1,200
      priceDisplay: "R1,200",
      type: "Fashion & Tailoring",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Social Media Manager - Spaza Shop",
      description: "Need someone to create WhatsApp status updates and Facebook posts for local spaza. Weekly basis.",
      location: "Dobsonville, Soweto",
      price: 80000, // R800/month
      priceDisplay: "R800/month",
      type: "Digital Marketing",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Laptop Virus Removal & Cleanup",
      description: "Laptop very slow, possibly has viruses. Need full cleanup and software update.",
      location: "Naledi, Soweto",
      price: 35000, // R350
      priceDisplay: "R350",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Grade 8-10 English & Life Sciences Tutor",
      description: "After-school tutoring Mon-Thu. Group of 4 learners. Dlamini area.",
      location: "Dlamini, Soweto",
      price: 60000, // R600/week
      priceDisplay: "R600/week",
      type: "Education",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Hair Braiding - Box Braids",
      description: "Medium-length box braids needed for this weekend. Have my own hair.",
      location: "Zola, Soweto",
      price: 45000, // R450
      priceDisplay: "R450",
      type: "Beauty & Hair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Event Photography - 21st Birthday",
      description: "Looking for photographer for birthday party. 4 hours, 50+ edited photos needed.",
      location: "Eldorado Park",
      price: 150000, // R1,500
      priceDisplay: "R1,500",
      type: "Creative",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Airtime & Data Reseller Setup",
      description: "Need help setting up mobile airtime reselling business. Training on platforms needed.",
      location: "Remote / WhatsApp",
      price: 20000, // R200
      priceDisplay: "R200",
      type: "Business Services",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Printer Repair - Canon Inkjet",
      description: "Printer not feeding paper properly and print quality is bad. Home visit preferred.",
      location: "Chiawelo, Soweto",
      price: 25000, // R250
      priceDisplay: "R250",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
  ];

  for (const job of realJobs) {
    await db.insert(jobs).values(job);
  }
  console.log(`✓ Seeded ${realJobs.length} real job listings`);

  // Clear and seed realistic courses
  await db.delete(courses);
  
  const realCourses = [
    {
      title: "Smartphone Repair Fundamentals",
      description: "Learn screen replacements, battery swaps, and diagnostics for iPhone & Android devices",
      type: "Tech Repair",
      level: "Beginner",
      modules: 6,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Advanced Phone Motherboard Repair",
      description: "Micro-soldering, chip replacement, and water damage recovery techniques",
      type: "Tech Repair",
      level: "Advanced",
      modules: 8,
      iconUrl: null,
      isLocked: true,
      requiredLevel: 4,
    },
    {
      title: "Tailoring & Alterations Basics",
      description: "Hemming, taking in/letting out garments, and working with different fabrics",
      type: "Fashion & Tailoring",
      level: "Beginner",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "WhatsApp Business Mastery",
      description: "Set up business profile, catalog, automated replies, and grow your customer base",
      type: "Digital Marketing",
      level: "Beginner",
      modules: 4,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Effective Tutoring Techniques",
      description: "Teaching methods, lesson planning, and managing group sessions for school subjects",
      type: "Education",
      level: "Intermediate",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 2,
    },
    {
      title: "Basic Bookkeeping for Micro-Business",
      description: "Track income, expenses, and profits. Learn to use free tools for small business accounting",
      type: "Business",
      level: "Beginner",
      modules: 4,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Hair Braiding & Styling",
      description: "Popular braiding styles, hair care basics, and building a client base",
      type: "Beauty & Hair",
      level: "Beginner",
      modules: 6,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Mobile Photography for Business",
      description: "Take professional photos with your smartphone for products, events, and social media",
      type: "Creative",
      level: "Beginner",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
  ];

  for (const course of realCourses) {
    await db.insert(courses).values(course);
  }
  console.log(`✓ Seeded ${realCourses.length} courses`);

  // Add some progress for demo user
  try {
    await db.insert(userProgress).values({
      userId: "thabo",
      courseId: 1, // Smartphone Repair
      progress: 85,
      currentModule: 5,
    }).onConflictDoNothing();
    console.log("✓ Added user progress");
  } catch (e) {
    console.log("Progress exists");
  }

  console.log("✅ Database seeding complete with real South African data!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});
