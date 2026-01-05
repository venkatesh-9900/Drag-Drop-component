// import { useState } from "react"

// /* -------------------- TYPES -------------------- */
// type Item = { id: string; name: string }
// type Section = "new" | "project" | "chat"

// /* -------------------- CAPSULE -------------------- */
// type CapsuleProps = {
//   id: string
//   label: string
//   section: Section
//   onDragStartItem: (id: string, from: Section) => void
//   onMenuOpen: (id: string) => void
// }

// function Capsule({ id, label, section, onDragStartItem, onMenuOpen }: CapsuleProps) {
//   return (
//     <div
//       draggable
//       onDragStart={() => onDragStartItem(id, section)}
//       className="group flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-neutral-800 cursor-pointer"
//     >
//       <span className="truncate">{label}</span>
//       <button
//         onClick={(e) => {
//           e.stopPropagation()
//           onMenuOpen(id)
//         }}
//         className="opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-white"
//       >
//         •••
//       </button>
//     </div>
//   )
// }

// /* -------------------- SAFE ID -------------------- */
// const uid = () => Math.random().toString(36).slice(2, 11)

// export default function Sidebar() {
//   /* -------------------- STATE -------------------- */
//   const [newChats, setNewChats] = useState<Item[]>([
//     { id: "n1", name: "Draft chat" },
//     { id: "n2", name: "Temp idea" },
//   ])

//   const [projects, setProjects] = useState<Item[]>([
//     { id: "p1", name: "drop 1" },
//     { id: "p2", name: "drag and drop" },
//   ])

//   const [chats, setChats] = useState<Item[]>([
//     { id: "c1", name: "Drag and Drop Sidebar" },
//     { id: "c2", name: "Air Quality Breakdown" },
//     { id: "c3", name: "Best AI tools" },
//     { id: "c4", name: "Best programming language" },
//     { id: "c5", name: "Difference between REST and GraphQL" },
//     { id: "c6", name: "How operating systems manage memory" },
//     { id: "c7", name: "What happens when you type in a browser" },
//     { id: "c8", name: "Docker vs virtual machines explained" },
//     { id: "c9", name: "Why is Python so popular in AI?" },
//     { id: "c10", name: "How does Git really work under the hood" },
//   ])

//   const [dragItem, setDragItem] = useState<{
//     id: string
//     from: Section
//   } | null>(null)

//   const [menuOpenId, setMenuOpenId] = useState<string | null>(null)

//   /* -------------------- HELPERS -------------------- */
//   const removeFromSection = (id: string, from: Section) => {
//     if (from === "new") setNewChats(p => p.filter(i => i.id !== id))
//     if (from === "project") setProjects(p => p.filter(i => i.id !== id))
//     if (from === "chat") setChats(p => p.filter(i => i.id !== id))
//   }

//   // ✅ FIXED: prevents duplication
//   const addToSection = (item: Item, to: Section) => {
//     if (to === "new") {
//       setNewChats(p => (p.some(i => i.id === item.id) ? p : [...p, item]))
//     }
//     if (to === "project") {
//       setProjects(p => (p.some(i => i.id === item.id) ? p : [...p, item]))
//     }
//     if (to === "chat") {
//       setChats(p => (p.some(i => i.id === item.id) ? p : [...p, item]))
//     }
//   }

//   /* -------------------- DRAG -------------------- */
//   const onDragStartItem = (id: string, from: Section) => {
//     setDragItem({ id, from })
//   }

//   const onDropSection = (to: Section) => {
//     if (!dragItem) return

//     const all = [...newChats, ...projects, ...chats]
//     const item = all.find(i => i.id === dragItem.id)
//     if (!item) return

//     removeFromSection(item.id, dragItem.from)
//     addToSection({ id: item.id, name: item.name }, to)

//     setDragItem(null)
//   }

//   /* -------------------- MENU -------------------- */
//   const openMenu = (id: string) => setMenuOpenId(id)
//   const closeMenu = () => setMenuOpenId(null)

//   const renameItem = (id: string) => {
//     const name = prompt("Rename")
//     if (!name) return

