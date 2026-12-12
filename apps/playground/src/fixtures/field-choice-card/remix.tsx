import { createRoot, ref, type Handle } from "@remix-run/component"
import { checkFieldOutside, fieldOutsideAttrs } from "@ui-sdk/core/renderer"
import { createCheckbox } from "@ui-sdk/remix/checkbox"
import { createField } from "@ui-sdk/remix/field"
import {
  fieldChoiceCardFixture as f,
  fieldChoiceCardOptions,
} from "tests/fixtures/field.ts"

const outsideLabel = fieldOutsideAttrs("label")

function checkOutsideLabel(el: HTMLLabelElement) {
  checkFieldOutside(
    el,
    "label",
    "Put the control inside it, or point its `htmlFor` at the control."
  )
}

function ChoiceCheckbox(
  handle: Handle<{
    name: string
    field: ReturnType<typeof createField>
  }>
) {
  const cb = createCheckbox(handle, {
    name: handle.props.name,
    onChange: () => handle.update(),
  })

  return () => (
    <>
      <button
        class="checkbox"
        mix={[handle.props.field.mix.control(), cb.mix.root()]}
      >
        {cb.indicator.present ? (
          <span class="checkbox-indicator" mix={cb.mix.indicator()} />
        ) : null}
      </button>
      {cb.input.present ? <input mix={cb.mix.input()} /> : null}
    </>
  )
}

function ChoiceCard(
  handle: Handle<{
    name: string
    title: string
    description: string
    delay?: number
  }>
) {
  let ready = !handle.props.delay
  const field = createField(handle, { onChange: () => handle.update() })

  if (handle.props.delay) {
    const timer = setTimeout(() => {
      ready = true
      handle.update()
    }, handle.props.delay)
    handle.signal.addEventListener("abort", () => clearTimeout(timer))
  }

  return () => {
    const { name, title, description } = handle.props
    return (
      <label class="choice-card" {...outsideLabel} mix={ref(checkOutsideLabel)}>
        <div mix={field.mix.root()}>
          {ready ? <ChoiceCheckbox name={name} field={field} /> : null}
          <span>{title}</span>
          <p mix={field.mix.description()}>{description}</p>
        </div>
      </label>
    )
  }
}

function Fixture(_handle: Handle) {
  const { alone, later } = fieldChoiceCardOptions()
  return () => (
    <div class="fixture">
      <button>Before</button>
      {f.cards.map((card) => (
        <ChoiceCard
          key={card.name}
          name={card.name}
          title={card.title}
          description={card.description}
        />
      ))}
      {later ? (
        <ChoiceCard
          name={f.later.name}
          title={f.later.title}
          description={f.later.description}
          delay={f.later.delay}
        />
      ) : null}
      {alone ? (
        <label {...outsideLabel} mix={ref(checkOutsideLabel)}>
          {f.alone}
        </label>
      ) : null}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
