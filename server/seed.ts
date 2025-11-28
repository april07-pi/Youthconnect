import { db } from "./db";
import { jobs, courses, users } from "@shared/schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Create demo user
  try {
    await db.insert(users).values({
      username: "thabo",
      password: "demo123",
      name: "Thabo M.",
      location: "Soweto",
      skillLevel: 4,
      skillType: "Tech Repair",
      totalEarnings: 125000, // R1,250 in cents
      points: 450,
      rating: 5,
    }).onConflictDoNothing();
    console.log("✓ Demo user created");
  } catch (e) {
    console.log("Demo user already exists or error:", e);
  }

  // Seed jobs
  const jobsData = [
    {
      title: "School Uniform Alterations",
      description: "Need alterations for school uniforms - hemming pants and adjusting blazers",
      location: "Soweto (2km)",
      price: 8000, // R80 in cents
      priceDisplay: "R80/item",
      type: "Fashion",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Android Screen Replacement",
      description: "Samsung Galaxy screen cracked, needs replacement",
      location: "Orlando West (0.5km)",
      price: 35000,
      priceDisplay: "R350",
      type: "Tech",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Math Tutoring (Grade 10)",
      description: "Need help with algebra and geometry preparation for exams",
      location: "Remote / WhatsApp",
      price: 15000,
      priceDisplay: "R150/hr",
      type: "Education",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Flyer Distribution",
      description: "Distribute 500 flyers for local bakery in neighborhood",
      location: "Dobsonville",
      price: 20000,
      priceDisplay: "R200/day",
      type: "Gig",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Logo Design for Bakery",
      description: "Small local bakery needs simple logo design",
      location: "Remote",
      price: 45000,
      priceDisplay: "R450",
      type: "Creative",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Phone Battery Replacement",
      description: "iPhone battery needs replacement, quick turnaround needed",
      location: "Soweto (1.5km)",
      price: 25000,
      priceDisplay: "R250",
      type: "Tech",
      isUrgent: true,
      status: "open"
    },
  ];

  for (const job of jobsData) {
    await db.insert(jobs).values(job).onConflictDoNothing();
  }
  console.log(`✓ Seeded ${jobsData.length} jobs`);

  // Seed courses
  const coursesData = [
    {
      title: "Screen Replacement 101",
      description: "Learn to replace phone screens safely and professionally",
      type: "Tech Repair",
      level: "Intermediate",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Sustainable Fashion",
      description: "Turn old clothes into profit",
      type: "Fashion",
      level: "Beginner",
      modules: 6,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Digital Tutoring",
      description: "Teach math & science online",
      type: "Education",
      level: "Advanced",
      modules: 8,
      iconUrl: null,
      isLocked: true,
      requiredLevel: 5,
    },
    {
      title: "WhatsApp Business Mastery",
      description: "Master WhatsApp for business communication and sales",
      type: "Business",
      level: "Beginner",
      modules: 4,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Customer Service Excellence",
      description: "Deliver exceptional customer experiences",
      type: "Business",
      level: "Beginner",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
  ];

  for (const course of coursesData) {
    await db.insert(courses).values(course).onConflictDoNothing();
  }
  console.log(`✓ Seeded ${coursesData.length} courses`);

  console.log("✅ Database seeding complete!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});
