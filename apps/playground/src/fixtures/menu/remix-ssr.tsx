import { hydrateFixture } from "../../ssr/remix-hydrate"
import { Fixture } from "./remix"

function mount(root: HTMLElement) {
  return hydrateFixture(root, Fixture)
}

export { Fixture, mount }
