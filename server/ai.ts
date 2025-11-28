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
