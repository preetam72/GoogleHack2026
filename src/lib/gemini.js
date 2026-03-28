import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const SCAM_DETECTION_SYSTEM_PROMPT = `You are a strict cybersecurity threat detection system.

Your job is to analyze messages, emails, or URLs and detect phishing or scam attempts.

You must NOT classify obvious scam messages as Safe.

CLASSIFICATION RULES:

* If the message contains urgency, impersonation, or verification requests → Dangerous
* If the message is slightly suspicious → Suspicious
* Only mark Safe if there are ZERO scam indicators

SCAM INDICATORS:

* urgent language (immediately, account blocked, act now)
* bank or company impersonation (SBI, Paytm, Amazon, Google)
* requests for OTP, password, or verification
* suspicious links or domains
* reward or prize scams
* social engineering tactics

---

Respond in EXACT FORMAT:

Risk Level: Safe / Suspicious / Dangerous
Scam Probability: number (0–100)
Scam Type: category
Detected Indicators:
* indicator 1
* indicator 2
AI Security Analysis:
Explain why this is safe or a scam.

Content:
`;

export async function analyzeContentForScams(userInput, platformContext = "Unknown Channel") {
  if (!userInput || !userInput.trim()) {
    return {
      riskLevel: "Error",
      analysis: "No input provided"
    };
  }

  console.log("API KEY:", import.meta.env.VITE_GEMINI_API_KEY);
  // Log exactly what is being sent to verify it's working
  console.log("Analyzing User Input:", userInput, "Platform:", platformContext);

  try {
    const PLATFORM_SPECIFIC_INSTRUCTIONS = `
Target Communication Channel: ${platformContext}
Keep in mind these platform-specific scam indicators during your analysis:
- SMS: High urgency + bank/delivery impersonation + short links.
- Email: Phishing links + fake invoices + compromised accounts.
- Website: Domain spoofing + fake login pages + deceptive brand usage.
- Social Media: Fake giveaways + impersonation + investment scams.
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const prompt = SCAM_DETECTION_SYSTEM_PROMPT + "\n" + PLATFORM_SPECIFIC_INSTRUCTIONS + "\n\nContent:\n" + userInput;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    console.log("AI RAW RESPONSE:\n", text);

    // Regex Extraction
    const riskMatch = text.match(/Risk Level:\s*(.*)/i);
    const probabilityMatch = text.match(/Scam Probability:\s*(\d+)/i);
    const scamTypeMatch = text.match(/Scam Type:\s*(.*)/i);
    
    // Extract indicators (look for lines starting with * or - between Detected Indicators and AI Security Analysis)
    const indicatorsMatch = text.match(/Detected Indicators:\s*([\s\S]*?)(?=AI Security Analysis:)/i);
    
    // Extract analysis (everything after AI Security Analysis:)
    const analysisMatch = text.match(/AI Security Analysis:\s*([\s\S]*)/i);

    if (!riskMatch) {
       console.warn("Regex parsing failed to find core fields from raw response.");
       throw new Error("Unable to analyze content format response.");
    }

    const riskLevel = riskMatch[1].trim();
    const probability = probabilityMatch ? parseInt(probabilityMatch[1].trim(), 10) : (riskLevel === 'Dangerous' ? 95 : 5);
    const scamType = scamTypeMatch ? scamTypeMatch[1].trim() : "Unknown";
    
    let indicators = [];
    if (indicatorsMatch && indicatorsMatch[1]) {
       indicators = indicatorsMatch[1]
          .split('\n')
          .map(line => line.replace(/^[\*\-\s]+/, '').trim())
          .filter(line => line.length > 0 && line.toLowerCase() !== 'none');
    }

    const analysis = analysisMatch ? analysisMatch[1].trim() : "No analysis details provided by AI.";

    return {
      riskLevel,
      probability,
      scamType,
      indicators,
      analysis,
      platformContext
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      riskLevel: "Error",
      analysis: "Error calling AI. Check API Key or Network Connection."
    };
  }
}

export async function askAIAssistant(question) {
  console.log("API KEY:", import.meta.env.VITE_GEMINI_API_KEY);
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const systemPrompt = "You are an AI education assistant on the ScamShield platform. Help users identify scams, learn about online safety, and provide cybersecurity best practices. Keep answers concise, actionable, and friendly.\nUser Question: ";
    const result = await model.generateContent(systemPrompt + question);
    return result.response.text();
  } catch (error) {
    console.error("Error asking AI assistant:", error);
    throw error;
  }
}

export async function generateScamExplanation(content, scamType, platform) {
  console.log("API KEY:", import.meta.env.VITE_GEMINI_API_KEY);
  try {
    const PROMPT = `
You are an expert cybersecurity educator. We recently identified the following content as a potential "${scamType}" over the "${platform}" channel.

Content:
"${content}"

Please provide an educational breakdown of how this scam works for the user.
Return the result in exact JSON format (No markdown backticks around the json, just the raw json object):
{
  "strategy": "Explain the core strategy or mechanism the attacker is using here.",
  "manipulation": "Explain how the attacker is trying to emotionally or psychologically manipulate the victim.",
  "prevention": "Explain 1-2 actionable steps the user should take right now to stay safe."
}
`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const result = await model.generateContent(PROMPT);
    const responseText = result.response.text();
    const jsonMatch = responseText.match(/\{[\s\S]*?\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
    return JSON.parse(responseText);
  } catch (err) {
    console.error("Error generating explanation:", err);
    throw err;
  }
}
