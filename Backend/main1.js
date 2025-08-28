import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const apiKey = process.env.GOOGLE_API_KEY;
if (!apiKey) throw new Error("No API key found!");

console.log("Using key:", apiKey.substring(0, 10), "...");

const genAI = new GoogleGenerativeAI({ apiKey });

async function generateTextAndImage() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-image-preview",
      generationConfig: {
        responseModalities: ["TEXT", "IMAGE"]
      }
    });

    const prompt = "Create an image of a futuristic city at sunset and describe it.";

    const result = await model.generateContent({
      contents: [{ parts: [{ text: prompt }] }]
    });
    const response = await result.response;

    console.log("\n--- Text Output ---");
    console.log(response.text());

    // Here you'd handle the image data
    console.log("\n--- Image Data (base64 or URI) ---");
    console.log(response.images?.[0] || "(No image returned)");

  } catch (err) {
    console.error("Error:", err);
  }
}

generateTextAndImage();
