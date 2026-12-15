import { on, type Handle } from "remix/component"
import { createMenu, createMenuController } from "@ui-sdk/remix/menu"

import { Ellipsis } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

type File = { name: string; size: string }

const files: File[] = [
  { name: "Roadmap.pdf", size: "2.4 MB" },
  { name: "Budget.xlsx", size: "860 KB" },
  { name: "Team photo.jpg", size: "5.1 MB" },
]

function Example(handle: Handle) {
  const log = getLog(handle)
  const controller = createMenuController<File>()
  const menu = createMenu(handle, {
    controller,
    onAction: (action) => log(`${action} ${controller.getPayload()?.name}`),
  })

  return () => {
    const actionsGroup = menu.group({ id: "actions" })
    const content = menu.content({ align: "end" })
    return (
      <div data-slot="stack">
        <div data-slot="controls">
          <button
            mix={on("click", async (event) => {
              const result = await controller.open({
                payload: files[0],
                anchor: event.currentTarget,
              })
              log(`Closed with ${result.reason}`)
            })}
          >
            Open {files[0].name} Actions
          </button>
        </div>
        <ul data-slot="list">
          {files.map((file) => (
            <li key={file.name} data-slot="row">
              {file.name}
              <span data-slot="hint">{file.size}</span>
              <button
                aria-label={`Actions for ${file.name}`}
                data-variant="ghost"
                data-size="sm"
                mix={menu.trigger({ id: file.name, payload: file })}
              >
                <Icon icon={Ellipsis} />
              </button>
            </li>
          ))}
        </ul>

        {content.present && (
          <div mix={content}>
            <div mix={actionsGroup}>
              <div mix={actionsGroup.label()}>
                {controller.getPayload()?.name}
              </div>
              <div mix={menu.item("open")}>Open</div>
              <div mix={menu.item("rename")}>Rename</div>
              <div mix={menu.item("duplicate")}>Duplicate</div>
            </div>
            <div mix={menu.separator()} />
            <div mix={menu.item("delete")}>Delete</div>
          </div>
        )}
      </div>
    )
  }
}

export { Example }
