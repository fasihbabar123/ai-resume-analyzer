# AI Resume Analyzer

AI Resume Analyzer is a resume feedback web app built with Next.js, TypeScript, and Tailwind CSS.

The app allows users to paste resume text and receive structured feedback including a resume score, strengths, improvements, missing skills, and suggested project bullet points.

## Live Demo

[View Live Project](https://ai-resume-analyzer-murex-nine.vercel.app)

## GitHub Repository

[View Source Code](https://github.com/fasihbabar123/ai-resume-analyzer)

## About This Project

This project is part of my full-stack development learning path. I built it to practice frontend state management, backend API routes, JSON responses, and structured data display.

The current version uses rule-based analysis. A future version will connect to a real AI API to provide more advanced feedback.

## Features

* Resume text input
* Analyze Resume button
* Sample resume button
* Clear button
* Resume score
* Strengths section
* Improvements section
* Missing skills section
* Suggested project bullet points
* Custom Next.js API route
* Rule-based analysis logic

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* API Routes
* JSON
* Git
* GitHub
* Vercel

## How It Works

The app follows this flow:

```txt
Resume Text → Frontend → /api/analyze → Rule-Based Analysis → JSON Response → UI Result
```

When the user clicks Analyze Resume, the frontend sends the resume text to a custom API route:

```txt
/api/analyze
```

The API checks the resume for important developer keywords such as JavaScript, React, Next.js, APIs, GitHub, projects, deployment, and education.

Then it returns structured feedback as JSON.

## What I Learned

While building this project, I practiced:

* Creating a new Next.js project
* Building a clean UI with Tailwind CSS
* Managing form state with React useState
* Creating a custom API route
* Sending POST requests with fetch
* Returning structured JSON responses
* Displaying dynamic result sections
* Using Git and GitHub
* Preparing a project for deployment

## Current Status

Completed:

* Homepage UI
* Resume text input
* Sample resume button
* Clear button
* Rule-based analysis API
* Structured result display
* Vercel deployment

Planned improvements:

* Connect real AI API
* Add downloadable feedback report
* Add resume score categories
* Improve mobile layout
* Add loading animation
* Add error handling improvements

## Contact

Email: [fasihbabar901@gmail.com](mailto:fasihbabar901@gmail.com)
GitHub: [fasihbabar123](https://github.com/fasihbabar123)
