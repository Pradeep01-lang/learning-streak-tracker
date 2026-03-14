"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function HistoryPage() {

  const [history, setHistory] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("studyDates") || "[]")
  
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHistory([...data].reverse())
  
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(true)
  
  }, [])

  return (

    <div className="min-h-screen bg-gray-100">
  
      {/* Navbar */}
  
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
  
        <h1 className="font-bold text-lg">
          Study History
        </h1>
  
        <Link href="/" className="underline font-medium">
          Back to Dashboard
        </Link>
  
      </nav>
  
      <div className="p-10 flex justify-center">
  
        <div className="bg-white shadow-lg rounded-xl p-8 w-80">
  
          <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
            Study Dates
          </h2>
  
          {history.length === 0 ? (
  
            <p className="text-center text-gray-600">
              No study records yet
            </p>
  
          ) : (
  
            <ul className="text-gray-800 font-medium">
  
              {history.map((date, index) => (
                <li key={index} className="border-b py-2">
                  {date}
                </li>
              ))}
  
            </ul>
  
          )}
  
        </div>
  
      </div>
  
    </div>
  )
}