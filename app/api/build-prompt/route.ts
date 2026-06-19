import OpenAI from "openai";
import { NextResponse } from "next/server";
import { HYBRID_SYSTEM_PROMPT } from "@/lib/hybrid-system-prompt";
import { MAX_REFERENCE_IMAGE_BYTES, type BuildPromptRequest, type BuildPromptResponse, type BuildPromptError } from "@/lib/types";

const DEFAULT_MODEL = "gpt-4.1-mini";
const DATA_URL_IMAGE_PATTERN = /^data:image\/[a-zA-Z0-9.+-]+;base64,/;

function getApproximateDataUrlBytes(dataUrl: string) {
  const base64Payload = dataUrl.split(",")[1] ?? "";
  return Math.ceil((base64Payload.length * 3) / 4);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BuildPromptRequest;
    const idea = body.idea?.trim();

    if (!idea) {
      return NextResponse.json<BuildPromptError>({ error: "Please enter an image idea before building a prompt package." }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json<BuildPromptError>({ error: "OpenAI API key is not configured on the server." }, { status: 500 });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const content: Array<{ type: "input_text"; text: string } | { type: "input_image"; image_url: string }> = [
      { type: "input_text", text: `User image idea:\n${idea}` },
    ];

    if (body.imageDataUrl) {
      if (!DATA_URL_IMAGE_PATTERN.test(body.imageDataUrl)) {
        return NextResponse.json<BuildPromptError>({ error: "Reference image must be sent as an image data URL." }, { status: 400 });
      }

      if (getApproximateDataUrlBytes(body.imageDataUrl) > MAX_REFERENCE_IMAGE_BYTES) {
        return NextResponse.json<BuildPromptError>({ error: "Reference image must be 5 MB or smaller." }, { status: 400 });
      }

      content.push({ type: "input_image", image_url: body.imageDataUrl });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || DEFAULT_MODEL,
      instructions: HYBRID_SYSTEM_PROMPT,
      input: [{ role: "user", content }],
    });

    return NextResponse.json<BuildPromptResponse>({ output: response.output_text });
  } catch (error) {
    console.error("Prompt package build failed", error);
    return NextResponse.json<BuildPromptError>({ error: "Unable to build the prompt package. Please try again." }, { status: 500 });
  }
}
