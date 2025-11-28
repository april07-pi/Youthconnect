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
  location: string = "South Africa"
): Promise<BusinessKitGeneration> {
  const prompt = `You are an AI business consultant helping South African youth entrepreneurs launch micro-enterprises.

Generate a complete business starter kit for:
Business Name: ${businessName}
Business Type: ${businessType}
Location: ${location}

Provide a JSON response with:
1. logo: { initials: "2-letter initials", colors: ["primary color hex", "secondary color hex"] }
2. pricingModel: { items: [{ service: "service name", price: "R amount" }] } - Include 3-5 services with competitive South African pricing
3. marketingCopy: { posts: [{ platform: "WhatsApp/Facebook", text: "engaging post in casual South African English with emojis" }] } - Create 2 posts

Make it authentic, energetic, and culturally relevant to South African youth.`;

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
  const prompt = `You are an AI career advisor for South African youth.

User Profile:
- Skill Type: ${userSkillType}
- Skill Level: ${userLevel}
- Local Job Market: ${JSON.stringify(localJobs)}

Provide a short, actionable recommendation (2-3 sentences) in casual, encouraging language about what opportunity they should pursue next. Be specific and practical.`;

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
  const avgPrice = jobs.reduce((sum, j) => sum + j.price, 0) / jobs.length;

  const prompt = `You are an AI market analyst for South African micro-entrepreneurs.

Current Market Data:
- Job Distribution: ${JSON.stringify(jobTypes)}
- Urgent Jobs: ${urgentCount} of ${jobs.length}
- Average Price: R${(avgPrice / 100).toFixed(0)}

Provide a JSON market analysis with:
1. hotSkills: Array of 3 skills with demand score (0-100), trend (up/down/stable), and brief insight
2. opportunities: Array of 3 business opportunities with potential monthly earnings and difficulty level
3. predictions: Array of 2 market predictions for next week and next month
4. summary: One paragraph market summary for entrepreneurs

Be specific to South African township economy. Use Rand (R) for currency.`;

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
