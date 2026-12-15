import { createRoot, on, type Handle } from "remix/component"
import {
  createSegmentedControl,
  createSegmentedControlController,
} from "@ui-sdk/remix/segmented-control"
import {
  indicatorOptions,
  segmentedControlOptions,
} from "tests/fixtures/page.ts"
import { segmentedControlFixture } from "tests/fixtures/segmented-control.ts"

const controller = createSegmentedControlController()

const entries = (form: HTMLFormElement) =>
  Array.from(new FormData(form), ([key, value]) => `${key}=${value}`).join("&")

function Fixture(handle: Handle) {
  let action = ""
  let submitted = ""
  const { cancel, ...options } = segmentedControlOptions()
  const indicatorProps = indicatorOptions()
  const control = createSegmentedControl(handle, {
    name: segmentedControlFixture.name,
    controller,
    ...options,
    onValueChange(value, details) {
      if (value === cancel) {
        return details.cancel()
      }
      action = `${value}:${details.reason}`
      handle.update()
    },
  })

  return () => (
    <form
      class="fixture"
      mix={on("submit", (event) => {
        event.preventDefault()
        submitted = entries(event.currentTarget as HTMLFormElement)
        handle.update()
      })}
    >
      <button type="button">Before</button>
      <div aria-label={segmentedControlFixture.label} mix={control.root()}>
        <span mix={control.indicator(indicatorProps)} />
        {segmentedControlFixture.items.map((item) => {
          const itemInput = control.input(item.value, {
            disabled: item.disabled,
          })
          return (
            <>
              <button
                key={item.value}
                mix={control.item(item.value, { disabled: item.disabled })}
              >
                {item.label}
              </button>
              {itemInput.present ? (
                <input key={`${item.value}-input`} mix={itemInput} />
              ) : null}
            </>
          )
        })}
      </div>
      <button type="button">After</button>
      <button type="submit">Save</button>
      <button type="reset">Reset</button>
      <button
        type="button"
        mix={on("click", () => {
          controller.setValue("calendar")
        })}
      >
        Show calendar
      </button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output aria-label="Submitted">{submitted}</output>
    </form>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