//     setNewChats(p => p.map(i => (i.id === id ? { ...i, name } : i)))
//     setProjects(p => p.map(i => (i.id === id ? { ...i, name } : i)))
//     setChats(p => p.map(i => (i.id === id ? { ...i, name } : i)))

//     closeMenu()
//   }

//   const deleteItem = (id: string) => {
//     setNewChats(p => p.filter(i => i.id !== id))
//     setProjects(p => p.filter(i => i.id !== id))
//     setChats(p => p.filter(i => i.id !== id))
//     closeMenu()
//   }

//   /* -------------------- ADDERS -------------------- */
//   const addNewChat = () => {
//     setNewChats(p => [...p, { id: uid(), name: "New chat" }])
//   }

//   const addProject = () => {
//     setProjects(p => [...p, { id: uid(), name: "New project" }])
//   }

//   /* -------------------- UI -------------------- */
//   return (
//     <aside className="w-64 h-screen bg-neutral-950 text-white p-3 overflow-y-auto">
//       {/* NEW CHAT */}
//       <section onDragOver={e => e.preventDefault()} onDrop={() => onDropSection("new")}>
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-xs text-neutral-400">New chat</span>
//           <button onClick={addNewChat}>＋</button>
//         </div>

//         {newChats.map(chat => (
//           <div key={`new-${chat.id}`} className="relative">
//             <Capsule
//               id={chat.id}
//               label={chat.name}
//               section="new"
//               onDragStartItem={onDragStartItem}
//               onMenuOpen={openMenu}
//             />
//             {menuOpenId === chat.id && (
//               <Menu
//                 onRename={() => renameItem(chat.id)}
//                 onDelete={() => deleteItem(chat.id)}
//                 onClose={closeMenu}
//               />
//             )}
//           </div>
//         ))}
//       </section>

//       {/* PROJECTS */}
//       <section className="mt-6" onDragOver={e => e.preventDefault()} onDrop={() => onDropSection("project")}>
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-xs text-neutral-400">Projects</span>
//           <button onClick={addProject}>📁</button>
//         </div>

//         {projects.map(p => (
//           <div key={`project-${p.id}`} className="relative">
//             <Capsule
//               id={p.id}
//               label={p.name}
//               section="project"
//               onDragStartItem={onDragStartItem}
//               onMenuOpen={openMenu}
//             />
//             {menuOpenId === p.id && (
//               <Menu
//                 onRename={() => renameItem(p.id)}
//                 onDelete={() => deleteItem(p.id)}
//                 onClose={closeMenu}
//               />
//             )}
//           </div>
//         ))}
//       </section>

//       {/* YOUR CHATS */}
//       <section className="mt-6" onDragOver={e => e.preventDefault()} onDrop={() => onDropSection("chat")}>
//         <span className="text-xs text-neutral-400">Your chats</span>

//         {chats.map(chat => (
//           <div key={`chat-${chat.id}`} className="relative">
//             <Capsule
//               id={chat.id}
//               label={chat.name}
//               section="chat"
//               onDragStartItem={onDragStartItem}
//               onMenuOpen={openMenu}
//             />
//             {menuOpenId === chat.id && (
//               <Menu
//                 onRename={() => renameItem(chat.id)}
//                 onDelete={() => deleteItem(chat.id)}
//                 onClose={closeMenu}
//               />
//             )}
//           </div>
//         ))}
//       </section>
//     </aside>
//   )
// }

// /* -------------------- MENU -------------------- */
// function Menu({
//   onRename,
//   onDelete,
//   onClose,
// }: {
//   onRename: () => void
//   onDelete: () => void
//   onClose: () => void
// }) {
//   return (
//     <div
//       onMouseLeave={onClose}
//       className="absolute right-2 top-8 bg-neutral-800 rounded-md text-sm shadow-lg z-50"
//     >
//       <button onClick={onRename} className="block px-3 py-1 hover:bg-neutral-700">
//         Rename
//       </button>
//       <button onClick={onDelete} className="block px-3 py-1 hover:bg-neutral-700">
//         Delete
//       </button>
//     </div>
//   )
// }