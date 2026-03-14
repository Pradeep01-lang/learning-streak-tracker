import { NextResponse } from "next/server"

export const studyDates: string[] = []

export async function POST() {

  const today = new Date().toISOString().split("T")[0]

  if (studyDates.includes(today)) {
    return NextResponse.json({
      message: "Already marked today"
    })
  }

  studyDates.push(today)

  return NextResponse.json({
    message: "Study recorded",
    dates: studyDates
  })
}