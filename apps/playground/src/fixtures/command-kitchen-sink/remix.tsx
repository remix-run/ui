import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { createAsyncOptions } from "@ui-sdk/remix/async-options"
import {
  createCommand,
  type CommandData,
  type CommandOptions,
} from "@ui-sdk/remix/command"
import { createDialog } from "@ui-sdk/remix/dialog"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import {
  filterOf,
  listOf,
  pagesOf,
  runner,
  search,
  type Variant,
} from "./variants"

function Palette(
  handle: Handle<{ variant: Variant; env: Env; onRan?: () => void }>
) {
  const { variant, env, onRan } = handle.props
  const {
    defaultValue,
    defaultQuery,
    defaultPages,
    filter: _filter,
    status,
    ...options
  } = variant.options ?? {}
  let value: string | null = defaultValue ?? null
  let query = defaultQuery ?? ""
  let pages = defaultPages ?? []
  const onAction = runner(variant.action, env.log, "onAction")
  const onSelect = variant.select
    ? runner(variant.select, env.log, "onSelect")
    : undefined
  const remote = variant.async
    ? createAsyncOptions(search(variant.async), { immediate: true })
    : undefined
  const fromData = variant.mode === "data" || !!remote
  const list = listOf(variant)
  const nested = fromData ? [] : pagesOf(list)

  function settings() {
    return {
      ...options,
      ...(variant.controlled === "value" ? { value } : { defaultValue }),
      ...(variant.controlled === "query" ? { query } : { defaultQuery }),
      ...(variant.controlled === "pages" ? { pages } : { defaultPages }),
      filter: remote ? false : filterOf(variant),
      status: remote?.getState().status ?? status,
      items: fromData ? (remote?.getState().items ?? list) : undefined,
      controller: env.controller,
      onValueChange(next, details) {
        if (variant.controlled === "value") {
          value = next
          sync()
        }
        env.log(
          `valueChange ${JSON.stringify(next)} #${details.index} (${details.reason})`
        )
      },
      onQueryChange(next, details) {
        if (variant.controlled === "query") {
          query = next
          sync()
        }
        remote?.setQuery(next)
        env.log(`queryChange ${JSON.stringify(next)} (${details.reason})`)
      },
      onPagesChange(next, details) {
        pages = next
        if (variant.controlled === "pages") {
          sync()
        }
        env.log(`pagesChange ${JSON.stringify(next)} (${details.reason})`)
      },
      onAction(next) {
        onRan?.()
        return onAction(next)
      },
    } satisfies CommandOptions
  }

  const command = createCommand(handle, {
    ...settings(),
    onChange: () => handle.update(),
  })
  const sync = () => {
    command.instance.setOptions({ ...settings(), id: command.instance.id })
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

  function renderItems(
    entries: CommandData,
    page?: string,
    group?: string
  ): RemixNode {
    return entries.map((entry, index) => {
      if (typeof entry !== "string" && !("value" in entry)) {
        if (entry.type === "separator") {
          return (
            <div
              key={index}
              class={classes.separator}
              mix={command.mix.separator()}
            />
          )
        }
        const id = `group-${page ?? ""}-${entry.label}`
        return (
          <div key={id} mix={command.mix.group({ id })}>
            <div
              class={classes.groupLabel}
              mix={command.mix.groupLabel({ group: id })}
            >
              {entry.label}
            </div>
            {renderItems(entry.items, page, id)}
          </div>
        )
      }
      const item =
        typeof entry === "string" ? { value: entry, label: entry } : entry
      const props = {
        label: item.label,
        keywords: item.keywords,
        disabled: item.disabled,
        shortcut: item.shortcut,
        page: item.items ? item.value : undefined,
        group,
        onSelect: onSelect && (() => onSelect(item.value)),
      }
      const state = command.item(item.value, props)
      return (
        <div
          key={item.value}
          class={classes.item}
          mix={command.mix.item(item.value, props)}
        >
          {item.label}
          {state.pending ? (
            <span class={classes.pending}>Running…</span>
          ) : state.error ? (
            <span class={classes.error}>{(state.error as Error).message}</span>
          ) : (
            item.shortcut && (
              <kbd
                class={classes.shortcut}
                mix={command.mix.shortcut({ shortcut: item.shortcut })}
              >
                {command.shortcut({ shortcut: item.shortcut }).text}
              </kbd>
            )
          )}
        </div>
      )
    })
  }

  return () => {
    const currentPage = pages.at(-1)
    return (
      <>
        <div
          class={variant.dialog ? classes.dialogRoot : classes.root}
          mix={command.mix.root()}
        >
          {pages.length > 0 && (
            <div class={classes.breadcrumb}>Home / {pages.join(" / ")}</div>
          )}
          <input
            class={classes.input}
            aria-label={variant.title}
            placeholder="Type a command…"
            mix={command.mix.input()}
          />
          {(remote || status) && (
            <div class={classes.status} mix={command.mix.status()}>
              {command.status.loading
                ? "Loading…"
                : command.status.status === "error"
                  ? "Couldn't load commands."
                  : remote
                    ? `${command.status.count} results`
                    : ""}
            </div>
          )}
          <div class={classes.empty} mix={command.mix.empty()}>
            {command.empty.empty && !command.empty.loading
              ? "No results found."
              : null}
          </div>
          <div class={classes.list} mix={command.mix.list()}>
            {fromData ? (
              renderItems((command.list.items ?? []) as CommandData)
            ) : nested.length ? (
              <>
                {!currentPage && (
                  <div mix={command.mix.page()}>{renderItems(list)}</div>
                )}
                {nested.map((page) =>
                  page.value === currentPage ? (
                    <div key={page.value} mix={command.mix.page(page.value)}>
                      {renderItems(page.items, page.value)}
                    </div>
                  ) : null
                )}
              </>
            ) : (
              renderItems(list)
            )}
          </div>
        </div>
        {variant.controlled === "value" && (
          <>
            <span class="text-xs text-neutral-600">
              value: {JSON.stringify(value)}
            </span>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                value = "billing"
                sync()
              })}
            >
              Set “billing”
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
        {variant.controlled === "query" && (
          <>
            <span class="text-xs text-neutral-600">
              query: {JSON.stringify(query)}
            </span>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                query = "cal"
                sync()
              })}
            >
              Set “cal”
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
        {variant.controlled === "pages" && (
          <>
            <span class="text-xs text-neutral-600">
              pages: {JSON.stringify(pages)}
            </span>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                pages = ["theme"]
                sync()
              })}
            >
              Theme
            </button>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                pages = ["theme", "accent"]
                sync()
              })}
            >
              Accent
            </button>
            <button
              type="button"
              class={classes.button}
              mix={on("click", () => {
                pages = []
                sync()
              })}
            >
              Home
            </button>
          </>
        )}
      </>
    )
  }
}

function DialogPalette(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const dialog = createDialog(handle, {
    onChange: () => handle.update(),
    onOpenChange(open, details) {
      env.log(`dialog openChange ${open} (${details.reason})`)
    },
  })
  return () => (
    <>
      <button
        class={classes.trigger}
        mix={dialog.mix.trigger({ shortcut: "mod+k" })}
      >
        Open command palette{" "}
        <kbd class={classes.shortcut} mix={dialog.mix.shortcut()} />
      </button>
      {dialog.backdrop.present && (
        <div class={classes.dialogBackdrop} mix={dialog.mix.backdrop()} />
      )}
      {dialog.content.present && (
        <div class={classes.dialogContent} mix={dialog.mix.content()}>
          <h2 class="sr-only" mix={dialog.mix.title()}>
            Command palette
          </h2>
          <Palette
            variant={variant}
            env={env}
            onRan={() => {
              dialog.api.close()
            }}
          />
        </div>
      )}
    </>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(
      variant.dialog ? (
        <DialogPalette variant={variant} env={env} />
      ) : (
        <Palette variant={variant} env={env} />
      )
    )
  })
}

export { mount }
