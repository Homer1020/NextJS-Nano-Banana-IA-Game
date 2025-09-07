import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import { type NextRequest, NextResponse } from "next/server";
import { GAME_PROMPTS } from "@/lib/prompts";
import { GAME_CONFIG } from "@/lib/conts";
import { GenerateImageRequest } from "@/lib/types";

export async function POST(req: NextRequest) {
    try {
        const { imagePrompt }: GenerateImageRequest = await req.json();
        const prompt = GAME_PROMPTS.GENERATE_IMAGE(imagePrompt);

        const { files } = await generateText({
            model: google("gemini-2.5-flash-image-preview"),
            prompt,
            providerOptions: {
                google: {
                    responseModalities: ['IMAGE']
                },
            },
        });

        console.log(files)

        return NextResponse.json({ image: files[0] ?? null });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}