// src/app/api/admin/addQuestion/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_UNAUTH !== "true"
  ) {
    return NextResponse.json({ error: "Disabled in production" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const {
      year,
      examSlug,
      examName,
      text,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      explanation,
      type,
      subject,
      tags,
      difficulty,
    } = body as any;

    if (
      !year ||
      !examSlug ||
      !examName ||
      !text ||
      !optionA ||
      !optionB ||
      !optionC ||
      !optionD ||
      !["A", "B", "C", "D"].includes(correctAnswer)
    ) {
      return NextResponse.json({ error: "Missing/invalid required fields" }, { status: 400 });
    }

    const yearNum = Number(year);
    if (!Number.isInteger(yearNum)) {
      return NextResponse.json({ error: "Year must be an integer" }, { status: 400 });
    }

    const yearRec = await prisma.year.upsert({
      where: { year: yearNum },
      create: { year: yearNum },
      update: {},
    });

    const examRec = await prisma.exam.upsert({
      where: { slug: examSlug.trim() },
      create: { slug: examSlug.trim(), name: examName.trim(), yearId: yearRec.id },
      update: { name: examName.trim(), yearId: yearRec.id },
    });

    const question = await prisma.question.create({
      data: {
        text: text.trim(),
        optionA: optionA.trim(),
        optionB: optionB.trim(),
        optionC: optionC.trim(),
        optionD: optionD.trim(),
        correctAnswer,
        explanation: explanation?.trim() || null,
        type: type?.trim() || null,
        subject: subject?.trim() || null,
        tags: Array.isArray(tags) ? tags : (typeof tags === "string" ? tags.split(",").map((t:string)=>t.trim()) : []),
        difficulty: difficulty ? Number(difficulty) : null,
        examId: examRec.id,
      }
    });

    return NextResponse.json({ success: true, id: question.id });
  } catch (err) {
    console.error("addQuestion error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
