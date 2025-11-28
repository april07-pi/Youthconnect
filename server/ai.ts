import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export interface BusinessKitGeneration {
  logo: { seed: string; initials: string; colors: string[] };
  pricingModel: { items: Array<{ service: string; price: string }> };
  marketingCopy: { posts: Array<{ platform: string; text: string }> };
}

export async function generateBusinessKit(
  businessName: string,
  businessType: string,
  location: string = "Gauteng, South Africa"
): Promise<BusinessKitGeneration> {
  const prompt = `You are an AI business consultant helping South African township youth launch micro-enterprises.

Generate a complete business starter kit for:
Business Name: ${businessName}
Business Type: ${businessType}
Location: ${location}

IMPORTANT - Use REAL South African pricing based on 2024 market rates:
- Phone screen repair: R400-R1,200 depending on model
- Tutoring: R150-R300 per hour
- Hair braiding: R350-R800 depending on style
- Tailoring alterations: R50-R200 per item
- Photography: R800-R2,000 per event

Provide a JSON response with:
1. logo: { initials: "2-letter initials from business name", colors: ["primary color hex", "secondary color hex"] }
2. pricingModel: { items: [{ service: "specific service name", price: "R amount based on real SA rates" }] } - Include 4-5 services with REAL competitive South African township pricing
3. marketingCopy: { posts: [{ platform: "WhatsApp Status" or "Facebook", text: "engaging post using South African township slang like 'sharp', 'eish', 'lekker', etc. with relevant emojis" }] } - Create 2 authentic posts that would work in Soweto/township markets

Make it authentic to South African township youth culture. Use realistic pricing that would work in areas like Soweto, Alexandra, or Tembisa.`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful business mentor for South African youth entrepreneurs. Always respond with valid JSON only.",
        },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    const generated = JSON.parse(content);
    
    // Add a random seed for logo generation
    generated.logo.seed = Math.random().toString(36).substring(7);
    
    return generated as BusinessKitGeneration;
  } catch (error) {
    console.error("Error generating business kit:", error);
    // Fallback response
    return {
      logo: {
        seed: Math.random().toString(36).substring(7),
        initials: businessName.substring(0, 2).toUpperCase(),
        colors: ["#FFD700", "#34D399"],
      },
      pricingModel: {
        items: [
          { service: "Basic Service", price: "R150" },
          { service: "Standard Service", price: "R300" },
          { service: "Premium Service", price: "R500" },
        ],
      },
      marketingCopy: {
        posts: [
          {
            platform: "WhatsApp",
            text: `🚀 ${businessName} is here! Quality ${businessType.toLowerCase()} services at affordable prices. DM me for bookings! 💼✨`,
          },
          {
            platform: "Facebook",
            text: `Exciting news! ${businessName} is now open for business! 🎉 Professional ${businessType.toLowerCase()} services in ${location}. Contact me today! 📱`,
          },
        ],
      },
    };
  }
}

export async function generateAIRecommendation(
  userSkillType: string,
  userLevel: number,
  localJobs: Array<{ type: string; count: number }>
): Promise<string> {
  const prompt = `You are an AI career advisor for South African township youth entrepreneurs.

User Profile:
- Current Skill: ${userSkillType}
- Experience Level: ${userLevel}/5
- Local Job Demand: ${JSON.stringify(localJobs)}

Provide a short, actionable recommendation (2-3 sentences) using casual South African English. Be specific about:
- Exact earning potential in Rand
- Specific neighborhoods or areas with demand
- Practical next steps they can take TODAY

Example tone: "Eish, phone repairs are booming in Soweto right now! With matric exams coming, parents are fixing phones for their kids. You could make R2,000-3,000 this week alone if you post on your WhatsApp status."`;



  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an encouraging mentor for South African youth. Keep responses brief, practical, and motivating.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 150,
    });

    return response.choices[0].message.content || "Keep building your skills! New opportunities are coming your way.";
  } catch (error) {
    console.error("Error generating AI recommendation:", error);
    return "Keep building your skills! Check out the high-demand opportunities in your area.";
  }
}

export interface MarketAnalysis {
  hotSkills: Array<{ skill: string; demand: number; trend: "up" | "down" | "stable"; insight: string }>;
  opportunities: Array<{ title: string; potentialEarnings: string; difficulty: string }>;
  predictions: Array<{ timeframe: string; prediction: string }>;
  summary: string;
}

export async function generateMarketAnalysis(jobs: any[]): Promise<MarketAnalysis> {
  const jobTypes = jobs.reduce((acc: Record<string, number>, job) => {
    acc[job.type] = (acc[job.type] || 0) + 1;
    return acc;
  }, {});

  const urgentCount = jobs.filter(j => j.isUrgent).length;
  const avgPrice = jobs.length > 0 ? jobs.reduce((sum, j) => sum + j.price, 0) / jobs.length : 50000;

  const currentMonth = new Date().toLocaleString('en-ZA', { month: 'long' });
  
  const prompt = `You are an AI market analyst specializing in South African township micro-economies (Soweto, Alexandra, Tembisa, Khayelitsha).

Current Real Market Data from YouthFlow platform:
- Job Types Posted: ${JSON.stringify(jobTypes)}
- Urgent Jobs: ${urgentCount} of ${jobs.length} total
- Average Job Value: R${(avgPrice / 100).toFixed(0)}
- Current Month: ${currentMonth}

Provide a JSON market analysis with REAL South African context:
1. hotSkills: Array of 3 in-demand skills with:
   - demand score (0-100)
   - trend (up/down/stable)
   - insight specific to township economy (mention specific events like matric exams, back-to-school, festive season, etc.)

2. opportunities: Array of 3 realistic business opportunities with:
   - title (specific service)
   - potentialEarnings (realistic monthly range in Rand for a hustler working 4-5 days/week)
   - difficulty (Easy/Medium/Hard)

3. predictions: Array of 2 predictions based on:
   - South African calendar (school terms, holidays, festive season, January squeeze)
   - Real economic patterns in townships

4. summary: One paragraph with specific, actionable insights for someone in Soweto or similar township

Use REAL South African context - mention actual events, seasons, and economic realities.`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a market analyst specializing in South African micro-enterprises. Always respond with valid JSON only.",
        },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No response");
    
    return JSON.parse(content) as MarketAnalysis;
  } catch (error) {
    console.error("Error generating market analysis:", error);
    return {
      hotSkills: [
        { skill: "Phone Repair", demand: 85, trend: "up", insight: "High demand in townships" },
        { skill: "Math Tutoring", demand: 78, trend: "up", insight: "Exam season approaching" },
        { skill: "Fashion Alterations", demand: 65, trend: "stable", insight: "Consistent school uniform demand" },
      ],
      opportunities: [
        { title: "Mobile Tech Repair", potentialEarnings: "R3,000-5,000/month", difficulty: "Medium" },
        { title: "WhatsApp Tutoring", potentialEarnings: "R2,000-4,000/month", difficulty: "Easy" },
        { title: "Uniform Alterations", potentialEarnings: "R1,500-3,000/month", difficulty: "Easy" },
      ],
      predictions: [
        { timeframe: "Next Week", prediction: "Expect 20% increase in tech repair requests" },
        { timeframe: "Next Month", prediction: "Exam tutoring demand will peak" },
      ],
      summary: "The local gig economy is thriving with strong demand for tech repair and educational services. Focus on building skills in these areas for maximum earning potential.",
    };
  }
}
