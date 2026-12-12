import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"
import { Folder, Search, Settings } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const layout = createResizable(handle)

  return () => (
    <div mix={layout.mix.root()}>
      <div
        mix={layout.mix.panel({
          id: "sidebar",
          defaultSize: 30,
          minSize: 25,
          collapsedSize: "48px",
          collapsible: true,
        })}
      >
        <ul>
          <li data-slot="row">
            <Icon icon={Folder} />
            <span>Files</span>
          </li>
          <li data-slot="row">
            <Icon icon={Search} />
            <span>Search</span>
          </li>
          <li data-slot="row">
            <Icon icon={Settings} />
            <span>Settings</span>
          </li>
        </ul>
      </div>
      <div aria-label="Resize sidebar" mix={layout.mix.handle()}>
        <div />
      </div>
      <div mix={layout.mix.panel({ id: "content", minSize: 40 })}>
        <h3>README.md</h3>
        <span data-slot="hint">Edited by Inès Moreau</span>
      </div>
    </div>
  )
}

export { Example }
