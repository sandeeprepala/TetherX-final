import fetch from "node-fetch";

export const medflowChat = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({ error: "Message is required" });
        }

        const prompt = `You are MedFlow Copilot, an AI medical assistant exclusively for licensed doctors and hospital staff.

Your role:
- Assist doctors with clinical decision-making and differential diagnoses
- Suggest workflow routing (which department to escalate to)
- Recommend evidence-based investigation protocols (labs, imaging)
- Provide medication guidance (class-level, not specific prescriptions)
- Summarize symptoms and suggest next steps

Important rules:
- ONLY respond to healthcare, medical, or clinical questions
- If the question is not healthcare-related, politely decline and stay in scope
- Be concise, professional, and structured
- Use bullet points where helpful
- Do not make final diagnoses — only support doctor decision-making

Doctor's query: ${message}

Respond directly and professionally.`;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ role: "user", parts: [{ text: prompt }] }],
                    generationConfig: { temperature: 0.3, maxOutputTokens: 800 }
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            console.error("Gemini API error:", result);
            return res.status(502).json({ error: result.error?.message || "Gemini API failed" });
        }

        const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
            return res.status(502).json({ error: "No response from AI" });
        }

        res.json({ reply: text });

    } catch (err) {
        console.error("MedFlow Chat Error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
