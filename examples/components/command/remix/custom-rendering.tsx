import { CornerDownLeft } from "lucide"
import { createCommand } from "@ui-sdk/remix/command"
import { Icon } from "../../../shared/remix/icon"
import { type Handle } from "@remix-run/component"

const pages = ["Composition", "Installation", "Styling"]
function Example(handle: Handle) {
  const command = createCommand(handle, { onChange: () => handle.update() })
  return () => (
    <div mix={command.mix.root()}>
      <input
        aria-label="Search docs"
        placeholder="Search docs…"
        mix={command.mix.input()}
      />
      <div mix={command.mix.list()}>
        {pages.map((page) => {
          const item = { value: page }
          const text = { text: page, id: page }
          return (
            <a
              href={`#${page.toLowerCase()}`}
              key={page}
              mix={command.mix.item(item)}
            >
              <span mix={command.mix.itemText(text)}>
                {command
                  .itemText(text)
                  .segments.map((segment, index) =>
                    segment.match ? (
                      <strong key={index}>{segment.text}</strong>
                    ) : (
                      segment.text
                    )
                  )}
              </span>
              {command.item(item).highlighted && <Icon icon={CornerDownLeft} />}
            </a>
          )
        })}
      </div>
    </div>
  )
}

export { Example }
