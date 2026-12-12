import { on, ref, type Handle } from "@remix-run/component"

import { checkPattern } from "@ui-sdk/core/testing"
import { createTabs } from "./tabs"

function Example(handle: Handle) {
  let root: HTMLDivElement
  let named = true
  let result: { ok: boolean; text: string } | null = null
  const tabs = createTabs(handle, {
    defaultValue: "overview",
    onChange: () => handle.update(),
  })
  const tabsRef = ref((node: HTMLDivElement) => {
    root = node
  })
  function setResult(next: typeof result) {
    result = next
    handle.update()
  }
  async function check() {
    setResult(null)
    try {
      await checkPattern(root, "tabs")
      setResult({
        ok: true,
        text: "Passes: roles, states, names, one tab stop, the arrows, Home and End.",
      })
    } catch (error) {
      setResult({ ok: false, text: (error as Error).message })
    }
  }
  return () => (
    <div data-slot="check">
      <div data-slot="controls">
        <button type="button" data-variant="solid" mix={on("click", check)}>
          Check the Tabs Pattern
        </button>
        <label data-slot="label">
          <input
            type="checkbox"
            checked={!named}
            mix={on("change", (event) => {
              named = !event.currentTarget.checked
              setResult(null)
            })}
          />
          Leave the tab list unnamed
        </label>
      </div>
      <div mix={[tabsRef, tabs.mix.root()]}>
        <div aria-label={named ? "Project" : undefined} mix={tabs.mix.list()}>
          <button mix={tabs.mix.tab("overview")}>Overview</button>
          <button mix={tabs.mix.tab("activity")}>Activity</button>
          <button mix={tabs.mix.tab("files")}>Files</button>
        </div>
        {tabs.panel({ value: "overview" }).present && (
          <div mix={tabs.mix.panel("overview")}>
            The project plan and upcoming milestones.
          </div>
        )}
        {tabs.panel({ value: "activity" }).present && (
          <div mix={tabs.mix.panel("activity")}>
            Recent updates from the project team.
          </div>
        )}
        {tabs.panel({ value: "files" }).present && (
          <div mix={tabs.mix.panel("files")}>
            Briefs, mockups and other project files.
          </div>
        )}
      </div>
      {result && (
        <p
          role="status"
          data-slot="check-result"
          data-status={result.ok ? "pass" : "fail"}
        >
          {result.text}
        </p>
      )}
    </div>
  )
}

export { Example }
