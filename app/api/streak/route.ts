import { NextResponse } from "next/server"
import { studyDates } from "@/lib/data"

export async function GET() {

  if (studyDates.length === 0) {
    return NextResponse.json({
      streak: 0,
      total: 0,
      lastDate: null
    })
  }

  const sorted = [...studyDates].sort()

  let streak = 1

  for (let i = sorted.length - 1; i > 0; i--) {

    const current = new Date(sorted[i])
    const prev = new Date(sorted[i - 1])

    const diff =
      (current.getTime() - prev.getTime()) /
      (1000 * 60 * 60 * 24)

    if (diff === 1) streak++
    else break
  }

  return NextResponse.json({
    streak,
    total: sorted.length,
    lastDate: sorted[sorted.length - 1]
  })
}