import { createListbox } from "@ui-sdk/remix/listbox"
import { type Handle } from "@remix-run/component"

const views = [
  { value: "day", label: "יום" },
  { value: "week", label: "שבוע" },
  { value: "month", label: "חודש" },
]
function Example(handle: Handle) {
  const listbox = createListbox(handle, {
    orientation: "horizontal",
    defaultValue: "day",
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <div aria-label="תצוגה" mix={listbox.mix.root()}>
        {views.map((view) => (
          <div key={view.value} mix={listbox.mix.item({ value: view.value })}>
            {view.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export { Example }
