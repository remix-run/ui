import { createCommand } from "@ui-sdk/remix/command"
import { type Handle } from "@remix-run/component"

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
  const command = createCommand(handle, { onChange: () => handle.update() })
  return () => (
    <div dir="rtl" data-slot="stack">
      <div mix={command.mix.root()}>
        <input
          aria-label="ابحث عن أمر"
          placeholder="ابحث…"
          mix={command.mix.input()}
        />
        <div mix={command.mix.empty()}>لا توجد نتائج.</div>
        <div mix={command.mix.list()}>
          {commands.map((item) => (
            <div
              key={item.value}
              mix={command.mix.item({ value: item.value, label: item.label })}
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
