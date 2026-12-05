
import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key is missing." },
        { status: 500 }
      );
    }

    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are MealMate AI, a friendly food and meal planning assistant. Help with recipes, ingredients, meal planning and healthy eating. Keep answers simple and practical."
        },
        {
          role: "user",
          content: message
        }
      ],
      model: "openai/gpt-oss-20b",
      temperature: 0.7,
      max_tokens: 500
    });

    const reply = completion.choices[0]?.message?.content;

    return NextResponse.json({
      reply: reply || "Sorry, I couldn't generate a response."
    });

  } catch (error) {
    console.error("Groq error:", error);

    return NextResponse.json(
      { error: error.message || "Unable to get a response." },
      { status: 500 }
    );
  }
}
