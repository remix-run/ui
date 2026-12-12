import { createRoot, type Handle } from "@remix-run/component"
import {
  createNumberInput,
  createNumberInputController,
} from "@ui-sdk/remix/number-input"
import { numberInputScrubFixture as f } from "tests/fixtures/number-input-scrub.ts"

const controller = createNumberInputController()

function Fixture(handle: Handle) {
  let action = ""
  let commits: string[] = []

  const num = createNumberInput(handle, {
    controller,
    defaultValue: f.defaultValue,
    min: f.min,
    max: f.max,
    locale: "en-US",
    onValueChange: (value) => {
      action = String(value)
      handle.update()
    },
    onValueCommit: (value) => {
      commits = [...commits, String(value)]
      handle.update()
    },
  })

  return () => (
    <div class="fixture">
      <button>Before</button>
      <div role="toolbar" aria-label={f.toolbarLabel} class="row">
        <span class="number-input-scrub" mix={num.mix.scrubArea()}>
          {f.toolbarScrub}
        </span>
      </div>
      <table>
        <thead>
          <tr>
            <th class="number-input-scrub" mix={num.mix.scrubArea()}>
              {f.headerScrub}
            </th>
          </tr>
        </thead>
      </table>
      <div id={f.id} mix={num.mix.root()}>
        <div class="number-input-group" mix={num.mix.group()}>
          <span class="number-input-scrub" mix={num.mix.scrubArea()}>
            {f.letterScrub}
          </span>
          <input
            aria-label={f.label}
            class="number-input-control"
            mix={num.mix.control()}
          />
        </div>
        <div>
          <div>
            <div>
              <span class="number-input-scrub" mix={num.mix.scrubArea()}>
                {f.nestedScrub}
              </span>
            </div>
          </div>
        </div>
      </div>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output role="status" aria-label="Committed">
        {commits.join(" ")}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
