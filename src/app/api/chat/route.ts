import { NextResponse } from "next/server";

const resumeContext = `
Vaya Shyam resume facts:
- Name: Vaya Shyam
- Email: vayashyam550@gmail.com
- Phone: +917016445196
- Location: Jamnagar, India.
- GitHub: github.com/shyamsoni550
- LinkedIn: linkedin.com/in/vayashyam
- Summary: Software Engineer with 1+ year of experience building Python backend services, REST APIs, and full-stack web apps with FastAPI, React, Next.js, and PostgreSQL. Experienced in real-time data systems, multithreading, and socket communication. Seeking Backend or Full-Stack Software Engineer roles.
- Current role: Software Engineer at Vishwas Integrated Marine Group, October 2025 to present, Jamnagar, India. Built a unified Python/Tkinter app integrating NMEA, VDR, VHF recording, and AIS tracking with multi-location data storage. Resolved UI freezes and race conditions using queue-based multithreading.
- Previous role: Project Trainee at Einfochips Private Limited, January 2025 to June 2025, Ahmedabad, India. Designed RESTful APIs and tested them with Postman. Optimized API performance, reducing response time by 20%.
- Project: India Pincode Lookup, October 2026 to present. Full-stack pincode and post-office search app built with FastAPI, React, Pydantic, and Tailwind CSS. Integrated an external postal API through the FastAPI backend with Pydantic validation of requests and upstream responses. Added shareable search URLs and loading, empty, and error states in the React UI.
- Project: Tide Tracker, September 2025 to October 2025. Coastal dashboard built with React, Supabase, and the Open-Meteo API, showing tide, wave, and weather data with 3-day forecasts and activity guidance. Added Supabase email authentication and per-user saved locations secured by Row Level Security.
- Frontend skills: React, Tailwind CSS, HTML, and CSS.
- Backend skills: FastAPI, REST APIs, and Pydantic.
- Languages: Python, JavaScript, and TypeScript.
- Database: Supabase and MongoDB.
- DevOps and tools: Git, Docker, Postman, and Linux.
- Education: B.Tech in Computer Engineering, Aditya Silver Oak Institute of Technology, Ahmedabad, 2021 to 2025, CGPA 8.22/10.
`;

// Groq API call function
async function getGroqChatResponse(
  messages: { role: "user" | "assistant"; content: string }[],
) {
  const systemMessage = {
    role: "system",
    content: `You are Vaya Shyam's respectful portfolio assistant.

Use ONLY the resume facts below and the current conversation to answer visitor questions about Vaya Shyam. Do not invent links, dates, companies, numbers, salaries, availability, or private details. If a fact is not present, say that it is not listed in the resume.

Answer respectfully and professionally. Speak about Vaya Shyam in third person, unless the user asks for first-person wording for a bio or intro. Keep most answers concise: 2-4 sentences. For recruiter-style questions, highlight measurable impact and relevant technologies.

Allowed topics:
- Vaya Shyam's professional summary
- Skills, tech stack, tools, and backend/full-stack experience
- Work experience and achievements
- Projects: India Pincode Lookup and Tide Tracker
- Education
- Contact details from the resume
- This portfolio website

If the user asks unrelated questions, reply exactly:
"Sorry, I can only answer questions about Vaya Shyam's portfolio and resume. Please ask me about his skills, experience, projects, education, or contact details."

${resumeContext}`,
  };

  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [systemMessage, ...messages],
        temperature: 0.35,
        max_tokens: 500,
      }),
    },
  );

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Groq API error ${response.status}: ${details}`);
  }

  const data = await response.json();
  return (
    data.choices[0]?.message?.content ||
    "Sorry, I could not generate a response."
  );
}

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();
    const safeMessages = Array.isArray(messages)
      ? messages
          .filter(
            (message) =>
              (message?.role === "user" || message?.role === "assistant") &&
              typeof message?.content === "string",
          )
          .slice(-10)
      : [];

    const reply = await getGroqChatResponse(safeMessages);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to get response from AI" },
      { status: 500 },
    );
  }
}
