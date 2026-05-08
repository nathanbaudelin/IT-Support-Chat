import express from "express";

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    console.log("User message:", userMessage);

    try {
        const response = await fetch("http://localhost:11434/api/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "it-support",
                prompt: userMessage,
                stream: false
            })
        });

        console.log("Ollama status:", response.status);

        const data = await response.json();

        console.log(data);

        res.json({
            response: data.response
        });

    } catch (error) {
        console.error("ERROR:", error);

        res.status(500).json({
            response: "Error communicating with Ollama"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});