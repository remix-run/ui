import {
  clientEntry,
  createElement,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { renderToString } from "@remix-run/component/server"

const fixtures = import.meta.glob<{
  Fixture: (handle: Handle<{ data?: boolean }>) => () => RemixNode
}>("../fixtures/*/remix-ssr.tsx")

async function renderFixture(fixture: string, url: string) {
  const path = `../fixtures/${fixture}/remix-ssr.tsx`
  const load = fixtures[path]
  if (!load) {
    throw new Error(`No Remix fixture for ${fixture}.`)
  }
  const { Fixture } = await load()
  const entry = clientEntry(
    `/src/fixtures/${fixture}/remix-ssr.tsx#Fixture`,
    Fixture
  )
  const location = new URL(url)
  // Remix renders the tree synchronously before it resolves client entries.
  const realm = globalThis as { location?: unknown }
  realm.location = location
  try {
    return renderToString(
      createElement(entry, { data: location.searchParams.has("data") })
    )
  } finally {
    delete realm.location
  }
}

export { renderFixture }
