import { createRoot, on, type Handle } from "@remix-run/component"
import { button } from "@ui-sdk/remix/button"
import { separator } from "@ui-sdk/remix/separator"
import {
  createToggle,
  createToggleGroup,
  createToggleGroupController,
} from "@ui-sdk/remix/toggle"
import { changedValue, toggleOptions } from "tests/fixtures/page.ts"
import { toggleAction, toggleFixture } from "tests/fixtures/toggle.ts"

const formattingController = createToggleGroupController()

function createGate() {
  let settle: {
    resolve: () => void
    reject: (reason: Error) => void
  } | null = null
  return {
    wait: () =>
      new Promise<void>((resolve, reject) => {
        settle = { resolve, reject }
      }),
    resolve: () => settle?.resolve(),
    reject: () => settle?.reject(new Error("Offline")),
  }
}

function Fixture(handle: Handle) {
  let action = ""
  let pressedWith = ""
  let submissions = 0
  const { cancel, defaultPressed, disabled, alignment, ...groupOptions } =
    toggleOptions()
  const saving = createGate()
  const publishing = createGate()

  const values: Record<string, string[]> = {
    alignment: alignment ? [alignment] : toggleFixture.alignment.defaultValue,
    formatting: toggleFixture.formatting.defaultValue,
  }

  const standalone = createToggle(handle, {
    defaultPressed,
    onPressedChange(pressed, details) {
      if (cancel === toggleFixture.toggle.value) {
        return details.cancel()
      }
      action = toggleAction.toggle(pressed)
      handle.update()
    },
  })

  const alignGroup = createToggleGroup(handle, {
    defaultValue: values.alignment,
    ...groupOptions,
    onValueChange(value, details) {
      if (cancel && changedValue(values.alignment, value) === cancel) {
        return details.cancel()
      }
      values.alignment = value
      action = toggleAction.group("alignment", value)
      handle.update()
    },
  })
  const alignToggles = toggleFixture.alignment.items.map((item) =>
    createToggle(handle, {
      value: item.value,
      disabled: item.disabled,
      group: () => alignGroup.api,
    })
  )

  const formatGroup = createToggleGroup(handle, {
    defaultValue: values.formatting,
    ...groupOptions,
    multiple: true,
    disabled,
    controller: formattingController,
    onValueChange(value, details) {
      if (cancel && changedValue(values.formatting, value) === cancel) {
        return details.cancel()
      }
      values.formatting = value
      action = toggleAction.group("formatting", value)
      handle.update()
    },
  })
  const formatToggles = toggleFixture.formatting.items.map((item) =>
    createToggle(handle, {
      value: item.value,
      disabled: item.disabled,
      group: () => formatGroup.api,
    })
  )

  return () => (
    <div class="fixture">
      <button>Before</button>
      <button class="toggle" mix={standalone.mix.root()}>
        {toggleFixture.toggle.label}
      </button>

      <div
        class="toggle-group"
        aria-label={toggleFixture.alignment.label}
        mix={alignGroup.mix.group()}
      >
        {toggleFixture.alignment.items.map((item, i) => (
          <button
            key={item.value}
            class="toggle"
            mix={alignToggles[i].mix.root()}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div class="rule" mix={separator({ orientation: "vertical" })} />

      <div
        class="toggle-group"
        aria-label={toggleFixture.formatting.label}
        mix={formatGroup.mix.group()}
      >
        {toggleFixture.formatting.items.map((item, i) => (
          <button
            key={item.value}
            class="toggle"
            mix={formatToggles[i].mix.root()}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form
        aria-label={toggleFixture.form.label}
        mix={on("submit", (event) => {
          event.preventDefault()
          submissions++
          handle.update()
        })}
      >
        <label>
          {toggleFixture.form.field}{" "}
          <input name="name" defaultValue={toggleFixture.form.defaultName} />
        </label>
        <button
          class="button"
          mix={button({ type: "submit", action: saving.wait })}
        >
          Submit
        </button>
        <button class="button" mix={button({ type: "reset" })}>
          Reset
        </button>
        <button
          class="button"
          mix={button({
            disabled: true,
            action: () => {
              action = "delete"
              handle.update()
            },
          })}
        >
          Delete
        </button>
        <button
          class="button"
          mix={button({
            type: "submit",
            disabled: true,
            focusableWhenDisabled: true,
            action: () => {
              action = "archive"
              handle.update()
            },
          })}
        >
          Archive
        </button>
      </form>

      <button
        class="button"
        mix={button({
          action: (_event, details) => {
            action = "save"
            pressedWith = details.source
            handle.update()
          },
        })}
      >
        Save
      </button>
      <button
        class="button"
        mix={button({
          action: async () => {
            action = "publishing"
            handle.update()
            await publishing.wait()
            action = "published"
            handle.update()
          },
        })}
      >
        Publish
      </button>
      <button
        mix={on("click", () => {
          formattingController.setValue([])
        })}
      >
        Clear formatting
      </button>
      <button mix={on("click", saving.resolve)}>Finish saving</button>
      <button mix={on("click", publishing.resolve)}>Finish publishing</button>
      <button mix={on("click", publishing.reject)}>Fail publishing</button>
      <a class="button" href={toggleFixture.docs.href} mix={button()}>
        {toggleFixture.docs.label}
      </a>
      <a
        class="button"
        href={toggleFixture.changelog.href}
        mix={button({ disabled: true })}
      >
        {toggleFixture.changelog.label}
      </a>
      <div class="rule" mix={separator()} />
      <div class="rule" mix={separator({ decorative: true })} />
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
      <output aria-label="Submissions">{submissions}</output>
      <output aria-label="Pressed with">{pressedWith}</output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
