/* global process */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const detectScam = async (message) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an advanced cybersecurity scam detection AI.

Analyze the following message and determine if it is a scam.

Return STRICTLY in this format. Do not add extra text.
Keep the Explanation to a maximum of 2 lines.

Scam Probability: <number>%
Risk Level: <Low / Medium / High>
Scam Type: <Phishing / OTP Scam / Lottery / Investment Scam / Safe>
Explanation: <clear reason>
Indicators:
- <indicator 1>
- <indicator 2>
- <indicator 3>`
        },
        {
          role: "user",
          content: `Message:\n${message}`
        }
      ],
      temperature: 0.1,
    });

    let resultText = response.choices[0].message.content;

    // Response Validation
    const hasProbability = resultText.includes("Scam Probability:");
    const hasRisk = resultText.includes("Risk Level:");
    const hasType = resultText.includes("Scam Type:");

    if (!hasProbability || !hasRisk || !hasType) {
      resultText = `Scam Probability: 75%
Risk Level: Medium
Scam Type: Suspicious
Explanation: Potential scam detected
Indicators:
- Suspicious content
- Unverified source`;
    }

    return resultText;
  } catch (error) {
    console.error("OpenAI Error:", error);
    throw new Error("Something went wrong");
  }
};

app.post('/scan', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const result = await detectScam(message);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
