import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import { type NextRequest, NextResponse } from "next/server";
import { GAME_PROMPTS } from "@/lib/prompts";
import { GAME_CONFIG } from "@/lib/conts";
import { GenerateStoryRequest } from "@/lib/types";

export async function POST(req: NextRequest) {
    try {
        const { userMessage, conversationHistory, isStart }: GenerateStoryRequest = await req.json();

        let prompt = GAME_PROMPTS.INITIAL_STORY;

        if (!isStart) {
            const historyText = conversationHistory.map(message => `${message.role}: ${message.content}`).join("\n");
            prompt = GAME_PROMPTS.CONTINUE_STORY(historyText, userMessage);

            const { text } = await generateText({
                model: google("gemini-2.5-flash"),
                prompt,
            });

            const [narrative, imagePrompt] = text.split(GAME_CONFIG.IMAGE.SEPARATOR);

            return NextResponse.json({ narrative, imagePrompt });
        }

        const { text } = await generateText({
            model: google('gemini-2.5-flash-lite'),
            prompt
        });
    
        const [narrative, imagePrompt] = text.split(GAME_CONFIG.IMAGE.SEPARATOR);
    
        return NextResponse.json({ narrative, imagePrompt });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}