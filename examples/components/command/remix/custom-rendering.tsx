import { CornerDownLeft } from "lucide"
import { createCommand } from "@ui-sdk/remix/command"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "remix/component"

const pages = ["Composition", "Installation", "Styling"]
function Example(handle: Handle) {
  const command = createCommand(handle)
  return () => (
    <div mix={command}>
      <input
        aria-label="Search docs"
        placeholder="Search docs…"
        mix={command.input()}
      />
      <div mix={command.list()}>
        {pages.map((page) => {
          const item = { value: page }
          const option = command.item(item)
          const text = option.text({ text: page })
          return (
            <a href={`#${page.toLowerCase()}`} key={page} mix={option}>
              <span mix={text}>
                {text.state.segments.map((segment, index) =>
                  segment.match ? (
                    <strong key={index}>{segment.text}</strong>
                  ) : (
                    segment.text
                  )
                )}
              </span>
              {option.state.highlighted && <Icon icon={CornerDownLeft} />}
            </a>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
