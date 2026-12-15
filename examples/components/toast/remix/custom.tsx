import { on, type Handle } from "remix/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { X } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  const toast = createToaster<string>()

  const toasts = createToastRegion(handle, {
    toaster: toast,
  })
  handle.signal.addEventListener(
    "abort",
    () => {
      toast.dismiss()
    },
    { once: true }
  )

  return () => {
    const region = toasts.region()
    return (
      <>
        <button
          mix={on("click", () => {
            toast({
              title: "Hollis Grant",
              description: "Can you review the draft?",
              data: { initials: "HG" },
              action: {
                label: "Reply",
                onAction: () => log("Replying to Hollis Grant"),
              },
            })
          })}
        >
          New Message
        </button>
        <section aria-label="Messages" mix={region}>
          <ol mix={toasts.list()}>
            {region.state.toasts.map(({ toast: item }) => {
              const root = toasts.root({ id: item.id })
              return (
                <li
                  key={item.id}
                  inert={
                    root.state.leaving ||
                    (!root.state.expanded && root.state.index > 0) ||
                    undefined
                  }
                  mix={root}
                >
                  <span data-slot="media">
                    {typeof item.data === "object" &&
                    item.data &&
                    "initials" in item.data
                      ? String(item.data.initials)
                      : null}
                  </span>
                  <div data-slot="stack">
                    <div mix={root.title()}>{item.title}</div>
                    {item.description != null && (
                      <div mix={root.description()}>{item.description}</div>
                    )}
                  </div>
                  {item.action && (
                    <button data-variant="solid" mix={root.action()}>
                      {item.action.label}
                    </button>
                  )}
                  <button aria-label="Close" mix={root.close()}>
                    <Icon icon={X} />
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      </>
    )
  }
}

export { Example }
