import { on, type Handle } from "@remix-run/component"
import { createMenu, createMenuController } from "@ui-sdk/remix/menu"

import { Ellipsis } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

type File = { name: string; size: string }

const files: File[] = [
  { name: "Roadmap.pdf", size: "2.4 MB" },
  { name: "Budget.xlsx", size: "860 KB" },
  { name: "Team photo.jpg", size: "5.1 MB" },
]

function Example(handle: Handle) {
  const log = useLog(handle)
  const controller = createMenuController<File>()
  const menu = createMenu(handle, {
    controller,
    onAction: (action) => log(`${action} ${controller.getPayload()?.name}`),
    onChange: () => handle.update(),
  })

  return () => (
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
              mix={menu.mix.trigger({ id: file.name, payload: file })}
            >
              <Icon icon={Ellipsis} />
            </button>
          </li>
        ))}
      </ul>

      {menu.content({ align: "end" }).present && (
        <div mix={menu.mix.content({ align: "end" })}>
          <div mix={menu.mix.group({ id: "actions" })}>
            <div mix={menu.mix.groupLabel({ id: "actions", group: "actions" })}>
              {controller.getPayload()?.name}
            </div>
            <div mix={menu.mix.item("open")}>Open</div>
            <div mix={menu.mix.item("rename")}>Rename</div>
            <div mix={menu.mix.item("duplicate")}>Duplicate</div>
          </div>
          <div mix={menu.mix.separator()} />
          <div mix={menu.mix.item("delete")}>Delete</div>
        </div>
      )}
    </div>
  )
}

export { Example }
