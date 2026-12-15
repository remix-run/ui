import type { Handle } from "remix/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { createField } from "@ui-sdk/remix/field"
import { createTextarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "reply",
  })
  const field = createField(handle)
  const message = createTextarea(handle)
  return () => {
    const panel = tabs.panel("formatting")
    return (
      <div mix={tabs}>
        <div aria-label="Comment" mix={tabs.list()}>
          <button mix={tabs.tab("reply")}>Reply</button>
          <button mix={tabs.tab("formatting")}>Formatting</button>
          <span mix={tabs.indicator()} />
        </div>
        <div mix={tabs.panel("reply", { keepMounted: true })}>
          <div mix={field}>
            <field.Context>
              <label mix={field.label()}>Message</label>
              <textarea rows={3} placeholder="Write a reply…" mix={message} />
            </field.Context>
          </div>
        </div>
        {panel.present && (
          <div mix={panel}>
            <p>Use **bold**, _italics_ and `code` to format your reply.</p>
            <p>Paste a link on its own line to show a preview.</p>
          </div>
        )}
      </div>
    )
  }
}

export { Example }
