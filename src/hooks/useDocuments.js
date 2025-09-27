"use client"

import { useState, useEffect } from "react"

const STORAGE_KEY = "notion-clone-documents"

const defaultDocument = {
  id: "1",
  title: "Welcome to NotionClone",
  content: `<h1>Welcome to NotionClone</h1>
<p>This is your personal document editor inspired by Notion. Here's what you can do:</p>
<h2>Rich Text Editing</h2>
<ul>
<li><strong>Bold</strong>, <em>italic</em>, and <s>strikethrough</s> text</li>
<li>Multiple heading levels</li>
<li>Bullet and numbered lists</li>
<li>Blockquotes for important information</li>
<li><code>Inline code</code> and code blocks</li>
</ul>
<h2>Document Management</h2>
<ul>
<li>Create new documents</li>
<li>Auto-save as you type</li>
<li>Organize with the sidebar</li>
<li>Search through your documents</li>
</ul>
<blockquote>
<p>Start writing your ideas and watch them come to life!</p>
</blockquote>
<p>Click the + button in the sidebar to create your first document.</p>`,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export const useDocuments = () => {
  const [documents, setDocuments] = useState([defaultDocument])
  const [activeDocumentId, setActiveDocumentId] = useState("1")

  // Load documents from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsedDocuments = JSON.parse(stored)
        if (Array.isArray(parsedDocuments) && parsedDocuments.length > 0) {
          setDocuments(parsedDocuments)
          // Set active document to the first one if current active doesn't exist
          const activeExists = parsedDocuments.some((doc) => doc.id === activeDocumentId)
          if (!activeExists) {
            setActiveDocumentId(parsedDocuments[0].id)
          }
        }
      }
    } catch (error) {
      console.error("Failed to load documents from localStorage:", error)
    }
  }, [])

  // Save documents to localStorage whenever documents change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(documents))
    } catch (error) {
      console.error("Failed to save documents to localStorage:", error)
    }
  }, [documents])

  const createDocument = (title = "Untitled") => {
    const newDoc = {
      id: Date.now().toString(),
      title,
      content: "<p>Start writing...</p>",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setDocuments((prev) => [newDoc, ...prev])
    setActiveDocumentId(newDoc.id)
    return newDoc
  }

  const updateDocument = (id, updates) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, ...updates, updatedAt: new Date().toISOString() } : doc)),
    )
  }

  const deleteDocument = (id) => {
    if (documents.length <= 1) return false // Keep at least one document

    setDocuments((prev) => prev.filter((doc) => doc.id !== id))

    if (activeDocumentId === id) {
      const remainingDocs = documents.filter((doc) => doc.id !== id)
      setActiveDocumentId(remainingDocs[0]?.id || "")
    }
    return true
  }

  const duplicateDocument = (id) => {
    const docToDuplicate = documents.find((doc) => doc.id === id)
    if (!docToDuplicate) return null

    const newDoc = {
      ...docToDuplicate,
      id: Date.now().toString(),
      title: `${docToDuplicate.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setDocuments((prev) => [newDoc, ...prev])
    setActiveDocumentId(newDoc.id)
    return newDoc
  }

  const searchDocuments = (query) => {
    if (!query.trim()) return documents

    const lowercaseQuery = query.toLowerCase()
    return documents.filter(
      (doc) => doc.title.toLowerCase().includes(lowercaseQuery) || doc.content.toLowerCase().includes(lowercaseQuery),
    )
  }

  const getActiveDocument = () => {
    return documents.find((doc) => doc.id === activeDocumentId) || documents[0]
  }

  const reorderDocuments = (fromIndex, toIndex) => {
    setDocuments((prev) => {
      const newDocs = [...prev]
      const [removed] = newDocs.splice(fromIndex, 1)
      newDocs.splice(toIndex, 0, removed)
      return newDocs
    })
  }

  return {
    documents,
    activeDocumentId,
    setActiveDocumentId,
    createDocument,
    updateDocument,
    deleteDocument,
    duplicateDocument,
    searchDocuments,
    getActiveDocument,
    reorderDocuments,
  }
}
