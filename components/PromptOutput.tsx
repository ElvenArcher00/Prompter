import { CopyButton } from "./CopyButton";

type PromptOutputProps = {
  output: string;
};

const OUTSIDE_SECTION_HEADINGS = ["MODEL_VERSION_OPTIMIZATION", "QUALITY_CHECK"];
const INSIDE_SECTION_HEADINGS = ["NODE_GRAPH", "AST", "IMAGE_GENERATION_BRIEF", "NEGATIVE PROMPT"];

function extractCodeBlock(output: string) {
  const match = output.match(/```(?:\w+)?\n?([\s\S]*?)```/);
  return match?.[1]?.trim() ?? "";
}

function extractSection(source: string, heading: string, allHeadings: string[]) {
  const escapedHeading = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const nextHeadings = allHeadings
    .filter((candidate) => candidate !== heading)
    .map((candidate) => candidate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const pattern = nextHeadings
    ? `${escapedHeading}\\s*\\n([\\s\\S]*?)(?=\\n(?:${nextHeadings})\\s*\\n|$)`
    : `${escapedHeading}\\s*\\n([\\s\\S]*?)$`;
  const match = source.match(new RegExp(pattern));
  return match?.[1]?.trim() ?? "";
}

export function PromptOutput({ output }: PromptOutputProps) {
  const codeBlock = extractCodeBlock(output);
  const intentClassification = extractSection(output.split("```")[0] ?? output, "INTENT_CLASSIFICATION", ["INTENT_CLASSIFICATION"]);
  const imageBrief = extractSection(codeBlock, "IMAGE_GENERATION_BRIEF", INSIDE_SECTION_HEADINGS);
  const negativePrompt = extractSection(codeBlock, "NEGATIVE PROMPT", INSIDE_SECTION_HEADINGS);
  const modelOptimization = extractSection(output, "MODEL_VERSION_OPTIMIZATION", OUTSIDE_SECTION_HEADINGS);
  const qualityCheck = extractSection(output, "QUALITY_CHECK", OUTSIDE_SECTION_HEADINGS);

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-950">Prompt package</h2>
          <p className="text-sm text-slate-600">Copy the full output or the most useful image-generation sections.</p>
        </div>
        <CopyButton text={output} label="Copy full output" />
      </div>

      {intentClassification ? (
        <article className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
          <h3 className="font-semibold text-indigo-950">INTENT_CLASSIFICATION</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-indigo-900">{intentClassification}</p>
        </article>
      ) : null}

      {codeBlock ? (
        <div className="rounded-xl border border-slate-200 bg-slate-950 text-slate-50">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <span className="text-sm font-semibold">NODE_GRAPH + AST block</span>
            <CopyButton text={codeBlock} label="Copy code block" />
          </div>
          <pre className="max-h-[32rem] overflow-auto whitespace-pre-wrap p-4 text-sm leading-6">{codeBlock}</pre>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="font-semibold text-slate-900">IMAGE_GENERATION_BRIEF</h3>
            <CopyButton text={imageBrief} label="Copy brief" />
          </div>
          <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">{imageBrief || "The generated brief will appear here."}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="font-semibold text-slate-900">NEGATIVE PROMPT</h3>
            <CopyButton text={negativePrompt} label="Copy negative" />
          </div>
          <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">{negativePrompt || "The generated negative prompt will appear here."}</p>
        </article>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="font-semibold text-slate-900">MODEL_VERSION_OPTIMIZATION</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{modelOptimization || "Model optimization guidance will appear here."}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="font-semibold text-slate-900">QUALITY_CHECK</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">{qualityCheck || "Quality checks will appear here."}</p>
        </article>
      </div>

      <details className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <summary className="cursor-pointer font-semibold text-slate-900">Raw model output</summary>
        <pre className="mt-4 overflow-auto whitespace-pre-wrap text-sm leading-6 text-slate-700">{output}</pre>
      </details>
    </section>
  );
}
