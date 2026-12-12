import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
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
    ? createListboxController<string, true>()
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
          list.instance.setOptions({ ...settings(), id: list.instance.id })
        }
        env.log(
          `valueChange ${describe(next)} (${details.reason}, ${details.source})`
        )
      },
    } satisfies ListboxOptions<unknown, boolean>
  }

  const list = createListbox(handle, {
    ...settings(),
    onChange: () => handle.update(),
  })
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
            <div
              key={index}
              class={classes.separator}
              mix={list.mix.separator()}
            />
          )
        }
        const id = `group-${entry.label}`
        return (
          <div key={id} class={classes.group} mix={list.mix.group({ id })}>
            <div
              class={classes.groupLabel}
              mix={list.mix.groupLabel({ group: id })}
            >
              {entry.label}
            </div>
            {items(entry.items, id)}
          </div>
        )
      }
      const item =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const { value, label, disabled } = item
      const state = { value, group, disabled }
      const body = (
        <>
          <span
            class={classes.icon}
            mix={list.mix.itemIcon({ item: list.api.internal.keyOf(value) })}
          >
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
          {list.itemIndicator({ item: list.api.internal.keyOf(value) })
            .present && (
            <span
              class={classes.indicator}
              mix={list.mix.itemIndicator({
                item: list.api.internal.keyOf(value),
              })}
            >
              ✓
            </span>
          )}
        </>
      )
      return variant.links ? (
        <a
          key={label}
          class={classes.item}
          href={`#${value}`}
          mix={list.mix.item(state)}
        >
          {body}
        </a>
      ) : (
        <div key={label} class={classes.item} mix={list.mix.item(state)}>
          {body}
        </div>
      )
    })
  }

  return () => {
    const listbox = (
      <div
        class={classes.root}
        aria-label={field ? undefined : "Toppings"}
        mix={field ? [field.mix.control(), list.mix.root()] : list.mix.root()}
      >
        {items(
          data ? ((list.root.items ?? []) as ListData<unknown>) : composed
        )}
      </div>
    )
    if (field) {
      return (
        <div class="flex flex-col gap-1.5" mix={field.mix.root()}>
          <label class={classes.label} mix={field.mix.label()}>
            Toppings
          </label>
          {listbox}
          <p class={classes.description} mix={field.mix.description()}>
            Pick what goes on top.
          </p>
        </div>
      )
    }
    if (!variant.form) {
      return listbox
    }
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
        {list.formInput.present && (
          <>
            <textarea mix={list.mix.formInput()} />
            {list.state.multiple &&
              (list.api.internal.serialized() as string[]).map((key) => (
                <input key={key} mix={list.mix.valueInput(key, { id: key })} />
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
