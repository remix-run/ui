import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { createAsyncOptions } from "@ui-sdk/remix/async-options"
import {
  createAutocomplete,
  type AutocompleteOptions,
  type ListData,
} from "@ui-sdk/remix/autocomplete"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import { anchorOf, filterOf, listOf, search, type Variant } from "./variants"

function Autocomplete(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const { defaultValue, filter: _filter, ...options } = variant.options ?? {}
  const remote = variant.async
    ? createAsyncOptions(search(variant.async), { immediate: true })
    : undefined
  const list = listOf(variant)
  const fromData = variant.mode === "data" || !!remote
  let value = defaultValue ?? ""
  let open = false

  function settings() {
    return {
      ...options,
      ...(variant.controlled === "value" ? { value } : { defaultValue }),
      ...(variant.controlled === "open" && { open }),
      filter: remote ? false : filterOf(variant),
      status: remote?.getState().status,
      items: remote?.getState().items ?? (fromData ? list : undefined),
      controller: env.controller,
      container: env.container,
      onValueChange(next, details) {
        if (variant.controlled === "value") {
          value = next
          sync()
        }
        remote?.setQuery(next)
        env.log(`valueChange ${JSON.stringify(next)} (${details.reason})`)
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
        env.log(`highlight ${JSON.stringify(next)} #${details.index}`),
      onSubmit: (next) => env.log(`onSubmit ${JSON.stringify(next)}`),
    } satisfies AutocompleteOptions
  }

  const autocomplete = createAutocomplete(handle, {
    ...settings(),
    onChange: () => handle.update(),
  })
  const sync = () => {
    autocomplete.instance.setOptions({
      ...settings(),
      id: autocomplete.instance.id,
    })
    handle.update()
  }

  if (remote) {
    const off = remote.subscribe(() =>
      queueMicrotask(() => {
        if (!handle.signal.aborted) {
          sync()
        }
      })
    )
    handle.signal.addEventListener(
      "abort",
      () => {
        off()
        remote.cancel()
      },
      { once: true }
    )
  }

  function items(entries: ListData<string>, group?: string): RemixNode {
    return entries.map((entry, index) => {
      if (typeof entry === "string") {
        return null
      }
      if ("value" in entry) {
        const { value, label, keywords, disabled } = entry
        return (
          <div
            key={value}
            class={classes.item}
            mix={autocomplete.mix.item(value, {
              label,
              keywords,
              disabled,
              group,
            })}
          >
            {label}
          </div>
        )
      }
      if (entry.type === "separator") {
        return (
          <div
            key={index}
            class={classes.separator}
            mix={autocomplete.mix.separator()}
          />
        )
      }
      const id = `group-${entry.label}`
      return (
        <div key={id} mix={autocomplete.mix.group({ id })}>
          <div
            class={classes.groupLabel}
            mix={autocomplete.mix.groupLabel({ group: id })}
          >
            {entry.label}
          </div>
          {items(entry.items, id)}
        </div>
      )
    })
  }

  return () => {
    const content = { ...variant.content, anchor: anchorOf(variant) }
    const clear = { keepMounted: variant.clear === "keep-mounted" }
    const status = autocomplete.status
    const empty = autocomplete.empty
    return (
      <>
        <label class={classes.label} mix={autocomplete.mix.label()}>
          {variant.title}
        </label>
        <input
          class={classes.input}
          placeholder="Search fruits…"
          mix={autocomplete.mix.input()}
        />
        {variant.trigger && (
          <button
            class={classes.trigger}
            aria-label="Show fruits"
            mix={autocomplete.mix.trigger()}
          >
            ▾
          </button>
        )}
        {variant.clear && autocomplete.clear(clear).present && (
          <button
            aria-label="Clear"
            class={classes.clear}
            mix={autocomplete.mix.clear(clear)}
          >
            Clear
          </button>
        )}
        {autocomplete.content(content).present && (
          <div
            class={classes.content(variant.animation, variant.arrow)}
            mix={autocomplete.mix.content(content)}
          >
            {variant.arrow && (
              <div class={classes.arrow} mix={autocomplete.mix.arrow()} />
            )}
            {remote && (
              <div class={classes.status} mix={autocomplete.mix.status()}>
                {status.loading
                  ? "Loading…"
                  : status.status === "error"
                    ? "Couldn't load fruits."
                    : `${status.count} results`}
              </div>
            )}
            <div class={classes.empty} mix={autocomplete.mix.empty()}>
              {empty.empty && !empty.loading ? "No fruits found." : null}
            </div>
            <div
              class={variant.arrow ? classes.scrollingList : undefined}
              mix={autocomplete.mix.list()}
            >
              {items(
                fromData
                  ? ((autocomplete.list.items ?? []) as ListData<string>)
                  : list
              )}
            </div>
          </div>
        )}
        {variant.controlled === "value" && (
          <>
            <span class="text-xs text-neutral-600">
              value: {JSON.stringify(value)}
            </span>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                value = "Mango"
                sync()
              })}
            >
              Set “Mango”
            </button>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                value = ""
                sync()
              })}
            >
              Empty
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
    createRoot(slot).render(<Autocomplete variant={variant} env={env} />)
  })
}

export { mount }
