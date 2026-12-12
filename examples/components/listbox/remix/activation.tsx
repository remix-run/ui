import { File } from "lucide"
import { useLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const files = [
  { value: "readme", label: "README.md" },
  { value: "package", label: "package.json" },
  { value: "tsconfig", label: "tsconfig.json" },
  { value: "index", label: "index.ts" },
  { value: "styles", label: "styles.css" },
  { value: "logo", label: "logo.svg" },
]
function Example(handle: Handle) {
  const log = useLog(handle)
  const listbox = createListbox(handle, {
    multiple: true,
    activation: "automatic",
    defaultValue: ["readme"],
    onValueChange: (value, details) =>
      log(`${value.length} selected (${details.reason})`),
    onChange: () => handle.update(),
  })
  return () => (
    <div aria-label="Files" mix={listbox.mix.root()}>
      {files.map((file) => (
        <div key={file.value} mix={listbox.mix.item({ value: file.value })}>
          <span
            mix={listbox.mix.itemIcon({
              item: listbox.api.internal.keyOf(file.value),
            })}
          >
            <Icon icon={File} />
          </span>
          {file.label}
        </div>
      ))}
    </div>
  )
}

export { Example }
