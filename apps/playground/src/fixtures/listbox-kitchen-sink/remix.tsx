import { createRoot, on, type Handle, type RemixNode } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createListbox,
  createListboxController,
  type ListData,
  type ListboxOptions,
} from "@ui-sdk/remix/listbox"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { describe, toppings, type Variant, variantData } from "./variants"

function Listbox(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { fieldDisabled, ...options } = variant.options ?? {}
  let value: unknown = options.multiple ? [] : null
  const controller = variant.controller
    ? createListboxController<unknown, boolean>()
    : undefined
  const field = variant.field
    ? createField(handle, { disabled: !!fieldDisabled })
    : undefined
  const data = variant.data ? variantData(variant) : undefined
  const composed = variant.items === "grouped" ? variantData(variant) : toppings

  function settings() {
    return {
      ...options,
      ...(fieldDisabled === true && { disabled: true }),
      ...(variant.controlled && { value }),
      controller,
      items: data,
      onValueChange(next, details) {
        if (variant.cancel) {
          details.cancel()
          return
        }
        if (variant.controlled) {
          value = next
          handle.update()
        }
        env.log(
          `valueChange ${describe(next)} (${details.reason}, ${details.source})`
        )
      },
    } satisfies ListboxOptions<unknown, boolean>
  }

  const list = createListbox<unknown, boolean>(handle, settings())
  if (controller) {
    handle.queueTask(() => {
      env.controls([
        ["selectAll()", () => controller.selectAll()],
        ["clear()", () => controller.clear()],
        ['setValue(["onion"])', () => controller.setValue(["onion"])],
        ["getValue()", () => controller.getValue()],
        ["focus()", () => controller.focus()],
      ])
    })
  }

  function items(entries: ListData<unknown>, group?: string): RemixNode {
    return entries.map((entry, index) => {
      if (typeof entry !== "string" && !("value" in entry)) {
        if (entry.type === "separator") {
          return (
            <div key={index} class={classes.separator} mix={list.separator()} />
          )
        }
        const id = `group-${entry.label}`
        const section = list.group({ id: id })
        return (
          <div key={id} class={classes.group} mix={section}>
            <div class={classes.groupLabel} mix={section.label()}>
              {entry.label}
            </div>
            {items(entry.items, id)}
          </div>
        )
      }
      const item =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const { value, label, disabled } = item
      const option = list.item({ value, group, disabled })
      const indicator = option.indicator()
      const body = (
        <>
          <span class={classes.icon} mix={option.icon()}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="size-3.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M5 19c8 0 14-6 14-14C11 5 5 11 5 19Zm0 0 7-7" />
            </svg>
          </span>
          {label}
          {indicator.present && (
            <span class={classes.indicator} mix={indicator}>
              ✓
            </span>
          )}
        </>
      )
      return variant.links ? (
        <a key={label} class={classes.item} href={`#${value}`} mix={option}>
          {body}
        </a>
      ) : (
        <div key={label} class={classes.item} mix={option}>
          {body}
        </div>
      )
    })
  }

  return () => {
    list.setOptions(settings())
    const listboxRoot = list.root()
    const listbox = (
      <div
        class={classes.root}
        aria-label={field ? undefined : "Toppings"}
        mix={field ? [field.control(), listboxRoot] : listboxRoot}
      >
        {items(
          data
            ? ((listboxRoot.state.items ?? []) as ListData<unknown>)
            : composed
        )}
      </div>
    )
    if (field) {
      return (
        <div class="flex flex-col gap-1.5" mix={field.root()}>
          <label class={classes.label} mix={field.label()}>
            Toppings
          </label>
          {listbox}
          <p class={classes.description} mix={field.description()}>
            Pick what goes on top.
          </p>
        </div>
      )
    }
    if (!variant.form) {
      return listbox
    }
    const listFormInput = list.formInput()
    return (
      <form
        class="flex flex-col items-start gap-2"
        mix={[
          on("submit", (event) => {
            event.preventDefault()
            env.log(
              `submit ${new URLSearchParams(new FormData(event.currentTarget) as never)}`
            )
          }),
          on("reset", () => env.log("reset")),
        ]}
      >
        {listbox}
        {listFormInput.present && (
          <>
            <textarea mix={listFormInput} />
            {listFormInput.state.values.map((key) => (
              <input key={key} mix={list.valueInput(key)} />
            ))}
          </>
        )}
        <div class="flex gap-2">
          <button class={classes.button}>Submit</button>
          <button type="reset" class={classes.control}>
            Reset
          </button>
        </div>
      </form>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<Listbox variant={variant} env={env} />)
  })
}

export { mount }
