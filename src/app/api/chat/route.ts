import { NextResponse } from "next/server";
import { sambaClient, SYSTEM_PROMPT } from "@/lib/sambanova";

export async function POST(req: Request) {
  try {
    const { message, history, role } = await req.json();

    console.log(`>>> SambaNova Request: ${role} - ${message.slice(0, 30)}...`);

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // SambaNova uses the OpenAI format
    const response = await sambaClient.chat.completions.create({
      model: "Meta-Llama-3.3-70B-Instruct", // Updated from 3.1 to 3.3
      messages: [
        { role: "system" as const, content: SYSTEM_PROMPT(role) },
        ...(Array.isArray(history) ? history : []).map((m: any) => ({
          role: (m.role === "user" ? "user" : "assistant") as "user" | "assistant",
          content: m.content,
        })),
        { role: "user" as const, content: message },
      ],
      temperature: 0.7,
    });

    const text = response.choices[0]?.message?.content || "Interviewer: I'm sorry, I couldn't generate a response. Please try again.";
    return NextResponse.json({ text });

  } catch (error: any) {
    console.error("SambaNova API Error:", error.message);
    
    // Handle specific SambaNova/OpenAI errors
    const status = error.status || 500;
    return NextResponse.json(
      { error: "Interviewer is temporarily unavailable. Please try again." },
      { status: status }
    );
  }
}