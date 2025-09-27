"use client"

import { useState, useEffect } from "react"
import { useDocuments } from "./hooks/useDocuments"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import Editor from "./components/Editor"
import "./App.css"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const {
    documents,
    activeDocumentId,
    setActiveDocumentId,
    createDocument,
    updateDocument,
    deleteDocument,
    duplicateDocument,
    searchDocuments,
    getActiveDocument,
  } = useDocuments()

  const activeDocument = getActiveDocument()

  // Handle responsive sidebar behavior
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false)
      } else {
        setSidebarOpen(true)
      }
    }

    // Set initial state
    handleResize()

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Close sidebar on mobile when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (window.innerWidth <= 768 && sidebarOpen) {
        const sidebar = document.querySelector(".sidebar")
        const sidebarToggle = document.querySelector(".sidebar-toggle")

        if (sidebar && !sidebar.contains(event.target) && sidebarToggle && !sidebarToggle.contains(event.target)) {
          setSidebarOpen(false)
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [sidebarOpen])

  return (
    <div className="app">
      <Header
        document={activeDocument}
        onUpdateDocument={updateDocument}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />

      <div className="app-body">
        <Sidebar
          documents={documents}
          activeDocumentId={activeDocumentId}
          onSelectDocument={setActiveDocumentId}
          onCreateDocument={createDocument}
          onDeleteDocument={deleteDocument}
          onDuplicateDocument={duplicateDocument}
          onUpdateDocument={updateDocument}
          searchDocuments={searchDocuments}
          isOpen={sidebarOpen}
        />

        <main className="main-content">
          {activeDocument && <Editor document={activeDocument} onUpdateDocument={updateDocument} />}
        </main>
      </div>
    </div>
  )
}

export default App
