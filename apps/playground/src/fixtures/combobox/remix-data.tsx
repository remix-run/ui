import { createRoot } from "remix/component"
import { Fixture } from "./remix"

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture data />)
}

export { mount }
