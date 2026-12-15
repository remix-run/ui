import { createRoot, on, type Handle, type RemixNode } from "remix/component"
import {
  createSelect,
  type SelectOptions,
  type ListData,
} from "@ui-sdk/remix/select"
import * as classes from "./classes"
import { kitchenSink, show, type Env } from "./shell"
import {
  countryOptions,
  defaultValueOf,
  listOf,
  recentItems,
  sampleValue,
  valuePlaceholder,
  type Variant,
} from "./variants"

function Select(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const list = listOf(variant)
  const fromData = variant.mode === "data"
  const { defaultValue: _defaultValue, ...options } = variant.options ?? {}
  const defaultValue = defaultValueOf(variant)
  let value: unknown = defaultValue ?? (options.multiple ? [] : null)
  let open = false

  function settings() {
    return {
      ...options,
      ...(variant.list === "countries" && countryOptions),
      items: fromData ? list : undefined,
      emptyItems: variant.recent ? recentItems : undefined,
      ...(variant.controlled === "value" ? { value } : { defaultValue }),
      ...(variant.controlled === "open" && { open }),
      controller: env.controller,
      container: env.container,
      onValueChange(next, details) {
        if (variant.controlled === "value") {
          value = next
          sync()
        }
        env.log(`valueChange ${show(next)} (${details.reason})`)
      },
      onOpenChange(next, details) {
        if (variant.controlled === "open") {
          open = next
          sync()
        }
        env.log(`openChange ${next} (${details.reason})`)
      },
      onOpenChangeComplete: (next) => env.log(`openChangeComplete ${next}`),
      onHighlight: (next, details) =>
        env.log(`highlight ${show(next)} #${details.index}`),
    } satisfies SelectOptions<any, boolean>
  }

  const field = createSelect<any, boolean>(handle, settings())
  const sync = () => {
    handle.update()
  }

  function selectAll(all = field.selectAll(), label = "Select all") {
    return all.present ? (
      <div class={classes.selectAll} mix={all}>
        {label}
      </div>
    ) : null
  }

  function renderItems(entries: ListData<any>, group?: string): RemixNode {
    return entries.map((entry, index) => {
      if (typeof entry === "string") {
        return null
      }
      if ("value" in entry) {
        const { value, label, disabled } = entry
        const item = field.item({ value, label, disabled, group })
        const indicator = item.indicator({
          keepMounted: variant.indicatorKeepMounted,
        })
        return (
          <div key={label} class={classes.item} mix={item}>
            {indicator.present && (
              <span class={classes.indicator} mix={indicator}>
                ✓
              </span>
            )}
            {label}
          </div>
        )
      }
      if (entry.type === "separator") {
        return (
          <div key={index} class={classes.separator} mix={field.separator()} />
        )
      }
      const id = `group-${entry.label}`
      const section = field.group({ id: id })
      return (
        <div key={id} mix={section}>
          <div class={classes.groupLabel} mix={section.label()}>
            {entry.label}
          </div>
          {variant.selectAll &&
            !fromData &&
            selectAll(section.selectAll(), `Select all ${entry.label}`)}
          {renderItems(entry.items, id)}
        </div>
      )
    })
  }

  return () => {
    field.setOptions(settings())
    const content = { ...variant.content, anchor: env.anchor }
    const clear = { keepMounted: variant.clear === "keep-mounted" }
    const valueProps = {
      maxLabels: variant.max,
      placeholder: valuePlaceholder(variant),
    }
    const valueState = field.value(valueProps)
    const fieldFormInput = field.formInput()
    const fieldList = field.list()
    const fieldContent = field.content(content)
    const fieldClear = field.clear(clear)
    return (
      <>
        <div class={classes.label} mix={field.label()}>
          {variant.title}
        </div>
        <button
          class={classes.trigger}
          mix={field.trigger({ disabled: variant.triggerDisabled })}
        >
          <span class={classes.value} mix={valueState}>
            {valueState.state.placeholder
              ? (valueProps.placeholder ?? field.state.placeholder)
              : valueState.state.label}
          </span>
          <span class={classes.chevron} aria-hidden="true">
            ▾
          </span>
        </button>
        {variant.clear && fieldClear.present && (
          <button class={classes.clear} mix={fieldClear}>
            Clear
          </button>
        )}
        {fieldContent.present && (
          <div
            class={classes.content(
              variant.animation,
              !variant.search && variant.arrow
            )}
            mix={fieldContent}
          >
            {variant.search ? (
              <>
                <input
                  class={classes.search}
                  aria-label="Search"
                  placeholder="Search…"
                  mix={field.input()}
                />
                <div class={classes.empty} mix={field.empty()}>
                  Nothing found
                </div>
                <div mix={fieldList}>
                  {!fromData &&
                    variant.selectAll &&
                    variant.list !== "grouped" &&
                    selectAll()}
                  {renderItems(
                    fromData
                      ? ((fieldList.state.items ?? []) as ListData<any>)
                      : list
                  )}
                </div>
              </>
            ) : (
              <>
                {!fromData && variant.arrow && (
                  <div class={classes.arrow} mix={field.arrow()} />
                )}
                {!fromData &&
                  variant.selectAll &&
                  variant.list !== "grouped" &&
                  selectAll()}
                {renderItems(
                  fromData
                    ? ((fieldContent.state.items ?? []) as ListData<any>)
                    : list
                )}
              </>
            )}
          </div>
        )}
        {fieldFormInput.present && (
          <>
            <textarea mix={fieldFormInput} />
            {fieldFormInput.state.values.map((key) => (
              <input key={key} mix={field.valueInput(key)} />
            ))}
          </>
        )}
        {variant.controlled === "value" && (
          <>
            <span class="text-xs text-neutral-600">value: {show(value)}</span>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                value = sampleValue(variant)
                sync()
              })}
            >
              Set
            </button>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                value = null
                sync()
              })}
            >
              Null
            </button>
          </>
        )}
        {variant.controlled === "open" && (
          <label class="flex items-center gap-1.5 text-xs text-neutral-600">
            <input
              type="checkbox"
              checked={open}
              mix={on("change", (event) => {
                open = event.currentTarget.checked
                sync()
              })}
            />
            open
          </label>
        )}
      </>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<Select variant={variant} env={env} />)
  })
}

export { mount }
