import type { Handle } from "remix/component"
import { createDrawer } from "@ui-sdk/remix/drawer"

const sides = [
  {
    side: "top",
    label: "Top",
    title: "Notifications",
    description: "You're all caught up.",
  },
  {
    side: "right",
    label: "Right",
    title: "Cart",
    description: "2 items, $84.00.",
  },
  {
    side: "bottom",
    label: "Bottom",
    title: "Share",
    description: "Send this page to your team.",
  },
  {
    side: "left",
    label: "Left",
    title: "Menu",
    description: "Jump to a section of the docs.",
  },
] as const

function SideDrawer(handle: Handle<{ details: (typeof sides)[number] }>) {
  const { side } = handle.props.details
  const drawer = createDrawer(handle, {
    side,
    preventEdgeSwipe: side === "left" || side === "right",
  })

  return () => {
    const { side, label, title, description } = handle.props.details
    drawer.setOptions({
      side,
      preventEdgeSwipe: side === "left" || side === "right",
    })
    return (
      <>
        <button mix={drawer.trigger()}>{label}</button>
        <div mix={drawer.backdrop()} />
        <div mix={drawer.content()}>
          <div data-slot="stack">
            <h2 mix={drawer.title()}>{title}</h2>
            <p mix={drawer.description()}>{description}</p>
          </div>
          <button data-variant="solid" mix={drawer.close()}>
            Close
          </button>
        </div>
      </>
    )
  }
}

function Example() {
  return () => (
    <div data-slot="row">
      {sides.map((details) => (
        <SideDrawer key={details.side} details={details} />
      ))}
    </div>
  )
}

export { Example }
