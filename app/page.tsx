"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

export default function Home() {

  const [streak, setStreak] = useState(0)
  const [total, setTotal] = useState(0)
  const [lastDate, setLastDate] = useState("")
  const [mounted, setMounted] = useState(false)

  function calculateStreak(dates: string[]) {

    if (dates.length === 0) {
      return { streak: 0, total: 0, lastDate: "" }
    }

    const sorted = [...dates].sort()

    let streakCount = 1

    for (let i = sorted.length - 1; i > 0; i--) {

      const current = new Date(sorted[i])
      const prev = new Date(sorted[i - 1])

      const diff =
        (current.getTime() - prev.getTime()) /
        (1000 * 60 * 60 * 24)

      if (diff === 1) streakCount++
      else break
    }

    return {
      streak: streakCount,
      total: sorted.length,
      lastDate: sorted[sorted.length - 1]
    }
  }

  function loadStats() {

    const data = JSON.parse(localStorage.getItem("studyDates") || "[]")

    const result = calculateStreak(data)

    setStreak(result.streak)
    setTotal(result.total)
    setLastDate(result.lastDate)
  }

  function markStudy() {

    const today = new Date().toISOString().split("T")[0]

    const data = JSON.parse(localStorage.getItem("studyDates") || "[]")

    if (data.includes(today)) {
      alert("Already marked today")
      return
    }

    data.push(today)

    localStorage.setItem("studyDates", JSON.stringify(data))

    loadStats()

    alert("Study recorded successfully")
  }

  useEffect(() => {
    setMounted(true)
    loadStats()
  }, [])

  if (!mounted) return null

  return (

    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <nav className="bg-blue-600 text-white p-4 flex justify-between">

        <h1 className="font-bold text-lg">
          Learning Streak Tracker
        </h1>

        <Link href="/history" className="underline font-medium">
          View History
        </Link>

      </nav>

      {/* Dashboard */}

      <div className="flex flex-col items-center justify-center mt-20">

        <div className="bg-white shadow-lg rounded-xl p-8 text-center w-80">

          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Your Study Stats
          </h2>

          <p className="text-gray-700 text-lg">
            🔥 Current Streak: <span className="font-bold">{streak}</span>
          </p>

          <p className="text-gray-700">
            📅 Total Study Days: <span className="font-bold">{total}</span>
          </p>

          <p className="text-gray-700">
            🕒 Last Studied: <span className="font-bold">{lastDate || "N/A"}</span>
          </p>

        </div>

        <button
          onClick={markStudy}
          className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          I Studied Today
        </button>

      </div>

    </div>
  )
}