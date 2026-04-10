import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = "AIzaSyAqGt7TFEmSQBxwlb6HUaYfgNhhwbUF7h8";
const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName) {
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("test");
    console.log("SUCCESS for", modelName);
  } catch (error) {
    console.error("FAIL for", modelName, "Error:", error.message);
  }
}

async function run() {
  await testModel("gemini-1.5-flash");
  await testModel("gemini-1.5-pro");
  await testModel("gemini-pro");
}

run();
