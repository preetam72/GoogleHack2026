import { analyzeContentForScams } from "./src/lib/gemini.js";

async function test() {
  console.log("Testing with gemini-2.5-pro...");
  const msg = "URGENT: Your PayPal account has been locked. Click here immediately to verify: http://paypal-secure-update.com";
  const result = await analyzeContentForScams(msg, "SMS");
  console.log(JSON.stringify(result, null, 2));
}

test();
