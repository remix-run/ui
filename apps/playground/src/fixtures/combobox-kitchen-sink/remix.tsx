import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { selectAllKey } from "@ui-sdk/core/renderer"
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
    ? createAsyncOptions(search(variant.async), { immediate: true })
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
      status: remote?.getState().status,
      onLoadMore: variant.async === "pages" ? remote?.loadMore : undefined,
      emptyItems: variant.recent ? recentCountries : undefined,
      items: fromData ? (remote?.getState().items ?? list) : undefined,
      onQueryChange(next, details) {
        if (variant.controlled === "query") {
          query = next
          sync()
        }
        remote?.setQuery(next)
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

  const field = createCombobox(handle, {
    ...settings(),
    onChange: () => handle.update(),
  })
  const sync = () => {
    field.instance.setOptions({ ...settings(), id: field.instance.id })
    handle.update()
  }

  if (remote) {
    const stop = remote.subscribe(() =>
      queueMicrotask(() => {
        if (!handle.signal.aborted) {
          sync()
        }
      })
    )
    handle.signal.addEventListener(
      "abort",
      () => {
        stop()
        remote.cancel()
      },
      { once: true }
    )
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
            mix={field.mix.item({
              value,
              label,
              disabled,
              group,
              keywords: entry.keywords,
            })}
          >
            {field.itemIndicator(indicator).present && (
              <span
                class={classes.indicator}
                mix={field.mix.itemIndicator(indicator)}
              >
                ✓
              </span>
            )}
            <span
              class={classes.itemText}
              mix={field.mix.itemText({ id: indicator.item, text: label })}
            >
              {label}
            </span>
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
          {renderItems(entry.items, id)}
        </div>
      )
    })
  }

  return () => {
    const content = { ...variant.content }
    const clear = { keepMounted: variant.clear === "keep-mounted" }
    const input = (
      <input
        class={variant.chips ? classes.chipsInput : classes.input}
        placeholder="Search countries…"
        mix={field.mix.input()}
      />
    )
    const create = { onCreate }
    const createState = onCreate ? field.create(create) : undefined
    const { loading, status, count } = field.status
    const empty = field.empty
    return (
      <>
        <label class={classes.label} mix={field.mix.label()}>
          {variant.title}
        </label>
        {variant.chips ? (
          <div
            class={variant.overflow ? classes.chipsLine : classes.chips}
            mix={field.mix.chips()}
          >
            <span mix={field.mix.value()}>
              {(Array.isArray(field.value.value) ? field.value.value : []).map(
                (value) => {
                  const { label } = field.chip({ value })
                  return (
                    <span
                      key={label}
                      class={classes.chip}
                      mix={field.mix.chip({ value })}
                    >
                      {label}
                      <button
                        class={classes.chipRemove}
                        aria-label={`Remove ${label}`}
                        mix={field.mix.chipRemove({ value })}
                      >
                        ×
                      </button>
                    </span>
                  )
                }
              )}
            </span>
            {variant.overflow && field.chipsOverflow.present && (
              <span class={classes.overflow} mix={field.mix.chipsOverflow()}>
                +{field.chipsOverflow.count} more
              </span>
            )}
            {input}
          </div>
        ) : (
          input
        )}
        {variant.max && (
          <span
            class="text-xs text-neutral-600"
            mix={field.mix.value({ maxLabels: variant.max })}
          >
            {field.value({ maxLabels: variant.max }).label}
          </span>
        )}
        {variant.trigger && (
          <button
            class={classes.trigger}
            aria-label="Show countries"
            mix={field.mix.trigger()}
          >
            ▾
          </button>
        )}
        {variant.clear && field.clear(clear).present && (
          <button class={classes.clear} mix={field.mix.clear(clear)}>
            Clear
          </button>
        )}
        {field.content(content).present && (
          <div
            class={classes.content(variant.animation, variant.arrow)}
            mix={field.mix.content(content)}
          >
            {variant.arrow && (
              <div class={classes.arrow} mix={field.mix.arrow()} />
            )}
            {remote && (
              <div class={classes.status} mix={field.mix.status()}>
                {loading
                  ? variant.async === "pages"
                    ? "Loading more…"
                    : "Loading…"
                  : status === "error"
                    ? "Couldn't load countries."
                    : `${count} results`}
              </div>
            )}
            <div class={classes.empty} mix={field.mix.empty()}>
              {empty.empty && !empty.loading ? "No countries found." : null}
            </div>
            <div
              class={variant.arrow ? classes.scrollingList : undefined}
              mix={field.mix.list()}
            >
              {variant.selectAll && !fromData && selectAll()}
              {renderItems(
                fromData ? ((field.list.items ?? []) as ListData<any>) : list
              )}
              {onCreate && createState?.present && (
                <div class={classes.create} mix={field.mix.create(create)}>
                  {createState.pending
                    ? `Creating “${createState.query}”…`
                    : createState.error
                      ? `${(createState.error as Error).message} Try again.`
                      : `Create “${createState.query}”`}
                </div>
              )}
            </div>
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
