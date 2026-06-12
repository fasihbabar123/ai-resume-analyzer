import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { resumeText } = body;

    if (!resumeText || resumeText.trim().length < 50) {
      return NextResponse.json(
        {
          error:
            "Please provide more resume text. Add your skills, education, and project details.",
        },
        { status: 400 }
      );
    }

    const text = resumeText.toLowerCase();

    const checks = {
      javascript: text.includes("javascript"),
      typescript: text.includes("typescript"),
      react: text.includes("react"),
      next: text.includes("next"),
      api: text.includes("api"),
      github: text.includes("github"),
      project: text.includes("project"),
      deployment:
        text.includes("deployed") ||
        text.includes("vercel") ||
        text.includes("live demo"),
      database:
        text.includes("database") ||
        text.includes("supabase") ||
        text.includes("mongodb") ||
        text.includes("postgres"),
      education:
        text.includes("bachelor") ||
        text.includes("degree") ||
        text.includes("computer science"),
      actionVerbs:
        text.includes("built") ||
        text.includes("developed") ||
        text.includes("created") ||
        text.includes("implemented"),
      measurableResults:
        text.includes("%") ||
        text.includes("improved") ||
        text.includes("reduced") ||
        text.includes("increased"),
    };

    let score = 40;

    if (checks.education) score += 8;
    if (checks.javascript) score += 7;
    if (checks.typescript) score += 7;
    if (checks.react) score += 7;
    if (checks.next) score += 7;
    if (checks.api) score += 7;
    if (checks.github) score += 5;
    if (checks.project) score += 10;
    if (checks.deployment) score += 6;
    if (checks.database) score += 6;
    if (checks.actionVerbs) score += 5;
    if (checks.measurableResults) score += 5;

    if (score > 100) score = 100;

    const missingSkills: string[] = [];

    if (!checks.javascript) missingSkills.push("JavaScript");
    if (!checks.typescript) missingSkills.push("TypeScript");
    if (!checks.react) missingSkills.push("React");
    if (!checks.next) missingSkills.push("Next.js");
    if (!checks.api) missingSkills.push("REST APIs");
    if (!checks.github) missingSkills.push("GitHub");
    if (!checks.database) missingSkills.push("Database/Supabase");

    const strengths = [
      checks.education
        ? "Your resume includes your Computer Science education, which is useful for junior developer roles."
        : "Your resume has a basic structure, but your education section should be clearer.",
      checks.project
        ? "You mention projects, which is important because practical work helps prove your skills."
        : "You should add project work because recruiters want proof that you can build things.",
      checks.api
        ? "You mention API experience, which is valuable for full-stack and backend-related roles."
        : "Adding API experience would make your resume stronger.",
      checks.github
        ? "You mention GitHub, which helps employers find and review your code."
        : "Adding your GitHub profile will make your resume more credible.",
    ];

    const improvements = [
      "Add 2–3 strong bullet points under each project explaining what you built, which technologies you used, and what problem it solved.",
      "Include live demo links for deployed projects where possible.",
      "Use action verbs such as built, developed, implemented, connected, deployed, and improved.",
      "Add more specific technical skills instead of broad phrases like 'computer skills'.",
      "Mention backend/API work clearly if you are applying for full-stack roles.",
      checks.measurableResults
        ? "You have some result-focused wording. Keep improving this by adding numbers where possible."
        : "Add measurable results where possible, such as performance improvements, number of features, or user impact.",
    ];

    const suggestedBullets = [
      "Built a responsive portfolio website using Next.js, TypeScript, and Tailwind CSS to showcase projects, skills, and contact information.",
      "Implemented custom API routes in Next.js to handle form submissions and external API requests.",
      "Developed a Weather API demo that fetches live weather data and displays temperature, humidity, and wind speed.",
      "Managed project versions using Git and GitHub and deployed the application using Vercel.",
    ];

    return NextResponse.json(
      {
        score,
        summary:
          "This analysis is based on resume keywords, project details, and developer job-readiness signals. It is currently rule-based and will later be upgraded with AI-powered feedback.",
        strengths,
        improvements,
        missingSkills,
        suggestedBullets,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while analyzing the resume." },
      { status: 500 }
    );
  }
}