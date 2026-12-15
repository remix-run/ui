import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "remix/component"

const commands = [
  { value: "calendar", label: "التقويم" },
  { value: "search", label: "البحث" },
  {
    value: "settings",
    label: "الإعدادات",
  },
  {
    value: "profile",
    label: "الملف الشخصي",
  },
]
function Example(handle: Handle) {
  const command = createCommand(handle)
  return () => (
    <div dir="rtl" data-slot="stack">
      <div mix={command}>
        <input
          aria-label="ابحث عن أمر"
          placeholder="ابحث…"
          mix={command.input()}
        />
        <div mix={command.empty()}>لا توجد نتائج.</div>
        <div mix={command.list()}>
          {commands.map((item) => (
            <div
              key={item.value}
              mix={command.item({ value: item.value, label: item.label })}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export { Example }
