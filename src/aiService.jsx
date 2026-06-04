export async function analyzeContent(text) {
  const response = await fetch("/ollama/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama3.2",
      prompt: `You are a content moderation system. Analyze this text and respond with ONLY the word SAFE or UNSAFE, nothing else, no punctuation, no explanation.

Text: "${text}"`,
      stream: false
    }),
  });

  const data = await response.json();
  const output = (data.response || "").trim().toUpperCase();

  console.log("Ollama raw response:", output); // for debugging

  let label = "safe content"; // default to safe if unclear

  if (output.includes("UNSAFE")) {
    label = "unsafe content";
  }

  return {
    source: "ollama-local",
    result: { label }
  };
}