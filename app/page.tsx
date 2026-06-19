import { PromptBuilderForm } from "@/components/PromptBuilderForm";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-indigo-50 to-sky-50 p-8 shadow-sm">
          <p className="mb-3 inline-flex rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">Hybrid NODE_GRAPH + AST Image Prompt Architect</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Build structured image prompt packages for clearer generations.</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Enter an image idea, optionally add a reference image, and generate a teacher-friendly package with intent classification, node graph, AST, image brief, negative prompt, model optimization, and quality checks.</p>
        </section>
        <PromptBuilderForm />
      </div>
    </main>
  );
}
