"use client"

import { useState, useEffect } from "react"
import {
  Menu,
  X,
  Share2,
  Download,
  MoreHorizontal,
  Star,
  Clock,
  Users,
  Lock,
  Globe,
  Copy,
  ExternalLink,
} from "lucide-react"
import "./Header.css"

const Header = ({ document, onUpdateDocument, onToggleSidebar, sidebarOpen }) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [title, setTitle] = useState(document?.title || "")
  const [showShareMenu, setShowShareMenu] = useState(false)
  const [showMoreMenu, setShowMoreMenu] = useState(false)

  useEffect(() => {
    setTitle(document?.title || "")
  }, [document?.title])

  const handleTitleSubmit = () => {
    if (title.trim() && document) {
      onUpdateDocument(document.id, { title: title.trim() })
    } else {
      setTitle(document?.title || "")
    }
    setIsEditingTitle(false)
  }

  const handleTitleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleTitleSubmit()
    } else if (e.key === "Escape") {
      setTitle(document?.title || "")
      setIsEditingTitle(false)
    }
  }

  const handleShare = (type) => {
    // Mock share functionality
    switch (type) {
      case "copy":
        navigator.clipboard.writeText(window.location.href)
        alert("Link copied to clipboard!")
        break
      case "public":
        alert("Document made public (demo)")
        break
      case "private":
        alert("Document made private (demo)")
        break
      default:
        break
    }
    setShowShareMenu(false)
  }

  const handleExport = (format) => {
    // Mock export functionality
    alert(`Exporting as ${format} (demo)`)
    setShowMoreMenu(false)
  }

  const formatLastUpdated = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = (now - date) / (1000 * 60)

    if (diffInMinutes < 1) {
      return "Just now"
    } else if (diffInMinutes < 60) {
      return `${Math.floor(diffInMinutes)}m ago`
    } else if (diffInMinutes < 24 * 60) {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <header className="header">
      <div className="header-left">
        <button onClick={onToggleSidebar} className="sidebar-toggle" title="Toggle sidebar">
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="document-info">
          {isEditingTitle ? (
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={handleTitleKeyDown}
              className="title-input"
              autoFocus
            />
          ) : (
            <h1 className="document-title" onClick={() => setIsEditingTitle(true)} title="Click to edit title">
              {document?.title || "Untitled"}
            </h1>
          )}

          {document?.updatedAt && (
            <div className="document-meta">
              <Clock size={12} />
              <span>Edited {formatLastUpdated(document.updatedAt)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <div className="header-actions">
          <button className="action-button" title="Add to favorites">
            <Star size={16} />
          </button>

          <div className="share-container">
            <button
              onClick={() => setShowShareMenu(!showShareMenu)}
              className="action-button primary"
              title="Share document"
            >
              <Share2 size={16} />
              <span>Share</span>
            </button>

            {showShareMenu && (
              <div className="dropdown-menu share-menu">
                <div className="menu-header">
                  <h4>Share this document</h4>
                  <p>Choose how others can access this document</p>
                </div>

                <div className="share-options">
                  <button onClick={() => handleShare("copy")} className="share-option">
                    <Copy size={16} />
                    <div className="option-content">
                      <span className="option-title">Copy link</span>
                      <span className="option-description">Anyone with the link can view</span>
                    </div>
                  </button>

                  <button onClick={() => handleShare("public")} className="share-option">
                    <Globe size={16} />
                    <div className="option-content">
                      <span className="option-title">Make public</span>
                      <span className="option-description">Publish to the web</span>
                    </div>
                  </button>

                  <button onClick={() => handleShare("private")} className="share-option">
                    <Lock size={16} />
                    <div className="option-content">
                      <span className="option-title">Keep private</span>
                      <span className="option-description">Only you can access</span>
                    </div>
                  </button>
                </div>

                <div className="menu-footer">
                  <div className="collaborators">
                    <Users size={14} />
                    <span>0 collaborators</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="more-container">
            <button onClick={() => setShowMoreMenu(!showMoreMenu)} className="action-button" title="More options">
              <MoreHorizontal size={16} />
            </button>

            {showMoreMenu && (
              <div className="dropdown-menu more-menu">
                <button onClick={() => handleExport("PDF")} className="menu-item">
                  <Download size={16} />
                  Export as PDF
                </button>
                <button onClick={() => handleExport("Markdown")} className="menu-item">
                  <Download size={16} />
                  Export as Markdown
                </button>
                <button onClick={() => handleExport("HTML")} className="menu-item">
                  <ExternalLink size={16} />
                  Export as HTML
                </button>
                <div className="menu-separator" />
                <button className="menu-item">
                  <Clock size={16} />
                  Version history
                </button>
                <button className="menu-item">
                  <Users size={16} />
                  Manage access
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
