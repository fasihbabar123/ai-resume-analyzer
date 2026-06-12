"use client";

import { useState } from "react";

type AnalysisResult = {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  missingSkills: string[];
  suggestedBullets: string[];
};

export default function Home() {
  const [resumeText, setResumeText] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleUseSampleResume() {
    setResumeText(`Fasih Babar
Computer Science Graduate

Skills:
JavaScript, TypeScript, React, Next.js, Tailwind CSS, Git, GitHub, REST APIs

Projects:
Portfolio Website
Built a responsive portfolio website using Next.js, TypeScript, and Tailwind CSS.
Added a contact form using a custom API route.
Created a Weather API demo that calls an external API and displays live weather data.
Deployed the project using Vercel and managed the code with GitHub.

Education:
Bachelor's in Computer Science`);
    setResult(null);
    setStatus("");
  }

  function handleClear() {
    setResumeText("");
    setResult(null);
    setStatus("");
  }

  async function handleAnalyze() {
    if (!resumeText.trim()) {
      setStatus("Please paste your resume text first.");
      setResult(null);
      return;
    }

    setIsLoading(true);
    setStatus("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resumeText }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus(data.error || "Something went wrong.");
        return;
      }

      setResult(data);
    } catch {
      setStatus("Could not connect to the analysis API.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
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
              rows={16}
              className="mt-3 w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400"
            />

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                {isLoading ? "Analyzing..." : "Analyze Resume"}
              </button>

              <button
                onClick={handleUseSampleResume}
                type="button"
                className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Sample
              </button>

              <button
                onClick={handleClear}
                type="button"
                className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-200 transition hover:border-red-400 hover:text-red-300 sm:col-span-3"
              >
                Clear
              </button>
            </div>

            {status && <p className="mt-4 text-sm text-red-300">{status}</p>}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">Analysis Result</h2>

            {!result && (
              <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-5 text-sm leading-7 text-slate-300">
                Your resume feedback will appear here.
              </div>
            )}

            {result && (
              <div className="mt-5 space-y-5">
                <div className="rounded-xl border border-cyan-400/40 bg-slate-950 p-5">
                  <p className="text-sm text-slate-400">Resume Score</p>
                  <p className="mt-2 text-4xl font-bold text-cyan-400">
                    {result.score}/100
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="font-semibold">Summary</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {result.summary}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="font-semibold">Strengths</h3>
                  <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-slate-300">
                    {result.strengths.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="font-semibold">Improvements</h3>
                  <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-slate-300">
                    {result.improvements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="font-semibold">Missing Skills</h3>

                  {result.missingSkills.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {result.missingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-slate-300">
                      No major missing skills found from this basic scan.
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950 p-5">
                  <h3 className="font-semibold">Suggested Project Bullets</h3>
                  <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-slate-300">
                    {result.suggestedBullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}