import { File } from "lucide"
import { getLog } from "../../../shared/remix/log"
import { createListbox } from "@ui-sdk/remix/listbox"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const files = [
  { value: "readme", label: "README.md" },
  { value: "package", label: "package.json" },
  { value: "tsconfig", label: "tsconfig.json" },
  { value: "index", label: "index.ts" },
  { value: "styles", label: "styles.css" },
  { value: "logo", label: "logo.svg" },
]
function Example(handle: Handle) {
  const log = getLog(handle)
  const listbox = createListbox(handle, {
    multiple: true,
    activation: "automatic",
    defaultValue: ["readme"],
    onValueChange: (value, details) =>
      log(`${value.length} selected (${details.reason})`),
  })
  return () => (
    <div aria-label="Files" mix={listbox}>
      {files.map((file) => {
        const option = listbox.item({ value: file.value })
        return (
          <div key={file.value} mix={option}>
            <span mix={option.icon()}>
              <Icon icon={File} />
            </span>
            {file.label}
          </div>
        )
      })}
    </div>
  )
}

export { Example }
