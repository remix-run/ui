import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { selectAllKey } from "@ui-sdk/core/renderer"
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

  const field = createSelect(handle, {
    ...settings(),
    onChange: () => handle.update(),
  })
  const sync = () => {
    field.instance.setOptions({ ...settings(), id: field.instance.id })
    handle.update()
  }

  function selectAll(group?: string, label = "Select all") {
    const props = { id: selectAllKey(group) }
    return field.selectAll(props).present ? (
      <div class={classes.selectAll} mix={field.mix.selectAll(props)}>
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
        const indicator = {
          item: field.api.internal.keyOf(value),
          keepMounted: variant.indicatorKeepMounted,
        }
        return (
          <div
            key={label}
            class={classes.item}
            mix={field.mix.item({ value, label, disabled, group })}
          >
            {field.itemIndicator(indicator).present && (
              <span
                class={classes.indicator}
                mix={field.mix.itemIndicator(indicator)}
              >
                ✓
              </span>
            )}
            {label}
          </div>
        )
      }
      if (entry.type === "separator") {
        return (
          <div
            key={index}
            class={classes.separator}
            mix={field.mix.separator()}
          />
        )
      }
      const id = `group-${entry.label}`
      return (
        <div key={id} mix={field.mix.group({ id })}>
          <div
            class={classes.groupLabel}
            mix={field.mix.groupLabel({ group: id })}
          >
            {entry.label}
          </div>
          {variant.selectAll &&
            !fromData &&
            selectAll(id, `Select all ${entry.label}`)}
          {renderItems(entry.items, id)}
        </div>
      )
    })
  }

  return () => {
    const content = { ...variant.content, anchor: env.anchor }
    const clear = { keepMounted: variant.clear === "keep-mounted" }
    const valueProps = {
      maxLabels: variant.max,
      placeholder: valuePlaceholder(variant),
    }
    const valueState = field.value(valueProps)
    return (
      <>
        <div class={classes.label} mix={field.mix.label()}>
          {variant.title}
        </div>
        <button
          class={classes.trigger}
          mix={field.mix.trigger({ disabled: variant.triggerDisabled })}
        >
          <span class={classes.value} mix={field.mix.value(valueProps)}>
            {valueState.placeholder
              ? (valueProps.placeholder ?? field.state.placeholder)
              : valueState.label}
          </span>
          <span class={classes.chevron} aria-hidden="true">
            ▾
          </span>
        </button>
        {variant.clear && field.clear(clear).present && (
          <button class={classes.clear} mix={field.mix.clear(clear)}>
            Clear
          </button>
        )}
        {field.content(content).present && (
          <div
            class={classes.content(
              variant.animation,
              !variant.search && variant.arrow
            )}
            mix={field.mix.content(content)}
          >
            {variant.search ? (
              <>
                <input
                  class={classes.search}
                  aria-label="Search"
                  placeholder="Search…"
                  mix={field.mix.input()}
                />
                <div class={classes.empty} mix={field.mix.empty()}>
                  Nothing found
                </div>
                <div mix={field.mix.list()}>
                  {!fromData &&
                    variant.selectAll &&
                    variant.list !== "grouped" &&
                    selectAll()}
                  {renderItems(
                    fromData
                      ? ((field.list.items ?? []) as ListData<any>)
                      : list
                  )}
                </div>
              </>
            ) : (
              <>
                {!fromData && variant.arrow && (
                  <div class={classes.arrow} mix={field.mix.arrow()} />
                )}
                {!fromData &&
                  variant.selectAll &&
                  variant.list !== "grouped" &&
                  selectAll()}
                {renderItems(
                  fromData
                    ? ((field.content(content).items ?? []) as ListData<any>)
                    : list
                )}
              </>
            )}
          </div>
        )}
        {field.formInput.present && (
          <>
            <textarea mix={field.mix.formInput()} />
            {field.state.multiple &&
              (field.api.internal.serialized() as string[]).map((key) => (
                <input key={key} mix={field.mix.valueInput(key, { id: key })} />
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
