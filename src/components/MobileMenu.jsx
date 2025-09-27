"use client"

import { useEffect } from "react"
import { X, FileText, Settings, User, HelpCircle } from "lucide-react"
import "./MobileMenu.css"

const MobileMenu = ({ isOpen, onClose, activeTab, onTabChange, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const tabs = [
    { id: "documents", label: "Documents", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  if (!isOpen) return null

  return (
    <div className="mobile-menu-overlay animate-fadeIn">
      <div className="mobile-menu animate-slideInFromLeft">
        <div className="mobile-menu-header">
          <div className="mobile-brand">
            <FileText size={24} />
            <span>NotionClone</span>
          </div>
          <button onClick={onClose} className="close-button">
            <X size={20} />
          </button>
        </div>

        <div className="mobile-menu-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`mobile-tab ${activeTab === tab.id ? "active" : ""}`}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="mobile-menu-content">{children}</div>

        <div className="mobile-menu-footer">
          <div className="mobile-user-info">
            <User size={16} />
            <span>Guest User</span>
          </div>
          <button className="mobile-help-button">
            <HelpCircle size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
