import express from 'express';
import cors from 'cors';
import textGenerate from "./model/gemini.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.post('/text', async (req, res) => {
    try {
        const result = await textGenerate(req.body.text);
        if (!result) {
            res.json({
                title: "API error",
                message: "No response received"
            });
        }
        await res.json({
            title: "Zona API (Powered by @Google/GenAI)",
            author: "Pasindu OG: https://github.com/PasinduOG",
            version: "1.0.0",
            message: result
        });
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});