import { Minus, Plus } from "lucide"
import { createDrawer } from "@ui-sdk/remix/drawer"
import { Icon } from "../../../shared/remix/icon"
import { on, type Handle } from "remix/component"

const goal = { initial: 350, min: 200, max: 400, step: 10 }
function Example(handle: Handle) {
  let calories = goal.initial
  function setCalories(next: typeof calories) {
    calories = next
    handle.update()
  }
  const drawer = createDrawer(handle)
  return () => (
    <>
      <button mix={drawer.trigger()}>Open Drawer</button>
      <div mix={drawer.backdrop()} />
      <div mix={drawer.content()}>
        <div data-slot="grip" aria-hidden={true} />

        <div data-slot="stack">
          <h2 mix={drawer.title()}>Move goal</h2>
          <p mix={drawer.description()}>Set your daily activity goal.</p>
        </div>

        <div data-slot="row">
          <button
            type="button"
            aria-label="Decrease"
            disabled={calories <= goal.min}
            mix={on("click", () => {
              setCalories(calories - goal.step)
            })}
          >
            <Icon icon={Minus} />
          </button>
          <div data-slot="stack">
            <div aria-live="polite">{calories}</div>
            <div data-slot="hint">Calories/day</div>
          </div>
          <button
            type="button"
            aria-label="Increase"
            disabled={calories >= goal.max}
            mix={on("click", () => {
              setCalories(calories + goal.step)
            })}
          >
            <Icon icon={Plus} />
          </button>
        </div>

        <div data-slot="stack">
          <button data-variant="solid" mix={drawer.close({ value: "submit" })}>
            Submit
          </button>
          <button mix={drawer.close()}>Cancel</button>
        </div>
      </div>
    </>
  )
}

export { Example }
