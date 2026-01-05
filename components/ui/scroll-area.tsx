"use client"

import { useState } from "react"
import type React from "react"

/* ---------- TYPES ---------- */

type Chat = {
  id: string
  name: string
}

type Project = {
  id: string
  name: string
  chats: Chat[]
}

/* ---------- COMPONENT ---------- */

export function Sidebar() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [menuId, setMenuId] = useState<string | null>(null)

  const [newChatText, setNewChatText] = useState("")
  const [showNewChatInput, setShowNewChatInput] = useState(false)

  const [chats, setChats] = useState<Chat[]>([
    { id: "c1", name: "Drag and Drop Sidebar" },
    { id: "c2", name: "Air Quality Breakdown" },
  ])

  const [projects, setProjects] = useState<Project[]>([
    { id: "p1", name: "drop 1", chats: [] },
    { id: "p2", name: "drag and drop", chats: [] },
  ])

  /* ---------- CREATE ---------- */

  function createChat() {
    if (!newChatText.trim()) return
    setChats(prev => [
      ...prev,
      { id: crypto.randomUUID(), name: newChatText },
    ])
    setNewChatText("")
    setShowNewChatInput(false)
  }

  function createProject() {
    const name = prompt("Project name")
    if (!name) return
    setProjects(prev => [
      ...prev,
      { id: crypto.randomUUID(), name, chats: [] },
    ])
  }

  /* ---------- RENAME / DELETE ---------- */

  function rename(id: string) {
    const name = prompt("Rename")
    if (!name) return

    setChats(c => c.map(i => (i.id === id ? { ...i, name } : i)))
    setProjects(p =>
      p.map(f =>
        f.id === id
          ? { ...f, name }
          : {
              ...f,
              chats: f.chats.map(c =>
                c.id === id ? { ...c, name } : c
              ),
            }
      )
    )
  }

  function remove(id: string) {
    setChats(c => c.filter(i => i.id !== id))
    setProjects(p =>
      p
        .filter(f => f.id !== id)
        .map(f => ({
          ...f,
          chats: f.chats.filter(c => c.id !== id),
        }))
    )
  }

  /* ---------- DRAG HANDLERS ---------- */

  function onDragStartChat(
    e: React.DragEvent,
    chat: Chat,
    from: string
  ) {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({ type: "chat", chat, from })
    )
  }

  function onDragStartProject(
    e: React.DragEvent,
    projectId: string
  ) {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({ type: "project", projectId })
    )
  }

  function onDropToRoot(e: React.DragEvent) {
    const data = JSON.parse(
      e.dataTransfer.getData("application/json")
    )
    if (data.type !== "chat") return

    setProjects(p =>
      p.map(f =>
        f.id === data.from
          ? {
              ...f,
              chats: f.chats.filter(
                c => c.id !== data.chat.id
              ),
            }
          : f
      )
    )

    setChats(prev => [...prev, data.chat])
  }

  function onDropToProject(
    e: React.DragEvent,
    projectId: string
  ) {
    const data = JSON.parse(
      e.dataTransfer.getData("application/json")
    )
    if (data.type !== "chat") return

    if (data.from === "root") {
      setChats(prev =>
        prev.filter(c => c.id !== data.chat.id)
      )
    } else {
      setProjects(p =>
        p.map(f =>
          f.id === data.from
            ? {
                ...f,
                chats: f.chats.filter(
                  c => c.id !== data.chat.id
                ),
              }
            : f
        )
      )
    }

    setProjects(p =>
      p.map(f =>
        f.id === projectId
          ? {
              ...f,
              chats: [...f.chats, data.chat],
            }
          : f
      )
    )
  }

  /* ---------- CAPSULE ---------- */

  function Capsule({
    id,
    icon,
    label,
    draggable,
    onDragStart,
  }: {
    id: string
    icon: string
    label: string
    draggable?: boolean
    onDragStart?: (e: React.DragEvent) => void
  }) {
    const active = selectedId === id

    return (
      <div
        draggable={draggable}
        onDragStart={onDragStart}
        onClick={() => setSelectedId(id)}
        className={`relative group flex items-center justify-between gap-2 rounded-full px-3 py-2 text-sm cursor-pointer select-none
          ${
            active
              ? "bg-neutral-700"
              : "hover:bg-neutral-800"
          }
        `}
      >
        <div className="flex items-center gap-2 truncate pointer-events-none">
          <span>{icon}</span>
          <span className="truncate">{label}</span>
        </div>

        <button
          onClick={e => {
            e.stopPropagation()
            setMenuId(id)
          }}
          className="opacity-0 group-hover:opacity-100"
        >
          ⋯
        </button>

        {menuId === id && (
          <div
            onMouseLeave={() => setMenuId(null)}
            className="absolute right-2 top-10 z-50 w-28 rounded-md bg-neutral-800 border border-neutral-700"
          >
            <button
              onClick={() => rename(id)}
              className="block w-full px-3 py-2 hover:bg-neutral-700"
            >
              Rename
            </button>
            <button
              onClick={() => remove(id)}
              className="block w-full px-3 py-2 text-red-400 hover:bg-neutral-700"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    )
  }

  /* ---------- UI ---------- */

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-neutral-900 border-r border-neutral-800 px-3 py-4 space-y-6">
      {/* UI unchanged */}
    </aside>
  )
}
