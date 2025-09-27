"use client"

import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  ImageIcon,
  Minus,
  Columns
} from "lucide-react"
import { useState } from "react"
import "./EditorToolbar.css"

const EditorToolbar = ({ editor }) => {
  const [showLinkInput, setShowLinkInput] = useState(false)
  const [linkUrl, setLinkUrl] = useState("")

  if (!editor) return null

  const addImage = () => {
    const url = window.prompt("Enter image URL:")
    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }

  const setLink = () => {
    if (showLinkInput) {
      if (linkUrl) {
        editor.chain().focus().setLink({ href: linkUrl }).run()
      }
      setShowLinkInput(false)
      setLinkUrl("")
    } else {
      const previousUrl = editor.getAttributes("link").href
      setLinkUrl(previousUrl || "")
      setShowLinkInput(true)
    }
  }

  const unsetLink = () => {
    editor.chain().focus().unsetLink().run()
    setShowLinkInput(false)
    setLinkUrl("")
  }

  return (
    <div className="editor-toolbar">
      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="toolbar-button"
          title="Undo"
        >
          <Undo size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="toolbar-button"
          title="Redo"
        >
          <Redo size={16} />
        </button>
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`toolbar-button ${editor.isActive("bold") ? "active" : ""}`}
          title="Bold"
        >
          <Bold size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`toolbar-button ${editor.isActive("italic") ? "active" : ""}`}
          title="Italic"
        >
          <Italic size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`toolbar-button ${editor.isActive("strike") ? "active" : ""}`}
          title="Strikethrough"
        >
          <Strikethrough size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`toolbar-button ${editor.isActive("code") ? "active" : ""}`}
          title="Inline Code"
        >
          <Code size={16} />
        </button>
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`toolbar-button ${editor.isActive("heading", { level: 1 }) ? "active" : ""}`}
          title="Heading 1"
        >
          <Heading1 size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`toolbar-button ${editor.isActive("heading", { level: 2 }) ? "active" : ""}`}
          title="Heading 2"
        >
          <Heading2 size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`toolbar-button ${editor.isActive("heading", { level: 3 }) ? "active" : ""}`}
          title="Heading 3"
        >
          <Heading3 size={16} />
        </button>
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`toolbar-button ${editor.isActive("bulletList") ? "active" : ""}`}
          title="Bullet List"
        >
          <List size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`toolbar-button ${editor.isActive("orderedList") ? "active" : ""}`}
          title="Numbered List"
        >
          <ListOrdered size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`toolbar-button ${editor.isActive("blockquote") ? "active" : ""}`}
          title="Quote"
        >
          <Quote size={16} />
        </button>
        <button
          onClick={() =>
            editor.chain().focus().insertContent({
              type: "twoColumn",
              attrs: { left: "Left text", right: "Right text" },
            }).run()
          }
          className="toolbar-button"
          title="Two Column"
        >
          <Columns size={16} />
        </button>

      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          className={`toolbar-button ${editor.isActive({ textAlign: "left" }) ? "active" : ""}`}
          title="Align Left"
        >
          <AlignLeft size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          className={`toolbar-button ${editor.isActive({ textAlign: "center" }) ? "active" : ""}`}
          title="Align Center"
        >
          <AlignCenter size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          className={`toolbar-button ${editor.isActive({ textAlign: "right" }) ? "active" : ""}`}
          title="Align Right"
        >
          <AlignRight size={16} />
        </button>
      </div>

      <div className="toolbar-separator" />

      <div className="toolbar-group">
        <button onClick={setLink} className={`toolbar-button ${editor.isActive("link") ? "active" : ""}`} title="Link">
          <Link size={16} />
        </button>
        <button onClick={addImage} className="toolbar-button" title="Add Image">
          <ImageIcon size={16} />
        </button>
        <button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="toolbar-button"
          title="Horizontal Rule"
        >
          <Minus size={16} />
        </button>
      </div>

      {showLinkInput && (
        <div className="link-input-container">
          <input
            type="url"
            placeholder="Enter URL..."
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setLink()
              } else if (e.key === "Escape") {
                setShowLinkInput(false)
                setLinkUrl("")
              }
            }}
            className="link-input"
            autoFocus
          />
          <button onClick={setLink} className="link-button confirm">
            Add
          </button>
          <button onClick={unsetLink} className="link-button remove">
            Remove
          </button>
        </div>
      )}
    </div>
  )
}

export default EditorToolbar
