import { ref, type Handle } from "@remix-run/component"
import { createTooltip } from "@ui-sdk/remix/tooltip"
import { File } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const files = [
  "Quarterly report, final revised version for the board.pdf",
  "Notes.txt",
  "Design review recording, October 2nd.mp4",
  "Budget.xlsx",
]

function FileRow(handle: Handle<{ name: string }>) {
  let text: HTMLSpanElement | undefined
  const label = ref((element: HTMLSpanElement) => {
    text = element
  })
  const tip = createTooltip(handle, {
    type: "label",
    onPresent: () => handle.update(),
    onOpenChange(open, details) {
      if (open && text && text.scrollWidth <= text.clientWidth) {
        details.cancel()
      }
    },
  })
  return () => (
    <li>
      <button mix={tip.mix.trigger()}>
        <Icon icon={File} />
        <span mix={label}>{handle.props.name}</span>
      </button>
      {tip.content.present && (
        <div mix={tip.mix.content()}>{handle.props.name}</div>
      )}
    </li>
  )
}

function Example() {
  return () => (
    <ul>
      {files.map((name) => (
        <FileRow key={name} name={name} />
      ))}
    </ul>
  )
}

export { Example }
