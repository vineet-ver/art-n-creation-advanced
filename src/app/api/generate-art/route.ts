import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return NextResponse.json({ success: false, message: "Prompt is required" }, { status: 400 });
        }

        // --- MOCK AI RESPONSE ---
        // Since no API key was provided for a real service, we will securely return a high-quality 
        // placeholder image from Unsplash that roughly matches artistic prompts.

        // Simulating artificial delay for realism (1.5 seconds)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Use unsplash source with the prompt as a keyword
        const encodedPrompt = encodeURIComponent("abstract art painting");
        const mockImageUrl = `https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1080&auto=format&fit=crop`;

        return NextResponse.json({
            success: true,
            imageUrl: mockImageUrl,
            message: "MOCK: Art generated successfully."
        });

        // --- REAL API TEMPLATE (e.g., OpenAI DALL-E) ---
        /*
        const response = await fetch("https://api.openai.com/v1/images/generations", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "dall-e-3",
                prompt: `A beautiful artistic representation of: ${prompt}`,
                n: 1,
                size: "1024x1024"
            })
        });

        const result = await response.json();
        return NextResponse.json({ success: true, imageUrl: result.data[0].url });
        */

    } catch (error) {
        console.error("AI Generation error:", error);
        return NextResponse.json(
            { success: false, message: "Failed to generate art" },
            { status: 500 }
        );
    }
}
