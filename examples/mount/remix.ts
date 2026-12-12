import {
  createElement,
  createRoot,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { LogProvider } from "../shared/remix/log"

function mount(
  module: { Example: (handle: Handle) => () => RemixNode },
  host: HTMLElement
) {
  const log = (message: string) =>
    host.dispatchEvent(
      new CustomEvent("example-log", { bubbles: true, detail: message })
    )
  const root = createRoot(host)
  root.render(
    createElement(LogProvider, { log }, createElement(module.Example))
  )
  return () => root.dispose()
}

export { mount }
