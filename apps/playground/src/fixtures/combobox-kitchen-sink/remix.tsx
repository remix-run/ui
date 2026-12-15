import { createRoot, on, type Handle, type RemixNode } from "remix/component"
import { createAsyncOptions } from "@ui-sdk/remix/async-options"
import {
  createCombobox,
  type ComboboxOptions,
  type ListData,
} from "@ui-sdk/remix/combobox"
import * as classes from "./classes"
import { kitchenSink, show, type Env } from "./shell"
import {
  createHandler,
  defaultValueOf,
  filterOf,
  listOf,
  objectOptions,
  recentCountries,
  sampleValue,
  search,
  type Variant,
} from "./variants"

function Combobox(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const list = listOf(variant)
  const remote = variant.async
    ? createAsyncOptions(handle, search(variant.async), { immediate: true })
    : undefined
  const fromData = variant.mode === "data" || !!remote
  const {
    defaultValue: _defaultValue,
    filter: _filter,
    ...options
  } = variant.options ?? {}
  const onCreate = variant.create
    ? createHandler(variant.create, env.log)
    : undefined
  let query = ""
  const defaultValue = defaultValueOf(variant)
  let value: unknown = defaultValue ?? (options.multiple ? [] : null)
  let open = false

  function settings() {
    return {
      ...options,
      ...(variant.list === "objects" && objectOptions),
      ...(variant.controlled === "query" && { query }),
      filter: remote ? false : filterOf(variant),
      status: remote?.state.status,
      onLoadMore: variant.async === "pages" ? remote?.loadMore : undefined,
      emptyItems: variant.recent ? recentCountries : undefined,
      items: fromData ? (remote?.state.items ?? list) : undefined,
      onQueryChange(next, details) {
        if (variant.controlled === "query") {
          query = next
          sync()
        }
        remote?.setQuery(next, details)
        env.log(`queryChange ${JSON.stringify(next)} (${details.reason})`)
      },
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
    } satisfies ComboboxOptions<any, boolean>
  }

  const field = createCombobox<any, boolean>(handle, settings())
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
        const item = field.item({
          value,
          label,
          disabled,
          group,
          keywords: entry.keywords,
        })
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
            <span class={classes.itemText} mix={item.text({ text: label })}>
              {label}
            </span>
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
          {renderItems(entry.items, id)}
        </div>
      )
    })
  }

  return () => {
    field.setOptions(settings())
    const content = { ...variant.content }
    const clear = { keepMounted: variant.clear === "keep-mounted" }
    const input = (
      <input
        class={variant.chips ? classes.chipsInput : classes.input}
        placeholder="Search countries…"
        mix={field.input()}
      />
    )
    const create = { onCreate }
    const createState = onCreate ? field.create(create) : undefined
    const fieldStatus = field.status()
    const { loading, status, count } = fieldStatus.state
    const empty = field.empty()
    const fieldFormInput = field.formInput()
    const fieldList = field.list()
    const fieldContent = field.content(content)
    const fieldClear = field.clear(clear)
    const fieldValue2 = field.value({ maxLabels: variant.max })
    const fieldChipsOverflow = field.chipsOverflow()
    const fieldValue = field.value()
    return (
      <>
        <label class={classes.label} mix={field.label()}>
          {variant.title}
        </label>
        {variant.chips ? (
          <div
            class={variant.overflow ? classes.chipsLine : classes.chips}
            mix={field.chips()}
          >
            <span mix={fieldValue}>
              {(Array.isArray(fieldValue.state.value)
                ? fieldValue.state.value
                : []
              ).map((value) => {
                const chip = field.chip({ value })
                const { label } = chip.state
                return (
                  <span key={label} class={classes.chip} mix={chip}>
                    {label}
                    <button
                      class={classes.chipRemove}
                      aria-label={`Remove ${label}`}
                      mix={chip.remove()}
                    >
                      ×
                    </button>
                  </span>
                )
              })}
            </span>
            {variant.overflow && fieldChipsOverflow.present && (
              <span class={classes.overflow} mix={fieldChipsOverflow}>
                +{fieldChipsOverflow.state.count} more
              </span>
            )}
            {input}
          </div>
        ) : (
          input
        )}
        {variant.max && (
          <span class="text-xs text-neutral-600" mix={fieldValue2}>
            {fieldValue2.state.label}
          </span>
        )}
        {variant.trigger && (
          <button
            class={classes.trigger}
            aria-label="Show countries"
            mix={field.trigger()}
          >
            ▾
          </button>
        )}
        {variant.clear && fieldClear.present && (
          <button class={classes.clear} mix={fieldClear}>
            Clear
          </button>
        )}
        {fieldContent.present && (
          <div
            class={classes.content(variant.animation, variant.arrow)}
            mix={fieldContent}
          >
            {variant.arrow && <div class={classes.arrow} mix={field.arrow()} />}
            {remote && (
              <div class={classes.status} mix={fieldStatus}>
                {loading
                  ? variant.async === "pages"
                    ? "Loading more…"
                    : "Loading…"
                  : status === "error"
                    ? "Couldn't load countries."
                    : `${count} results`}
              </div>
            )}
            <div class={classes.empty} mix={empty}>
              {empty.state.empty && !empty.state.loading
                ? "No countries found."
                : null}
            </div>
            <div
              class={variant.arrow ? classes.scrollingList : undefined}
              mix={fieldList}
            >
              {variant.selectAll && !fromData && selectAll()}
              {renderItems(
                fromData
                  ? ((fieldList.state.items ?? []) as ListData<any>)
                  : list
              )}
              {onCreate && createState?.present && (
                <div class={classes.create} mix={createState}>
                  {createState.state.pending
                    ? `Creating “${createState.state.query}”…`
                    : createState.state.error
                      ? `${(createState.state.error as Error).message} Try again.`
                      : `Create “${createState.state.query}”`}
                </div>
              )}
            </div>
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
        {variant.controlled === "query" && (
          <>
            <span class="text-xs text-neutral-600">
              query: {JSON.stringify(query)}
            </span>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                query = "ca"
                sync()
              })}
            >
              Set “ca”
            </button>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                query = ""
                sync()
              })}
            >
              Empty
            </button>
          </>
        )}
      </>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<Combobox variant={variant} env={env} />)
  })
}

export { mount }
