import { db } from "./db";
import { jobs, courses, users, userProgress } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database with ALL South African provinces...");

  // Create demo user
  try {
    await db.insert(users).values({
      username: "thabo",
      password: "demo123",
      name: "Thabo Mokoena",
      location: "Soweto, Gauteng",
      skillLevel: 4,
      skillType: "Phone & Electronics Repair",
      totalEarnings: 875000,
      points: 1250,
      rating: 5,
    }).onConflictDoNothing();
    console.log("✓ Demo user created");
  } catch (e) {
    console.log("Demo user already exists");
  }

  // Clear existing jobs
  await db.delete(jobs);
  
  const allProvinceJobs = [
    // GAUTENG
    {
      title: "iPhone 13 Screen Replacement",
      description: "Screen cracked from drop. Need replacement ASAP - phone is for work.",
      location: "Soweto, Gauteng",
      price: 95000,
      priceDisplay: "R950",
      type: "Tech Repair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Grade 12 Maths & Physics Tutor",
      description: "Preparing for matric finals. Need help with calculus and mechanics.",
      location: "Alexandra, Gauteng",
      price: 25000,
      priceDisplay: "R250/session",
      type: "Education",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Traditional Shweshwe Dress",
      description: "Need a modern Shweshwe dress for wedding. Have fabric.",
      location: "Tembisa, Gauteng",
      price: 120000,
      priceDisplay: "R1,200",
      type: "Fashion & Tailoring",
      isUrgent: false,
      status: "open"
    },
    
    // WESTERN CAPE
    {
      title: "Samsung Galaxy Screen Repair",
      description: "Samsung A54 screen cracked. Student needs phone for university.",
      location: "Khayelitsha, Western Cape",
      price: 75000,
      priceDisplay: "R750",
      type: "Tech Repair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Afrikaans & English Tutoring",
      description: "Grade 10 learner needs help with languages. Twice a week.",
      location: "Mitchell's Plain, Western Cape",
      price: 20000,
      priceDisplay: "R200/session",
      type: "Education",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Hair Braiding - Knotless Braids",
      description: "Need knotless braids for graduation ceremony. Medium length.",
      location: "Gugulethu, Western Cape",
      price: 65000,
      priceDisplay: "R650",
      type: "Beauty & Hair",
      isUrgent: true,
      status: "open"
    },
    
    // KWAZULU-NATAL
    {
      title: "iPhone Battery Replacement",
      description: "iPhone 11 battery drains in 2 hours. Need replacement.",
      location: "Umlazi, KwaZulu-Natal",
      price: 55000,
      priceDisplay: "R550",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Zulu Traditional Attire",
      description: "Need traditional Zulu outfit for umemulo ceremony.",
      location: "KwaMashu, KwaZulu-Natal",
      price: 180000,
      priceDisplay: "R1,800",
      type: "Fashion & Tailoring",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Accounting Tutoring Grade 11",
      description: "Struggling with financial statements. Need urgent help.",
      location: "Phoenix, KwaZulu-Natal",
      price: 22000,
      priceDisplay: "R220/session",
      type: "Education",
      isUrgent: true,
      status: "open"
    },
    
    // EASTERN CAPE
    {
      title: "Laptop Repair - Won't Start",
      description: "HP laptop not turning on. Might be motherboard issue.",
      location: "Mdantsane, Eastern Cape",
      price: 45000,
      priceDisplay: "R450",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "School Uniform Alterations",
      description: "5 school uniforms need hemming and adjustments.",
      location: "New Brighton, Eastern Cape",
      price: 30000,
      priceDisplay: "R300",
      type: "Fashion & Tailoring",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Xhosa Language Tutoring",
      description: "Need help with Xhosa for university application.",
      location: "Motherwell, Eastern Cape",
      price: 18000,
      priceDisplay: "R180/session",
      type: "Education",
      isUrgent: false,
      status: "open"
    },
    
    // FREE STATE
    {
      title: "Phone Screen Protector Installation",
      description: "Need tempered glass installed on 3 phones for family.",
      location: "Mangaung, Free State",
      price: 15000,
      priceDisplay: "R150",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Photography - 21st Birthday",
      description: "Birthday party photography. 4 hours, 80+ photos.",
      location: "Bloemfontein, Free State",
      price: 180000,
      priceDisplay: "R1,800",
      type: "Creative",
      isUrgent: false,
      status: "open"
    },
    
    // MPUMALANGA
    {
      title: "Tablet Repair - Cracked Screen",
      description: "Samsung tablet screen cracked. Kids use for school.",
      location: "Emalahleni, Mpumalanga",
      price: 65000,
      priceDisplay: "R650",
      type: "Tech Repair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Mathematics Tutoring Grade 9",
      description: "Learner failing maths. Need intensive help.",
      location: "Mbombela, Mpumalanga",
      price: 20000,
      priceDisplay: "R200/session",
      type: "Education",
      isUrgent: true,
      status: "open"
    },
    
    // LIMPOPO
    {
      title: "Phone Unlocking Service",
      description: "Samsung phone locked to network. Need unlocking.",
      location: "Polokwane, Limpopo",
      price: 25000,
      priceDisplay: "R250",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Sepedi Traditional Outfit",
      description: "Traditional wear for cultural event. Female attire.",
      location: "Seshego, Limpopo",
      price: 140000,
      priceDisplay: "R1,400",
      type: "Fashion & Tailoring",
      isUrgent: false,
      status: "open"
    },
    
    // NORTH WEST
    {
      title: "Laptop Virus Removal",
      description: "Laptop very slow and showing pop-ups. Need cleanup.",
      location: "Rustenburg, North West",
      price: 35000,
      priceDisplay: "R350",
      type: "Tech Repair",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Social Media Manager - Small Business",
      description: "Need someone to manage Facebook and WhatsApp for hair salon.",
      location: "Mahikeng, North West",
      price: 100000,
      priceDisplay: "R1,000/month",
      type: "Digital Marketing",
      isUrgent: false,
      status: "open"
    },
    
    // NORTHERN CAPE
    {
      title: "Computer Repair - Desktop",
      description: "Desktop computer not booting. Business computer.",
      location: "Kimberley, Northern Cape",
      price: 40000,
      priceDisplay: "R400",
      type: "Tech Repair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Online Tutoring - Any Subject",
      description: "Remote area, need online tutor for Grade 8 learner.",
      location: "Upington, Northern Cape",
      price: 18000,
      priceDisplay: "R180/session",
      type: "Education",
      isUrgent: false,
      status: "open"
    },
    
    // MORE DIVERSE JOBS
    {
      title: "Event DJ Services",
      description: "Need DJ for engagement party. 5 hours with equipment.",
      location: "Mamelodi, Gauteng",
      price: 250000,
      priceDisplay: "R2,500",
      type: "Entertainment",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Catering - Birthday Party",
      description: "Food for 50 people. Traditional and modern dishes.",
      location: "Chatsworth, KwaZulu-Natal",
      price: 350000,
      priceDisplay: "R3,500",
      type: "Food & Catering",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Graphic Design - Business Logo",
      description: "New spaza shop needs logo and signage design.",
      location: "Soshanguve, Gauteng",
      price: 80000,
      priceDisplay: "R800",
      type: "Creative",
      isUrgent: false,
      status: "open"
    },
    {
      title: "Nail Technician - Acrylic Set",
      description: "Full acrylic set with designs for wedding.",
      location: "Langa, Western Cape",
      price: 45000,
      priceDisplay: "R450",
      type: "Beauty & Hair",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Plumbing - Leaking Tap",
      description: "Kitchen tap leaking badly. Need quick fix.",
      location: "Atteridgeville, Gauteng",
      price: 30000,
      priceDisplay: "R300",
      type: "Home Services",
      isUrgent: true,
      status: "open"
    },
    {
      title: "Driving Lessons",
      description: "Need driving lessons for learners license. 10 sessions.",
      location: "Vosloorus, Gauteng",
      price: 150000,
      priceDisplay: "R1,500",
      type: "Education",
      isUrgent: false,
      status: "open"
    },
  ];

  for (const job of allProvinceJobs) {
    await db.insert(jobs).values(job);
  }
  console.log(`✓ Seeded ${allProvinceJobs.length} jobs across all 9 provinces`);

  // Clear and seed courses
  await db.delete(courses);
  
  const realCourses = [
    {
      title: "Smartphone Repair Fundamentals",
      description: "Learn screen replacements, battery swaps, and diagnostics for iPhone & Android",
      type: "Tech Repair",
      level: "Beginner",
      modules: 6,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Advanced Phone Motherboard Repair",
      description: "Micro-soldering, chip replacement, and water damage recovery",
      type: "Tech Repair",
      level: "Advanced",
      modules: 8,
      iconUrl: null,
      isLocked: true,
      requiredLevel: 4,
    },
    {
      title: "Tailoring & Alterations Basics",
      description: "Hemming, taking in/letting out garments, working with different fabrics",
      type: "Fashion & Tailoring",
      level: "Beginner",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "WhatsApp Business Mastery",
      description: "Set up business profile, catalog, automated replies, grow customers",
      type: "Digital Marketing",
      level: "Beginner",
      modules: 4,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Effective Tutoring Techniques",
      description: "Teaching methods, lesson planning, managing group sessions",
      type: "Education",
      level: "Intermediate",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 2,
    },
    {
      title: "Hair Braiding & Styling",
      description: "Popular braiding styles, hair care basics, building client base",
      type: "Beauty & Hair",
      level: "Beginner",
      modules: 6,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Mobile Photography for Business",
      description: "Take professional photos with smartphone for products and events",
      type: "Creative",
      level: "Beginner",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Basic Bookkeeping",
      description: "Track income, expenses, profits using free tools",
      type: "Business",
      level: "Beginner",
      modules: 4,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Nail Art & Manicure",
      description: "Acrylic application, gel nails, nail art designs",
      type: "Beauty & Hair",
      level: "Beginner",
      modules: 6,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 1,
    },
    {
      title: "Event Planning Basics",
      description: "Plan parties, weddings, and corporate events",
      type: "Entertainment",
      level: "Intermediate",
      modules: 5,
      iconUrl: null,
      isLocked: false,
      requiredLevel: 2,
    },
  ];

  for (const course of realCourses) {
    await db.insert(courses).values(course);
  }
  console.log(`✓ Seeded ${realCourses.length} courses`);

  // Add progress
  try {
    await db.insert(userProgress).values({
      userId: "thabo",
      courseId: 1,
      progress: 85,
      currentModule: 5,
    }).onConflictDoNothing();
  } catch (e) {}

  console.log("✅ Database ready with ALL South African provinces!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error:", error);
  process.exit(1);
});
