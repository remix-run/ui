import { on, type Handle } from "@remix-run/component"
import { createToastRegion, createToaster } from "@ui-sdk/remix/toast"
import { X } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  const toast = createToaster<string>()

  const region = createToastRegion(handle, {
    toaster: toast,
    onChange: () => handle.update(),
  })
  handle.signal.addEventListener(
    "abort",
    () => {
      toast.dismiss()
    },
    { once: true }
  )

  return () => (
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
      <section aria-label="Messages" mix={region.mix.region()}>
        <ol mix={region.mix.list()}>
          {region.region.toasts.map(({ toast: item }) => {
            const { id } = item
            const state = region.root({ id })
            return (
              <li
                key={id}
                inert={
                  state.leaving ||
                  (!state.expanded && state.index > 0) ||
                  undefined
                }
                mix={region.mix.root({ id })}
              >
                <span data-slot="media">
                  {typeof item.data === "object" &&
                  item.data &&
                  "initials" in item.data
                    ? String(item.data.initials)
                    : null}
                </span>
                <div data-slot="stack">
                  <div mix={region.mix.title({ id })}>{String(item.title)}</div>
                  {item.description != null && (
                    <div mix={region.mix.description({ id })}>
                      {String(item.description)}
                    </div>
                  )}
                </div>
                {item.action && (
                  <button
                    data-variant="solid"
                    mix={region.mix.action({ toast: id })}
                  >
                    {String(item.action.label)}
                  </button>
                )}
                <button
                  aria-label="Close"
                  mix={region.mix.close({ toast: id })}
                >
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

export { Example }
