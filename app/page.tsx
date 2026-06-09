"use client";

import { useState } from "react";

export default function Home() {
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState("");

  function handleAnalyze() {
    if (!resumeText.trim()) {
      setResult("Please paste your resume text first.");
      return;
    }

    setResult(
      "Resume analysis will appear here. Next, we will connect this button to an API route."
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          AI Project
        </p>

        <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
          AI Resume Analyzer
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Paste your resume text below and get structured feedback on your
          skills, project descriptions, and job readiness.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <label
              htmlFor="resume"
              className="text-sm font-medium text-slate-200"
            >
              Resume Text
            </label>

            <textarea
              id="resume"
              value={resumeText}
              onChange={(event) => setResumeText(event.target.value)}
              placeholder="Paste your resume text here..."
              rows={14}
              className="mt-3 w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
            />

            <button
              onClick={handleAnalyze}
              className="mt-5 w-full rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Analyze Resume
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">Analysis Result</h2>

            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-5 text-sm leading-7 text-slate-300">
              {result || "Your resume feedback will appear here."}
            </div>

            <div className="mt-6 grid gap-3 text-sm text-slate-400">
              <p>Planned feedback:</p>
              <ul className="list-inside list-disc space-y-2">
                <li>Resume score</li>
                <li>Missing technical skills</li>
                <li>Weak bullet points</li>
                <li>Improved project descriptions</li>
                <li>Job readiness suggestions</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}