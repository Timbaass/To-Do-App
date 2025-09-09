import { OpenAI } from "openai"
import config from "../utils/config.js"

const client = new OpenAI({
	baseURL: "https://router.huggingface.co/v1",
	apiKey: config.HG_API_KEY,
});

export const chatWithAI = async (req, res, next) => {
    const { tasks } = req.body

    try {
        const content = `Here are my tasks: ${tasks}.
        Suggest one new to-do task in a short, be creative, clever, reasonable and productive.
        Make it different from the tasks above. Maximum 10 words.
        Don't add extra word just send me the task.`

        const chatCompletion = await client.chat.completions.create({
            model: "openai/gpt-oss-120b:nebius",
            messages: [
                {
                    role: "user",
                    content,
                },
            ],
        })
        res.json({content: chatCompletion.choices[0].message.content})
    } catch (error) {
        next(error)
    }
}


