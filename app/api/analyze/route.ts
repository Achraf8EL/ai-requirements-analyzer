
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { prompt, clientName, projectName } = await req.json();
    if (!prompt || prompt.trim().length < 10) {
      return NextResponse.json(
        { error: "Veuillez fournir une description plus détaillée." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Clé API Gemini manquante." },
        { status: 500 }
      );
    }

    console.log("API Key loaded:", !!apiKey);

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
    });

    const aiPrompt = `
Tu es un architecte logiciel senior.

Analyse ce besoin client :

"${prompt}"

Réponds uniquement en JSON valide, sans markdown, avec cette structure exacte :

{
  "features": ["..."],
  "entities": ["..."],
  "api": ["..."],
  "questions": ["..."],
  "risks": ["..."],
  "complexity": "...",
  "duration": "..."
}
`;

    const result = await model.generateContent(aiPrompt);
    const text = result.response.text();

    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const analysis = JSON.parse(cleanedText);
    const savedAnalysis = await prisma.analysis.create({
        data: {
          clientName: clientName || "Unknown client",
          projectName: projectName || "Untitled project",
          prompt,
          features: JSON.stringify(analysis.features),
          entities: JSON.stringify(analysis.entities),
          api: JSON.stringify(analysis.api),
          questions: JSON.stringify(analysis.questions),
          risks: JSON.stringify(analysis.risks),
          complexity: analysis.complexity,
          duration: analysis.duration,
        },
      });
      
      return NextResponse.json({
        id: savedAnalysis.id,
        ...analysis,
      });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Erreur lors de l'analyse IA." },
      { status: 500 }
    );
  }
}