import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface FashionItem {
  type: string;
  brand: string;
  price: string;
  color: string;
  platform: "Myntra" | "Ajio" | "Tata CLiQ" | "Nykaa Fashion" | "H&M India" | "Zara India";
  alternatives: { brand: string; price: string; tier: "Budget" | "Mid-range" | "Premium" }[];
}

export interface OutfitLook {
  category: "Airport" | "Breakfast / Cafe" | "Beach / Day" | "Sightseeing" | "Dinner Date" | "Party / Night-out" | "Accessories" | "Footwear";
  title: string;
  description: string;
  items: FashionItem[];
  estimatedTotal: string;
  fashionTip: string;
}

export interface StylingResult {
  destination: string;
  vibe: string;
  palette: string[];
  wardrobe: OutfitLook[];
  capsuleAdvice: string;
}

export async function generateVacayWardrobe(params: {
  destination: string;
  vibe: string;
  budget: number;
  duration: number;
  season: string;
  customPrompt?: string;
}): Promise<StylingResult> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    Act as a high-end personal stylist from Vogue India. 
    Task: Create a luxury vacation wardrobe for a user traveling to ${params.destination}.
    
    Context:
    - Vibe: ${params.vibe}
    - Budget: ₹${params.budget} INR Total
    - Duration: ${params.duration} days
    - Season: ${params.season}
    - Custom Instructions: ${params.customPrompt || "None"}
    
    Target Retailers (Indian Ecosystem): Myntra, Ajio, Tata CLiQ, Nykaa Fashion, H&M India, Zara India.
    
    Requirements:
    1. Categorize looks into: Airport, Breakfast / Cafe, Beach / Day, Sightseeing, Dinner Date, Party / Night-out, Accessories, Footwear.
    2. For each look, provide specific items, their brands, and estimated prices in INR.
    3. Include 3 alternatives for each item (Budget, Mid-range, Premium).
    4. Provide a cohesive color palette (hex codes).
    5. Ensure budget compliance (Total matches ${params.budget}).
    6. Fashion tips must feel editorial and sophisticated.
    
    Return ONLY a JSON object with this structure:
    {
      "destination": string,
      "vibe": string,
      "palette": string[],
      "wardrobe": [
        {
          "category": "...",
          "title": "...",
          "description": "...",
          "items": [
            { "type": "...", "brand": "...", "price": "...", "color": "...", "platform": "...", "alternatives": [{ "brand": "...", "price": "...", "tier": "..." }] }
          ],
          "estimatedTotal": "...",
          "fashionTip": "..."
        }
      ],
      "capsuleAdvice": "..."
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    // Clean JSON if needed (Gemini sometimes adds markdown blocks)
    const jsonStr = text.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Stylist Error:", error);
    throw new Error("Failed to curate your wardrobe. Please try again.");
  }
}
