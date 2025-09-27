"use client"

import { useState } from "react"
import { Search, Plus, MoreHorizontal, Copy, Trash2, Edit3 } from "lucide-react"
import "./DocumentManager.css"

const DocumentManager = ({
  documents,
  activeDocumentId,
  onSelectDocument,
  onCreateDocument,
  onDeleteDocument,
  onDuplicateDocument,
  onUpdateDocument,
  searchDocuments,
}) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [showDropdown, setShowDropdown] = useState(null)
  const [editingTitle, setEditingTitle] = useState(null)
  const [editTitle, setEditTitle] = useState("")

  const filteredDocuments = searchQuery ? searchDocuments(searchQuery) : documents

  const handleCreateDocument = () => {
    onCreateDocument()
    setSearchQuery("") // Clear search when creating new document
  }

  const handleDeleteDocument = (e, docId) => {
    e.stopPropagation()
    if (window.confirm("Are you sure you want to delete this document?")) {
      onDeleteDocument(docId)
    }
    setShowDropdown(null)
  }

  const handleDuplicateDocument = (e, docId) => {
    e.stopPropagation()
    onDuplicateDocument(docId)
    setShowDropdown(null)
  }

  const startEditingTitle = (e, doc) => {
    e.stopPropagation()
    setEditingTitle(doc.id)
    setEditTitle(doc.title)
    setShowDropdown(null)
  }

  const saveTitle = (docId) => {
    if (editTitle.trim()) {
      onUpdateDocument(docId, { title: editTitle.trim() })
    }
    setEditingTitle(null)
    setEditTitle("")
  }

  const cancelEditing = () => {
    setEditingTitle(null)
    setEditTitle("")
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return "Just now"
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else if (diffInHours < 24 * 7) {
      return `${Math.floor(diffInHours / 24)}d ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  const getPreviewText = (content) => {
    // Remove HTML tags and get first 100 characters
    const text = content.replace(/<[^>]*>/g, "").trim()
    return text.length > 100 ? text.substring(0, 100) + "..." : text
  }

  return (
    <div className="document-manager">
      <div className="document-manager-header">
        <div className="search-container">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        <button onClick={handleCreateDocument} className="create-button" title="Create new document">
          <Plus size={16} />
        </button>
      </div>

      <div className="documents-list">
        {filteredDocuments.length === 0 ? (
          <div className="empty-state">
            <p>No documents found</p>
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="clear-search">
                Clear search
              </button>
            )}
          </div>
        ) : (
          filteredDocuments.map((doc) => (
            <div
              key={doc.id}
              className={`document-item ${doc.id === activeDocumentId ? "active" : ""}`}
              onClick={() => onSelectDocument(doc.id)}
            >
              <div className="document-content">
                {editingTitle === doc.id ? (
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onBlur={() => saveTitle(doc.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        saveTitle(doc.id)
                      } else if (e.key === "Escape") {
                        cancelEditing()
                      }
                    }}
                    className="title-input"
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <>
                    <h3 className="document-title">{doc.title}</h3>
                    <p className="document-preview">{getPreviewText(doc.content)}</p>
                    <span className="document-date">{formatDate(doc.updatedAt)}</span>
                  </>
                )}
              </div>

              <div className="document-actions">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowDropdown(showDropdown === doc.id ? null : doc.id)
                  }}
                  className="action-button"
                  title="More actions"
                >
                  <MoreHorizontal size={16} />
                </button>

                {showDropdown === doc.id && (
                  <div className="dropdown-menu">
                    <button onClick={(e) => startEditingTitle(e, doc)} className="dropdown-item">
                      <Edit3 size={14} />
                      Rename
                    </button>
                    <button onClick={(e) => handleDuplicateDocument(e, doc.id)} className="dropdown-item">
                      <Copy size={14} />
                      Duplicate
                    </button>
                    <button
                      onClick={(e) => handleDeleteDocument(e, doc.id)}
                      className="dropdown-item danger"
                      disabled={documents.length <= 1}
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default DocumentManager
