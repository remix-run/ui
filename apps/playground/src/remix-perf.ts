import { createMixin } from "remix/component"
import { countRender } from "tests/fixtures/perf.ts"

const trackRender = createMixin<HTMLElement, [kind: string]>(
  (handle) => (kind) => {
    countRender(kind)
    return handle.element
  }
)

export { trackRender }
