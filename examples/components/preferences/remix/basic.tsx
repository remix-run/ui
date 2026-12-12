import { on, type Handle } from "@remix-run/component"
import { createLocalStorage, createPreference } from "@ui-sdk/core"
import { Preferences, usePreference } from "@ui-sdk/remix/preferences"
import { useLog } from "../../../shared/remix/log"

const view = createPreference({
  values: ["list", "grid"],
  defaultValue: "list",
  attribute: "data-view",
  storage: createLocalStorage("ui-sdk-preferences-view"),
})

const files = [
  { name: "Q3 roadmap.pdf", detail: "2.4 MB" },
  { name: "Launch checklist.md", detail: "12 KB" },
  { name: "Offsite photos", detail: "24 items" },
  { name: "Brand assets.zip", detail: "18 MB" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const preference = usePreference(handle, view)
  const layouts = [
    { value: "list", label: "List" },
    { value: "grid", label: "Grid" },
  ] as const
  return () => (
    <Preferences preferences={[view]}>
      <div data-slot="stack">
        <div data-slot="controls" role="group" aria-label="View">
          {layouts.map(({ value, label }) => (
            <button
              key={value}
              aria-pressed={preference().value === value ? "true" : "false"}
              mix={on("click", (event) => {
                view.set(value, { reason: "press", event })
                log(`Saved the ${value} view`)
              })}
            >
              {label}
            </button>
          ))}
        </div>
        <ul data-slot="files" aria-label="Files">
          {files.map((file) => (
            <li key={file.name}>
              <span>{file.name}</span>
              <span data-slot="hint">{file.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </Preferences>
  )
}

export { Example }
