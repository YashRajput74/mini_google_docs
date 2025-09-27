"use client"

import { useState, useEffect } from "react"
import { FileText, Settings, User, HelpCircle } from "lucide-react"
import DocumentManager from "./DocumentManager"
import MobileMenu from "./MobileMenu"
import "./Sidebar.css"

const Sidebar = ({
  documents,
  activeDocumentId,
  onSelectDocument,
  onCreateDocument,
  onDeleteDocument,
  onDuplicateDocument,
  onUpdateDocument,
  searchDocuments,
  isOpen,
}) => {
  const [activeTab, setActiveTab] = useState("documents")
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const tabs = [
    {
      id: "documents",
      label: "Documents",
      icon: FileText,
      content: (
        <DocumentManager
          documents={documents}
          activeDocumentId={activeDocumentId}
          onSelectDocument={onSelectDocument}
          onCreateDocument={onCreateDocument}
          onDeleteDocument={onDeleteDocument}
          onDuplicateDocument={onDuplicateDocument}
          onUpdateDocument={onUpdateDocument}
          searchDocuments={searchDocuments}
        />
      ),
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      content: <SettingsPanel />,
    },
  ]

  const activeTabData = tabs.find((tab) => tab.id === activeTab)

  // Mobile view
  if (isMobile) {
    return (
      <MobileMenu isOpen={isOpen} onClose={() => {}} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTabData?.content}
      </MobileMenu>
    )
  }

  // Desktop view
  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"} animate-slideInFromLeft`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <FileText size={20} />
          </div>
          <span className="brand-text">NotionClone</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`nav-item ${activeTab === tab.id ? "active" : ""}`}
              title={tab.label}
            >
              <Icon size={18} />
              <span className="nav-label">{tab.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="sidebar-content">{activeTabData?.content}</div>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">
            <User size={16} />
          </div>
          <div className="user-details">
            <span className="user-name">Guest User</span>
            <span className="user-status">Free Plan</span>
          </div>
        </div>
        <button className="help-button" title="Help & Support">
          <HelpCircle size={16} />
        </button>
      </div>
    </aside>
  )
}

// Settings Panel Component
const SettingsPanel = () => {
  const [theme, setTheme] = useState("dark")
  const [autoSave, setAutoSave] = useState(true)
  const [fontSize, setFontSize] = useState("medium")

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <h3>Settings</h3>
      </div>

      <div className="settings-content">
        <div className="setting-group">
          <label className="setting-label">Theme</label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="setting-select"
            disabled // Dark theme only for now
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="auto">Auto</option>
          </select>
        </div>

        <div className="setting-group">
          <label className="setting-label">Font Size</label>
          <select value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="setting-select">
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>

        <div className="setting-group">
          <label className="setting-checkbox">
            <input type="checkbox" checked={autoSave} onChange={(e) => setAutoSave(e.target.checked)} />
            <span className="checkbox-label">Auto-save documents</span>
          </label>
        </div>

        <div className="setting-group">
          <label className="setting-label">Storage</label>
          <div className="storage-info">
            <div className="storage-bar">
              <div className="storage-used" style={{ width: "25%" }}></div>
            </div>
            <span className="storage-text">2.5 MB of 10 MB used</span>
          </div>
        </div>

        <div className="setting-group">
          <button className="setting-button danger">Clear All Documents</button>
          <p className="setting-description">
            This will permanently delete all your documents. This action cannot be undone.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
