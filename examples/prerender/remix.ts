import {
  createElement,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { renderToString } from "@remix-run/component/server"

type ExampleModule = { Example: (handle: Handle) => () => RemixNode }

const examples = import.meta.glob<ExampleModule>([
  "../*/remix/*.tsx",
  "!../shared/remix/*.tsx",
  "../components/*/remix/*.tsx",
])

function render(module: ExampleModule) {
  return renderToString(createElement(module.Example))
}

export { examples, render }
