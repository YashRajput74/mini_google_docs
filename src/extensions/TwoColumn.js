import { Node, mergeAttributes } from "@tiptap/core"

export const TwoColumn = Node.create({
  name: "twoColumn",

  group: "block",
  content: "inline*",

  defining: true,

  addAttributes() {
    return {
      left: { default: "" },
      right: { default: "" },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-type="two-column"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, { "data-type": "two-column", class: "two-col" }),
      ["span", { class: "left" }, HTMLAttributes.left || ""],
      ["span", { class: "right" }, HTMLAttributes.right || ""],
    ]
  },

  addNodeView() {
    return ({ node }) => {
      const dom = document.createElement("div")
      dom.classList.add("two-col")

      const left = document.createElement("span")
      left.classList.add("left")
      left.contentEditable = "true"
      left.innerText = node.attrs.left || ""

      const right = document.createElement("span")
      right.classList.add("right")
      right.contentEditable = "true"
      right.innerText = node.attrs.right || ""

      // Sync back to document state
      left.addEventListener("input", () => {
        node.attrs.left = left.innerText
      })
      right.addEventListener("input", () => {
        node.attrs.right = right.innerText
      })

      dom.append(left, right)
      return { dom }
    }
  },
})
