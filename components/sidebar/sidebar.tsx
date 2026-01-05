"use client"

import React, { useState } from "react"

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

/* ---------- ID GENERATOR ---------- */

function generateId() {
  return Math.random().toString(36).slice(2, 10)
}

/* ---------- CAPSULE ---------- */

type CapsuleProps = {
  icon: string
  label: string
  draggable?: boolean
  onDragStart?: (e: React.DragEvent) => void
  isSelected: boolean
  onClick: () => void
  isMenuOpen: boolean
  onMenuOpen: () => void
  onMenuClose: () => void
  onRename: () => void
  onRemove: () => void
}

function Capsule({
  icon,
  label,
  draggable = false,
  onDragStart,
  isSelected,
  onClick,
  isMenuOpen,
  onMenuOpen,
  onMenuClose,
  onRename,
  onRemove,
}: CapsuleProps) {
  return (
    <div
      draggable={draggable}
      onDragStart={draggable ? onDragStart : undefined}
      onClick={onClick}
      className={`relative group flex items-center justify-between gap-2 rounded-full px-3 py-2 text-sm cursor-pointer select-none
        ${isSelected ? "bg-neutral-700" : "hover:bg-neutral-800"}
      `}
    >
      <div className="flex items-center gap-2 truncate pointer-events-none">
        <span>{icon}</span>
        <span className="truncate">{label}</span>
      </div>

      <button
        onClick={e => {
          e.stopPropagation()
          onMenuOpen()
        }}
        className="opacity-0 group-hover:opacity-100"
      >
        ⋯
      </button>

      {isMenuOpen && (
        <div
          onMouseLeave={onMenuClose}
          className="absolute right-2 top-10 z-50 w-28 rounded-md bg-neutral-800 border border-neutral-700"
        >
          <button
            onClick={onRename}
            className="block w-full px-3 py-2 hover:bg-neutral-700"
          >
            Rename
          </button>
          <button
            onClick={onRemove}
            className="block w-full px-3 py-2 text-red-400 hover:bg-neutral-700"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------- SIDEBAR ---------- */

export function Sidebar() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [menuId, setMenuId] = useState<string | null>(null)

  const [newChatText, setNewChatText] = useState("")
  const [showNewChatInput, setShowNewChatInput] = useState(false)

  const [chats, setChats] = useState<Chat[]>([
    { id: "c1", name: "Drag and Drop Sidebar" },
    { id: "c2", name: "Air Quality Breakdown" },
    { id: "c3", name: "Best AI tools" },
    { id: "c4", name: "REST vs GraphQL" },
    { id: "c5", name: "Programming languages" },
    { id: "c6", name: "Operating systems memory management" },
    { id: "c7", name: "Explain Containerization" },
    { id: "c8", name: "What happens when you type in a browser" },
    { id: "c9", name: "Docker vs virtual machines explained" },
    { id: "c10", name: "Why is Python so popular in AI?" },
    ])

  const [projects, setProjects] = useState<Project[]>([
    { id: "p1", name: "drop 1", chats: [] },
    { id: "p2", name: "drag and drop", chats: [] },
    { id: "p3", name: "containerization", chats: [] },
    { id: "p4", name: "programming languages", chats: [] },
    { id: "p5", name: "operating systems", chats: [] },
    { id: "p6", name: "docker", chats: [] },
  ])

  /* ---------- CREATE ---------- */

  function createChat() {
    if (!newChatText.trim()) return
    setChats(prev => [...prev, { id: generateId(), name: newChatText }])
    setNewChatText("")
    setShowNewChatInput(false)
  }

  function createProject() {
    const name = prompt("Project name")
    if (!name) return
    setProjects(prev => [...prev, { id: generateId(), name, chats: [] }])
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
          : { ...f, chats: f.chats.map(c => (c.id === id ? { ...c, name } : c)) }
      )
    )
  }

  function remove(id: string) {
    setChats(c => c.filter(i => i.id !== id))
    setProjects(p =>
      p
        .filter(f => f.id !== id)
        .map(f => ({ ...f, chats: f.chats.filter(c => c.id !== id) }))
    )
  }

  /* ---------- DRAG ---------- */

  function onDragStartChat(e: React.DragEvent, chat: Chat, from: string) {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({ type: "chat", chat, from })
    )
  }

  function onDropToRoot(e: React.DragEvent) {
    const text = e.dataTransfer.getData("application/json")
    if (!text) return
    const data = JSON.parse(text)
    if (data.type !== "chat") return

    if (data.from === "root") return

    if (data.from !== "root") {
      setProjects(p =>
        p.map(f =>
          f.id === data.from
            ? { ...f, chats: f.chats.filter(c => c.id !== data.chat.id) }
            : f
        )
      )
    }

    setChats(prev => [...prev, data.chat])
  }

  function onDropToProject(e: React.DragEvent, projectId: string) {
    const text = e.dataTransfer.getData("application/json")
    if (!text) return
    const data = JSON.parse(text)
    if (data.type !== "chat") return

    if (data.from === projectId) return

    if (data.from === "root") {
      setChats(prev => prev.filter(c => c.id !== data.chat.id))
    } else {
      setProjects(p =>
        p.map(f =>
          f.id === data.from
            ? { ...f, chats: f.chats.filter(c => c.id !== data.chat.id) }
            : f
        )
      )
    }

    setProjects(p =>
      p.map(f =>
        f.id === projectId
          ? { ...f, chats: [...f.chats, data.chat] }
          : f
      )
    )
  }

  /* ---------- UI ---------- */

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-neutral-900 border-r border-neutral-800 overflow-y-auto">
      <div className="px-3 py-4 space-y-6">

        {/* NEW CHAT */}
        <section onDragOver={e => e.preventDefault()} onDrop={onDropToRoot} className="space-y-2">
          <div className="flex justify-between">
            <h3 className="text-xs uppercase text-neutral-400">New chat</h3>
            <button onClick={() => setShowNewChatInput(true)}>+</button>
          </div>

          {showNewChatInput && (
      <input
  autoFocus
  aria-label="New chat name"
  value={newChatText}
  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
    setNewChatText(e.target.value)
  }
  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") createChat()
  }}
  className="w-full rounded-full px-3 py-1 bg-neutral-800"
