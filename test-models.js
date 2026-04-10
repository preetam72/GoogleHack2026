const apiKey = "AIzaSyAqGt7TFEmSQBxwlb6HUaYfgNhhwbUF7h8";

async function checkModels() {
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    if (!res.ok) {
      const text = await res.text();
      console.log("HTTP Error:", res.status, text);
      return;
    }
    const data = await res.json();
    console.log("AVAILABLE MODELS:");
    data.models.forEach(m => console.log(m.name));
  } catch(e) {
    console.error("Fetch failed:", e.message);
  }
}

checkModels();
