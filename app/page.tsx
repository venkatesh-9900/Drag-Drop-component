"use client"

import { Sidebar } from "@/components/sidebar/sidebar"

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="ml-64 min-h-screen p-6 bg-neutral-900 text-white">
        <h1 className="text-lg font-semibold">
          Main Content Area
        </h1>
      </main>
    </div>
  )
}