/>

          )}


          {chats.map(chat => (
            <Capsule
              key={chat.id}
              icon="💬"
              label={chat.name}
              draggable
              onDragStart={e => onDragStartChat(e, chat, "root")}
              isSelected={selectedId === chat.id}
              onClick={() => setSelectedId(chat.id)}
              isMenuOpen={menuId === chat.id}
              onMenuOpen={() => setMenuId(chat.id)}
              onMenuClose={() => setMenuId(null)}
              onRename={() => rename(chat.id)}
              onRemove={() => remove(chat.id)}
            />
          ))}
        </section>

        {/* PROJECTS */}
        <section className="space-y-2">
          <div className="flex justify-between">
            <h3 className="text-xs uppercase text-neutral-400">Projects</h3>
            <button onClick={createProject}>📁 +</button>
          </div>

          {projects.map(project => (
            <div
              key={project.id}
              onDragOver={e => e.preventDefault()}
              onDrop={e => onDropToProject(e, project.id)}
            >
              <Capsule
                icon="📁"
                label={project.name}
                isSelected={selectedId === project.id}
                onClick={() => setSelectedId(project.id)}
                isMenuOpen={menuId === project.id}
                onMenuOpen={() => setMenuId(project.id)}
                onMenuClose={() => setMenuId(null)}
                onRename={() => rename(project.id)}
                onRemove={() => remove(project.id)}
              />

              <div className="ml-6 space-y-1">
                {project.chats.map(chat => (
                  <Capsule
                    key={chat.id}
                    icon="💬"
                    label={chat.name}
                    draggable
                    onDragStart={e => onDragStartChat(e, chat, project.id)}
                    isSelected={selectedId === chat.id}
                    onClick={() => setSelectedId(chat.id)}
                    isMenuOpen={menuId === chat.id}
                    onMenuOpen={() => setMenuId(chat.id)}
                    onMenuClose={() => setMenuId(null)}
                    onRename={() => rename(chat.id)}
                    onRemove={() => remove(chat.id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>

      </div>
    </aside>
  )
}