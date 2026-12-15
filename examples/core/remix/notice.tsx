import { on, type Handle } from "remix/component"
import { bindPrimitive } from "@ui-sdk/remix/primitive"

import {
  createChange,
  definePrimitive,
  isDismissal,
  type ChangeDetails,
} from "@ui-sdk/core"
import { getLog } from "../../shared/remix/log"

type NoticeOptions = {
  defaultOpen?: boolean
  onOpenChange?: (
    open: boolean,
    details: ChangeDetails<"close-press" | "escape-key">
  ) => void
}

type NoticeState = { open: boolean }

const notice = definePrimitive({
  name: "notice",
  options: { defaultOpen: "boolean", onOpenChange: "callback" },
  state: (options: NoticeOptions): NoticeState => ({
    open: options.defaultOpen ?? true,
  }),
  api: (context) => {
    const change = createChange(context)
    return {
      show: () => context.store.set({ open: true }),
      close: (
        details:
          | { reason: "close-press"; event?: Event }
          | { reason: "escape-key"; event: KeyboardEvent }
      ) => change("open", false, details),
    }
  },
  slots: (slot) => ({
    root: slot<object>({
      present: (state) => state.open,
      attrs: () => ({ role: "region" }),
      on: {
        keydown: (event, { api }) => {
          if (event.key === "Escape") {
            api.close({ reason: "escape-key", event })
          }
        },
      },
    }),
    close: slot({
      attrs: () => ({ type: "button" }),
      press: ({ api }, event) => api.close({ reason: "close-press", event }),
    }),
  }),
})

const createNotice = bindPrimitive(notice)

function Example(handle: Handle) {
  const log = getLog(handle)
  let strict = false
  const tip = createNotice(handle, {
    onOpenChange(_open, details) {
      if (strict && isDismissal(details.reason)) {
        details.cancel()
      }
      log(`Close: ${details.reason}${details.canceled ? ", canceled" : ""}`)
    },
  })
  return () => {
    const root = tip.root()
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <label data-slot="label">
            <input
              type="checkbox"
              checked={strict}
              mix={on("change", (event) => {
                strict = event.currentTarget.checked
                handle.update()
              })}
            />
            Close only with the button
          </label>
          <button
            type="button"
            mix={on("click", () => {
              tip.api.show()
            })}
          >
            Show Tip Again
          </button>
        </div>
        {root.present && (
          <div aria-label="Tip" mix={root}>
            <p>Press Escape here, or use the button, to close this tip.</p>
            <button data-size="sm" mix={tip.close()}>
              Got It
            </button>
          </div>
        )}
      </div>
    )
  }
}

export { Example }
