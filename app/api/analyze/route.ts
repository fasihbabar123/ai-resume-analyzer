import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";

type AiResumeResponse = {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  missingSkills: string[];
  suggestedBullets: string[];
};

function getFallbackResponse(): AiResumeResponse {
  return {
    score: 70,
    summary:
      "Your resume has useful information, but it needs clearer project details, stronger technical keywords, and more specific achievements.",
    strengths: [
      "Your resume includes relevant technical skills.",
      "Your resume shows practical project experience.",
      "Your resume includes deployment and GitHub experience, which is useful for junior developer roles.",
    ],
    improvements: [
      "Add stronger project bullet points that explain what you built, which tools you used, and what problem each project solves.",
      "Include live demo links and GitHub links for each project.",
      "Add more backend/database details if you are applying for full-stack roles.",
      "Use stronger action verbs such as built, developed, implemented, connected, deployed, and improved.",
    ],
    missingSkills: ["Database/Supabase", "Authentication", "Testing"],
    suggestedBullets: [
      "Built a responsive portfolio website using Next.js, TypeScript, and Tailwind CSS to showcase projects, skills, and contact information.",
      "Developed a full-stack job application tracker with Supabase database storage, add/edit/delete functionality, filtering, and search.",
      "Created a resume analyzer web app that provides structured feedback including score, strengths, improvements, and suggested resume bullets.",
    ],
  };
}

function safeParseAiResponse(text: string): AiResumeResponse {
  try {
    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleanedText);

    return {
      score:
        typeof parsed.score === "number"
          ? Math.min(100, Math.max(0, parsed.score))
          : 70,
      summary:
        typeof parsed.summary === "string"
          ? parsed.summary
          : "Your resume was analyzed successfully. Review the feedback below to improve it for developer roles.",
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
      improvements: Array.isArray(parsed.improvements)
        ? parsed.improvements
        : [],
      missingSkills: Array.isArray(parsed.missingSkills)
        ? parsed.missingSkills
        : [],
      suggestedBullets: Array.isArray(parsed.suggestedBullets)
        ? parsed.suggestedBullets
        : [],
    };
  } catch {
    return getFallbackResponse();
  }
}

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

    const prompt = `
You are an expert technical resume reviewer for junior frontend and full-stack developer roles.

Analyze the resume text below and return ONLY valid JSON.
Do not include markdown.
Do not include explanations outside JSON.

The JSON must match this exact shape:
{
  "score": 80,
  "summary": "short summary here",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "improvements": ["improvement 1", "improvement 2", "improvement 3", "improvement 4"],
  "missingSkills": ["skill 1", "skill 2"],
  "suggestedBullets": ["bullet 1", "bullet 2", "bullet 3"]
}

Rules:
- score must be a number from 0 to 100.
- strengths should contain 3 to 5 items.
- improvements should contain 4 to 6 items.
- missingSkills should contain important missing developer skills or an empty array.
- suggestedBullets should contain 3 to 5 improved resume bullet points.
- Focus on React, Next.js, TypeScript, Tailwind CSS, APIs, GitHub, Vercel, Supabase, and full-stack projects.
- Be specific and practical.
- Do not invent degrees, companies, or job experience not shown in the resume.

Resume text:
${resumeText}
`;

    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: prompt,
    });

    const aiText = response.output_text;

    if (!aiText) {
      return NextResponse.json(getFallbackResponse(), { status: 200 });
    }

    const result = safeParseAiResponse(aiText);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("AI resume analysis error:", error);
  
    return NextResponse.json(getFallbackResponse(), { status: 200 });
  }
}