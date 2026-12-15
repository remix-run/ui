import assert from "node:assert/strict"
import { definePrimitive } from "@ui-sdk/core"
import type { Handle } from "remix/component"
import { renderToString } from "remix/component/server"
import { bindPrimitive } from "../src/primitive.ts"

const record = { id: "file-1" }
const fields = {
  value: record,
  title: "Readme",
  count: 0,
  enabled: false,
  tags: ["local"],
  payload: record,
  change() {},
  save: () => "saved",
  mode: "text",
}

const files = definePrimitive({
  name: "files",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    row: slot<typeof fields & { token?: string }>({
      props: {
        value: "key",
        title: "string",
        count: "number",
        enabled: "boolean",
        tags: "list",
        payload: "value",
        change: "callback",
        save: "action",
        mode: () => {
          throw new Error("Only markup attributes need parsing.")
        },
        token: "id",
      },
      attrs: (_, { props }) => {
        for (const name of Object.keys(fields) as (keyof typeof fields)[]) {
          assert.equal(props[name], fields[name], name)
        }
        return { "data-token": props.token }
      },
    }),
    cell: slot({}),
    state: slot<{ file?: string; title?: string; token?: string }>({
      props: {
        file: { kind: "string", from: "row.value", required: true },
        title: { kind: "string", from: "row" },
        token: { kind: "string", from: "row" },
      },
      attrs: (_, { props }) => ({
        "data-file": props.file,
        "data-title": props.title,
        "data-owner": props.token,
      }),
    }),
  }),
})

type Scenario = "nested" | "override" | "outside"

const createFiles = bindPrimitive(files)

function Files(handle: Handle<{ scenario: Scenario }>) {
  const list = createFiles(handle)
  const row = list.row(fields)
  const cell = row.part("cell")
  return () => {
    const { scenario } = handle.props
    if (scenario === "outside") {
      return (
        <div mix={list.root()}>
          <span mix={list.part("state")} />
        </div>
      )
    }
    const state = cell.part(
      "state",
      scenario === "override" ? { file: "other", title: "" } : undefined
    )
    return (
      <div mix={list.root()}>
        <section mix={row}>
          <div mix={cell}>
            <span mix={state} />
          </div>
        </section>
      </div>
    )
  }
}

async function checkPrimitiveContract() {
  const html = await renderToString(<Files scenario="nested" />)
  assert.match(html, /data-slot="files-state"/)
  assert.match(html, /data-file="file-1"/)
  assert.match(html, /data-title="Readme"/)
  const token = html.match(/data-token="([^"]+)"/)?.[1]
  assert.ok(token)
  assert.ok(html.includes(`data-owner="${token}"`))
  const override = await renderToString(<Files scenario="override" />)
  assert.match(override, /data-file="other"/)
  assert.match(override, /data-title=""/)
  await assert.rejects(
    async () => renderToString(<Files scenario="outside" />),
    /inside .*row/i
  )
}

export { checkPrimitiveContract }
