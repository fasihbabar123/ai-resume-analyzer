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

    const lowerCaseResume = resumeText.toLowerCase();

    const hasJavaScript = lowerCaseResume.includes("javascript");
    const hasReact = lowerCaseResume.includes("react");
    const hasNext = lowerCaseResume.includes("next");
    const hasApi = lowerCaseResume.includes("api");
    const hasGitHub = lowerCaseResume.includes("github");
    const hasProjects = lowerCaseResume.includes("project");

    let score = 50;

    if (hasJavaScript) score += 8;
    if (hasReact) score += 8;
    if (hasNext) score += 8;
    if (hasApi) score += 8;
    if (hasGitHub) score += 6;
    if (hasProjects) score += 12;

    if (score > 100) score = 100;

    const missingSkills = [];

    if (!hasJavaScript) missingSkills.push("JavaScript");
    if (!hasReact) missingSkills.push("React");
    if (!hasNext) missingSkills.push("Next.js");
    if (!hasApi) missingSkills.push("REST APIs");
    if (!hasGitHub) missingSkills.push("GitHub");

    return NextResponse.json(
      {
        score,
        summary:
          "This is an early resume analysis based on keywords and project details. Later, this will be upgraded with real AI feedback.",
        strengths: [
          hasProjects
            ? "Your resume mentions project work, which is important for junior developer roles."
            : "You are starting to structure your resume for developer roles.",
          hasJavaScript || hasReact || hasNext
            ? "Your resume includes relevant web development skills."
            : "Your resume has room to add stronger technical skills.",
          hasGitHub
            ? "Mentioning GitHub helps show that your code is available publicly."
            : "Adding your GitHub profile will make your resume stronger.",
        ],
        improvements: [
          "Add 2–3 strong project bullet points with the problem, technology used, and result.",
          "Mention deployed links for your projects where possible.",
          "Add specific tools and technologies instead of general phrases.",
          "Use action verbs like built, developed, implemented, connected, deployed, and improved.",
        ],
        missingSkills,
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