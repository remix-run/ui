import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { createField } from "@ui-sdk/remix/field"
import { input } from "@ui-sdk/remix/input"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "preview",
    activation: "manual",
    onPresent: () => handle.update(),
  })
  const field = createField(handle)
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Snippet" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("preview")}>Preview</button>
        <button mix={tabs.mix.tab("code")}>Code</button>
      </div>
      {tabs.panel("preview").present && (
        <div mix={tabs.mix.panel("preview")}>
          Welcome back, Hollis. You have 3 unread messages.
        </div>
      )}
      {tabs.panel("code").present && (
        <div mix={tabs.mix.panel("code")}>
          <div mix={field.mix.root()}>
            <label mix={field.mix.label()}>Source</label>
            <input
              mix={[
                field.mix.control(),
                input({ defaultValue: '<Welcome name="Hollis" unread={3} />' }),
              ]}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export { Example }
