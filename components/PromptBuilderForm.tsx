"use client";

import { FormEvent, useState } from "react";
import { PromptOutput } from "./PromptOutput";
import { MAX_REFERENCE_IMAGE_BYTES, type BuildPromptError, type BuildPromptResponse } from "@/lib/types";

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}

export function PromptBuilderForm() {
  const [idea, setIdea] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOutput("");

    if (!idea.trim()) {
      setError("Please enter an image idea first.");
      return;
    }

    setLoading(true);
    try {
      if (image && image.size > MAX_REFERENCE_IMAGE_BYTES) {
        setError("Please choose a reference image that is 5 MB or smaller.");
        return;
      }

      const imageDataUrl = image ? await fileToDataUrl(image) : undefined;
      const response = await fetch("/api/build-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, imageDataUrl }),
      });
      const data = (await response.json()) as BuildPromptResponse | BuildPromptError;

      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "The server returned an unexpected error.");
      }

      setOutput(data.output);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong while building the prompt package.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <label htmlFor="idea" className="mb-2 block text-sm font-semibold text-slate-900">Image idea</label>
          <textarea
            id="idea"
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            rows={7}
            placeholder="Example: A friendly robot librarian organizing glowing story cards for middle-school students, clean classroom poster style."
            className="w-full rounded-xl border border-slate-300 bg-white p-4 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label htmlFor="reference" className="mb-2 block text-sm font-semibold text-slate-900">Optional reference image</label>
          <input
            id="reference"
            type="file"
            accept="image/*"
            onChange={(event) => setImage(event.target.files?.[0] ?? null)}
            className="block w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-indigo-700"
          />
          <p className="mt-2 text-sm text-slate-500">Reference images are sent only to the server-side OpenAI route, are limited to 5 MB, and are not stored by this app.</p>
        </div>

        {error ? <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">{error}</div> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300 sm:w-auto"
        >
          {loading ? "Building prompt package..." : "Build Prompt Package"}
        </button>
      </form>

      {output ? <PromptOutput output={output} /> : null}
    </div>
  );
}
