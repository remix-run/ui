import type { Handle } from "@remix-run/component"
import { createTabs } from "@ui-sdk/remix/tabs"
import { createField } from "@ui-sdk/remix/field"
import { textarea } from "@ui-sdk/remix/textarea"

function Example(handle: Handle) {
  const tabs = createTabs(handle, {
    defaultValue: "reply",
    onPresent: () => handle.update(),
  })
  const field = createField(handle)
  return () => (
    <div mix={tabs.mix.root()}>
      <div aria-label="Comment" mix={tabs.mix.list()}>
        <button mix={tabs.mix.tab("reply")}>Reply</button>
        <button mix={tabs.mix.tab("formatting")}>Formatting</button>
        <span mix={tabs.mix.indicator()} />
      </div>
      <div mix={tabs.mix.panel("reply", { keepMounted: true })}>
        <div mix={field.mix.root()}>
          <label mix={field.mix.label()}>Message</label>
          <textarea
            rows={3}
            placeholder="Write a reply…"
            mix={[field.mix.control(), textarea()]}
          />
        </div>
      </div>
      {tabs.panel("formatting").present && (
        <div mix={tabs.mix.panel("formatting")}>
          <p>Use **bold**, _italics_ and `code` to format your reply.</p>
          <p>Paste a link on its own line to show a preview.</p>
        </div>
      )}
    </div>
  )
}

export { Example }
