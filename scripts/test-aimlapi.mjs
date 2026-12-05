const baseUrl = (process.env.AIMLAPI_BASE_URL || "https://api.aimlapi.com/v1").replace(/\/$/, "");
const apiKey = process.env.AIMLAPI_API_KEY;
const model = process.env.AIMLAPI_MODEL || "alibaba/qwen3.7-max";

if (!apiKey) {
  console.error("AIMLAPI_API_KEY is not set. Put it in .env or the CI secret.");
  process.exit(1);
}

async function request(path, options = {}) {
  const response = await fetch(\`${baseUrl}${path}\`, {
    ...options,
    headers: {
      Authorization: \`Bearer ${apiKey}\`,
      ...(options.headers || {}),
    },
  });
  const body = await response.text();
  if (!response.ok) {
    console.error(\`HTTP ${response.status} ${response.statusText}\`);
    console.error(body);
    process.exit(1);
  }
  try {
    return JSON.parse(body);
  } catch {
    console.error(body);
    process.exit(1);
  }
}

console.log("Fetching available AI/ML API models...");
const modelsResponse = await request("/models");
const models = Array.isArray(modelsResponse.data) ? modelsResponse.data : [];
const modelIds = models.map((item) => item.id).filter(Boolean);
console.log(\`Available models returned: ${modelIds.length}\`);
console.log(modelIds.join("\n"));

if (!modelIds.includes(model)) {
  console.error(\`Configured model "${model}" was not present in GET /models.\`);
  process.exit(1);
}

console.log(\`Testing chat completion with ${model}...\`);
const completion = await request("/chat/completions", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model,
    messages: [{ role: "user", content: "Say hello" }],
    max_tokens: 16,
  }),
});

console.log("Chat completion response:");
console.log(JSON.stringify(completion, null, 2));
