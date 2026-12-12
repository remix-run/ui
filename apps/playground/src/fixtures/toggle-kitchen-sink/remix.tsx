import { createRoot, on, type Handle } from "@remix-run/component"
import { button } from "@ui-sdk/remix/button"
import { createSeparator } from "@ui-sdk/remix/separator"
import {
  createToggle,
  createToggleController,
  createToggleGroup,
  createToggleGroupController,
} from "@ui-sdk/remix/toggle"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { items, pendingAction, type Variant } from "./variants"

type Props = { variant: Variant; env: Env }

function VariantToggle(handle: Handle<Props>) {
  const { variant, env } = handle.props
  const controller = variant.controller ? createToggleController() : undefined
  let pressed = false
  const options = () => ({
    ...variant.options,
    ...(variant.controlled && { pressed }),
    controller,
    onPressedChange(
      next: boolean,
      details: { cancel: () => void; reason: string; source: string }
    ) {
      if (variant.cancel) {
        return details.cancel()
      }
      pressed = next
      env.log(`pressedChange ${next} (${details.reason}, ${details.source})`)
      if (variant.controlled) {
        handle.update()
      }
    },
  })
  const toggle = createToggle(handle, options())
  if (controller) {
    env.controls([
      ["toggle()", () => controller.toggle()],
      ["setPressed(true)", () => controller.setPressed(true)],
      ["isPressed()", () => controller.isPressed()],
      ["focus()", () => controller.focus()],
    ])
  }
  const Tag = variant.render === "span" ? "span" : "button"
  return () => {
    if (variant.controlled) {
      toggle.instance.setOptions({ ...options(), id: toggle.instance.id })
    }
    return (
      <Tag class={classes.toggle} mix={toggle.mix.root()}>
        Bookmark
      </Tag>
    )
  }
}

function VariantGroup(handle: Handle<Props>) {
  const { variant, env } = handle.props
  const controller = variant.controller
    ? createToggleGroupController()
    : undefined
  let value: string[] = []
  const options = () => ({
    ...variant.options,
    ...(variant.controlled && { value }),
    controller,
    onValueChange(
      next: string[],
      details: { cancel: () => void; reason: string; source: string }
    ) {
      if (variant.cancel) {
        return details.cancel()
      }
      value = next
      env.log(`valueChange [${next}] (${details.reason}, ${details.source})`)
      if (variant.controlled) {
        handle.update()
      }
    },
  })
  const group = createToggleGroup(handle, options())
  const toggles = items[variant.items ?? "alignment"].map((item) => ({
    ...item,
    toggle: createToggle(handle, {
      value: item.value,
      disabled: "disabled" in item ? Boolean(item.disabled) : undefined,
      group: () => group.api,
    }),
  }))
  if (controller) {
    env.controls([
      [
        "setValue([bold, italic])",
        () => controller.setValue(["bold", "italic"]),
      ],
      ["toggle(underline)", () => controller.toggle("underline")],
      ["getValue()", () => controller.getValue()],
      ["focus()", () => controller.focus()],
    ])
  }
  const Tag = variant.render === "span" ? "span" : "button"
  return () => {
    if (variant.controlled) {
      group.instance.setOptions({ ...options(), id: group.instance.id })
    }
    return (
      <div
        class={classes.group}
        aria-label={variant.title}
        mix={group.mix.group()}
      >
        {toggles.map(({ value, label, toggle }) => (
          <Tag key={value} class={classes.toggle} mix={toggle.mix.root()}>
            {label}
          </Tag>
        ))}
      </div>
    )
  }
}

function VariantButton(handle: Handle<Props>) {
  const { variant, env } = handle.props
  const action = variant.action
    ? () => {
        env.log("click")
        if (variant.action === "resolve" || variant.action === "reject") {
          return pendingAction(variant).then(
            () => env.log("done"),
            (error: Error) => {
              env.log(`failed: ${error.message}`)
              throw error
            }
          )
        }
      }
    : undefined
  return () => {
    const mix = button({ ...variant.options, type: variant.form, action })
    const control =
      variant.render === "link" ? (
        <a href="#kitchen-sink-link" class={classes.button} mix={mix}>
          Docs
        </a>
      ) : variant.render === "span" ? (
        <span class={classes.button} mix={mix}>
          Save
        </span>
      ) : (
        <button class={classes.button} mix={mix}>
          {variant.form === "reset" ? "Reset" : "Save"}
        </button>
      )
    return variant.form ? (
      <form
        class="flex items-center gap-2"
        mix={[
          on("submit", (event) => {
            event.preventDefault()
            env.log("submit")
          }),
          on("reset", () => env.log("reset")),
        ]}
      >
        <input
          class="h-8 w-28 rounded-md border border-neutral-200 px-2 text-[13px]"
          aria-label="Name"
          defaultValue="Ada"
        />
        {control}
      </form>
    ) : (
      control
    )
  }
}

function VariantSeparator(handle: Handle<Props>) {
  const { variant } = handle.props
  const separator = createSeparator(handle, variant.options)
  const Tag = variant.render === "hr" ? "hr" : "div"
  return () => (
    <div
      class={
        variant.options?.orientation === "vertical"
          ? classes.row
          : classes.column
      }
    >
      <span>Blog</span>
      <Tag class={classes.separator} mix={separator.mix.root()} />
      <span>Docs</span>
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    const Part =
      variant.section === "Toggle"
        ? VariantToggle
        : variant.section === "Toggle Group"
          ? VariantGroup
          : variant.section === "Button"
            ? VariantButton
            : VariantSeparator
    createRoot(slot).render(<Part variant={variant} env={env} />)
  })
}

export { mount }
