const express = require("express");
const cors = require("cors");
const { default: fetch } = require("node-fetch");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const OLLAMA_URL = process.env.OLLAMA_URL;
const MODEL = process.env.MODEL;

// 🔧 Core function to call Ollama
async function callModel(prompt) {
    const response = await fetch(OLLAMA_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: MODEL,
            prompt,
            stream: false
        })
    });

    const data = await response.json();
    return data.response;
}

// 🧪 Health check
app.get("/", (req, res) => {
    res.send("AI Code Assistant Backend Running 🚀");
});

// ✍️ Generate code
app.post("/generate", async (req, res) => {
    try {
        const { prompt } = req.body;

        const fullPrompt = `
You are an expert programmer.

Rules:
- Return ONLY code
- No explanations
- Clean and efficient code

Task:
${prompt}
`;

        const result = await callModel(fullPrompt);

        res.json({ success: true, code: result });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 📖 Explain code
app.post("/explain", async (req, res) => {
    try {
        const { code } = req.body;

        const fullPrompt = `
Explain this code in simple terms:

${code}
`;

        const result = await callModel(fullPrompt);

        res.json({ success: true, explanation: result });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 🐛 Fix code
app.post("/fix", async (req, res) => {
    try {
        const { code } = req.body;

        const fullPrompt = `
Fix the following code and return only corrected version:

${code}
`;

        const result = await callModel(fullPrompt);

        res.json({ success: true, fixedCode: result });

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});