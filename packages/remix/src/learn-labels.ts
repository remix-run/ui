import type { RemixNode } from "@remix-run/component"

type ListboxInternal = {
  keyOf: (value: unknown) => string
  learnLabels: (
    find: (keys: ReadonlySet<string>) => { value: unknown; label: string }[]
  ) => void
}

type ElementLike = {
  type: unknown
  props: Record<string, unknown>
}

function isElementLike(node: unknown): node is ElementLike {
  return (
    typeof node === "object" &&
    node !== null &&
    "type" in node &&
    "props" in node &&
    typeof (node as ElementLike).props === "object" &&
    (node as ElementLike).props !== null
  )
}

function findItemProps(mix: unknown, itemType: unknown) {
  if (!mix) {
    return undefined
  }
  if (Array.isArray(mix)) {
    for (let i = 0; i < mix.length; i++) {
      const entry = mix[i] as { type?: unknown; args?: unknown[] } | undefined
      if (entry && entry.type === itemType) {
        return entry.args?.[0] as Record<string, unknown> | undefined
      }
    }
    return undefined
  }
  const entry = mix as { type?: unknown; args?: unknown[] }
  return entry.type === itemType
    ? (entry.args?.[0] as Record<string, unknown> | undefined)
    : undefined
}

function learnLabels(
  internal: ListboxInternal,
  children: RemixNode,
  itemType: unknown
) {
  internal.learnLabels((keys) => {
    const found: { value: unknown; label: string }[] = []
    // check-code: allow return-type recursive, so TypeScript cannot infer it.
    const text = (node: unknown): string => {
      if (typeof node === "string" || typeof node === "number") {
        return String(node)
      }
      if (Array.isArray(node)) {
        let out = ""
        for (let i = 0; i < node.length; i++) {
          out += text(node[i])
        }
        return out
      }
      if (!isElementLike(node) || node.props["aria-hidden"]) {
        return ""
      }
      return text(node.props.children)
    }
    const visit = (node: unknown) => {
      if (found.length >= keys.size) {
        return
      }
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          visit(node[i])
          if (found.length >= keys.size) {
            return
          }
        }
        return
      }
      if (!isElementLike(node)) {
        return
      }
      const itemProps = findItemProps(node.props.mix, itemType)
      if (!itemProps || itemProps.value === undefined) {
        visit(node.props.children)
        return
      }
      if (!keys.has(internal.keyOf(itemProps.value))) {
        return
      }
      const shown =
        typeof itemProps.label === "string"
          ? itemProps.label
          : text(node.props.children).replace(/\s+/g, " ").trim()
      if (shown) {
        found.push({ value: itemProps.value, label: shown })
      }
    }
    visit(children)
    return found
  })
}

export { learnLabels }
