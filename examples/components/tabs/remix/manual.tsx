import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { createField } from "@ui-sdk/remix/field"
import { createInput } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "preview",
    activation: "manual",
  })
  const field = createField(handle)
  const source = createInput(handle, {
    defaultValue: '<Welcome name="Hollis" unread={3} />',
  })
  return () => (
    <div mix={tabs}>
      <div aria-label="Snippet" mix={tabs.list()}>
        <button mix={tabs.tab("preview")}>Preview</button>
        <button mix={tabs.tab("code")}>Code</button>
      </div>
      <div mix={tabs.panel("preview")}>
        Welcome back, Hollis. You have 3 unread messages.
      </div>
      <div mix={tabs.panel("code")}>
        <div mix={field}>
          <field.Context>
            <label mix={field.label()}>Source</label>
            <input mix={source} />
          </field.Context>
        </div>
      </div>
    </div>
  )
}

export { Example }
