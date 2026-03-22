const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: 's:/Interview Coach AI/.env.local' });

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  try {
    // There is no direct listModels in the main class for some versions
    // But we can try to get a model and see if it works or throw
    console.log("Checking gemini-1.5-flash...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("test");
    console.log("Success with gemini-1.5-flash");
  } catch (e) {
    console.error("Error with gemini-1.5-flash:", e.message);
  }
}

listModels();
