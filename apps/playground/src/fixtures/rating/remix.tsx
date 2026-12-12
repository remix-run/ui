import { createRoot, on, type Handle } from "@remix-run/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createRating,
  createRatingController,
  ratingItemValues,
  type RatingOptions,
} from "@ui-sdk/remix/rating"
import { ratingOptions } from "tests/fixtures/page.ts"
import { ratingFixture } from "tests/fixtures/rating.ts"

const { quality, value, average, scored } = ratingFixture
const controller = createRatingController()

const entries = (form: HTMLFormElement) =>
  Array.from(new FormData(form), ([key, entry]) => `${key}=${entry}`).join("&")

function RatingControl(
  handle: Handle<
    RatingOptions & {
      ariaLabel?: string
      showFill?: boolean
      fieldMix?: ReturnType<ReturnType<typeof createField>["mix"]["control"]>
    }
  >
) {
  const { ariaLabel: _a, showFill: _s, fieldMix: _f, ...options } = handle.props
  const max = options.max ?? 5
  const step = options.step ?? 1
  const rating = createRating(handle, {
    ...options,
    onChange: () => handle.update(),
  })

  return () => {
    const { ariaLabel, showFill, fieldMix } = handle.props
    return (
      <div
        aria-label={ariaLabel}
        mix={fieldMix ? [fieldMix, rating.mix.root()] : rating.mix.root()}
      >
        {Array.from({ length: max }, (_, at) => {
          const index = at + 1
          const itemState = rating.item({ index })
          const radios = ratingItemValues(index, step)
          return (
            <span key={index} mix={rating.mix.item({ index })}>
              {showFill ? <span class="star">{itemState.fill}</span> : null}
              {radios.map((score) => {
                const v = String(score)
                return (
                  <span key={v}>
                    <button mix={rating.mix.radio(v)} />
                    {rating.input(v).present ? (
                      <input mix={rating.mix.input(v)} />
                    ) : null}
                  </span>
                )
              })}
            </span>
          )
        })}
      </div>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  let submitted = ""
  const { cancel, disabled, field } = ratingOptions()
  const scoredField = field ? createField(handle) : undefined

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
      <RatingControl
        ariaLabel={quality.label}
        name={quality.name}
        defaultValue={quality.defaultValue}
        disabled={disabled}
        controller={controller}
        showFill
        onValueChange={(score, details) => {
          if (score === cancel) {
            return details.cancel()
          }
          action = `${score}:${details.reason}`
          handle.update()
        }}
      />
      <button type="button">After</button>
      <RatingControl
        ariaLabel={value.label}
        name={value.name}
        step={value.step}
        deselectable
      />
      <RatingControl
        value={average.value}
        getValueLabel={average.getValueLabel}
        readOnly
      />
      {scoredField ? (
        <div mix={scoredField.mix.root()}>
          <label mix={scoredField.mix.label()}>{scored.label}</label>
          <RatingControl
            value={average.value}
            getValueLabel={average.getValueLabel}
            readOnly
            fieldMix={scoredField.mix.control()}
          />
        </div>
      ) : null}
      <button type="submit">Save</button>
      <button type="reset">Reset</button>
      <button
        type="button"
        mix={on("click", () => {
          controller.setValue(5)
        })}
      >
        Rate five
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
