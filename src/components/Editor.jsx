"use client"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Image from "@tiptap/extension-image"
import Link from "@tiptap/extension-link"
import TextAlign from "@tiptap/extension-text-align"
import Typography from "@tiptap/extension-typography"
import { useEffect } from "react"
import EditorToolbar from "./EditorToolbar"
import { TwoColumn } from "../extensions/TwoColumn"
import "./Editor.css"

const Editor = ({ document, onUpdateDocument }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "editor-link",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Typography,
      TwoColumn
    ],
    content: document?.content || "",
    editorProps: {
      attributes: {
        class: "editor-content",
      },
    },
    onUpdate: ({ editor }) => {
      const content = editor.getHTML()
      if (document && content !== document.content) {
        onUpdateDocument(document.id, { content })
      }
    },
    immediatelyRender: false,
  })

  useEffect(() => {
    if (editor && document && editor.getHTML() !== document.content) {
      editor.commands.setContent(document.content)
    }
  }, [document?.content, editor])

  if (!editor) {
    return (
      <div className="editor-loading">
        <div className="loading-spinner"></div>
        <p>Loading editor...</p>
      </div>
    )
  }

  return (
    <div className="editor-container">
      <EditorToolbar editor={editor} />
      <div className="editor-wrapper">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default Editor
