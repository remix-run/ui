import { placePopup } from "../remix-popup"
import { createRoot, on, ref, type Handle } from "@remix-run/component"
import { useAsyncOptions } from "@ui-sdk/remix/async-options"
import { createAutocomplete, type ListData } from "@ui-sdk/remix/autocomplete"
import {
  autocompleteFixture as f,
  autocompleteOptions,
  changedItems,
  searchFruits,
} from "tests/fixtures/autocomplete.ts"
import { onItemsChange } from "tests/fixtures/items.ts"
import { serializeForm } from "tests/fixtures/select.ts"

function Fixture(handle: Handle<{ data?: boolean }>) {
  const {
    fieldset,
    grouped,
    async: isAsync,
    late,
    container,
    highlight,
    recent,
    nostatus,
    ...options
  } = autocompleteOptions()
  const data = Boolean(handle.props?.data)
  let action = ""
  let submitted = ""
  let list: {
    value: string
    label: string
    keywords?: string[]
    disabled?: boolean
  }[] = f.items
  let arrived = false

  const remote = useAsyncOptions(handle, searchFruits, { immediate: isAsync })

  function buildItems() {
    if (isAsync) {
      return remote.getState().items
    }
    if (grouped) {
      return f.groups.map((group) => ({
        type: "group" as const,
        label: group.label,
        items: group.items,
      }))
    }
    return list
  }

  function buildOptions() {
    const items = buildItems()
    return {
      ...options,
      name: f.name,
      container,
      items: late
        ? arrived
          ? items
          : undefined
        : data || isAsync || recent
          ? items
          : undefined,
      emptyItems: recent ? f.recent : undefined,
      filter: isAsync ? (false as const) : undefined,
      status: isAsync ? remote.getState().status : undefined,
      onValueChange: (value: string, details: { reason: string }) => {
        action = `value:${value}:${details.reason}`
        if (isAsync) {
          remote.setQuery(value)
        }
        handle.update()
      },
      onSubmit: (value: string) => {
        action = `submit:${value}`
        handle.update()
      },
    }
  }

  const ac = createAutocomplete(handle, {
    ...buildOptions(),
    onChange: () => handle.update(),
  })

  const syncOptions = () =>
    ac.instance.setOptions({ ...buildOptions(), id: ac.instance.id })

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const stopRemote = remote.subscribe(() => {
      queueMicrotask(() => {
        if (!handle.signal.aborted) {
          syncOptions()
        }
      })
    })
    const stopItems = onItemsChange(changedItems, (next) => {
      list = next
      arrived = true
      syncOptions()
      handle.update()
    })
    handle.signal.addEventListener(
      "abort",
      () => {
        stopRemote()
        stopItems()
      },
      { once: true }
    )
  })

  function renderItem(
    item: {
      value: string
      label: string
      keywords?: string[]
      disabled?: boolean
    },
    group?: string
  ) {
    const textProps = { id: item.value, text: item.label }
    return (
      <div
        key={item.value}
        class="item"
        mix={ac.mix.item(item.value, {
          label: item.label,
          keywords: item.keywords,
          disabled: item.disabled,
          group,
        })}
      >
        {highlight ? (
          <span mix={ac.mix.itemText(textProps)}>
            {ac
              .itemText(textProps)
              .segments.map((seg, i) =>
                seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
              )}
          </span>
        ) : (
          item.label
        )}
      </div>
    )
  }

  function renderDataItems(entries: ListData, group?: string) {
    return entries.map((entry, index) => {
      if (typeof entry === "string") {
        return renderItem({ value: entry, label: entry }, group)
      }
      if ("value" in entry) {
        return renderItem(entry, group)
      }
      if (entry.type === "separator") {
        return <div key={`separator-${index}`} mix={ac.mix.separator()} />
      }
      const groupId = `group-${entry.label}`
      return (
        <div key={entry.label} mix={ac.mix.group({ id: groupId })}>
          <div
            class="label"
            mix={ac.mix.groupLabel({ id: groupId, group: groupId })}
          >
            {entry.label}
          </div>
          {renderDataItems(entry.items, groupId)}
        </div>
      )
    })
  }

  return () => {
    const inHeader = ac.header.present
    const contentState = ac.content
    const listState = ac.list
    const renderInput = (inSheet = false) => (
      <input
        class="input"
        mix={
          inSheet
            ? [
                ac.mix.input(),
                ref((el) => {
                  const query = ac.state.query
                  const value = el.value
                  const start = value
                    .toLowerCase()
                    .startsWith(query.toLowerCase())
                    ? query.length
                    : value.length
                  el.setSelectionRange(start, value.length)
                }),
              ]
            : ac.mix.input()
        }
      />
    )

    const renderPopup = () => {
      const inner = late ? (
        <div class="popup list-popup" mix={ac.mix.content()}>
          {inHeader ? (
            <div mix={ac.mix.header()}>{renderInput(true)}</div>
          ) : null}
          {contentState.items ? (
            <div mix={ac.mix.list()}>
              {renderDataItems(contentState.items as ListData)}
            </div>
          ) : null}
        </div>
      ) : (
        <div class="popup list-popup" mix={ac.mix.content()}>
          {inHeader ? (
            <div mix={ac.mix.header()}>{renderInput(true)}</div>
          ) : null}
          {!nostatus ? (
            <div class="status" mix={ac.mix.status()}>
              {ac.status.loading ? "Loading…" : ""}
            </div>
          ) : null}
          <div class="empty" mix={ac.mix.empty()}>
            {ac.empty.empty ? f.empty : null}
          </div>
          <div mix={ac.mix.list()}>
            {data || isAsync || recent
              ? renderDataItems((listState.items ?? []) as ListData)
              : grouped
                ? f.groups.map((group) => {
                    const groupId = `group-${group.label}`
                    return (
                      <div
                        key={group.label}
                        mix={ac.mix.group({ id: groupId })}
                      >
                        <div
                          class="label"
                          mix={ac.mix.groupLabel({
                            id: groupId,
                            group: groupId,
                          })}
                        >
                          {group.label}
                        </div>
                        {group.items.map((item) => renderItem(item, groupId))}
                      </div>
                    )
                  })
                : list.map((item) => renderItem(item))}
          </div>
        </div>
      )
      return ac.viewport.present ? (
        <div key="viewport" mix={ac.mix.viewport()}>
          {inner}
        </div>
      ) : (
        inner
      )
    }

    const control = (
      <>
        <label class="label" mix={ac.mix.label()}>
          {f.label}
        </label>
        {!inHeader ? renderInput() : null}
        <button aria-label={f.trigger} mix={ac.mix.trigger()}>
          ▾
        </button>
        {ac.clear.present ? (
          <button mix={ac.mix.clear()}>{f.clear}</button>
        ) : null}
        {contentState.present ? placePopup(container, renderPopup()) : null}
      </>
    )

    return (
      <div class="fixture">
        <button>Before</button>
        <form
          class="select-form"
          aria-label={f.formLabel}
          mix={on("submit", (event) => {
            event.preventDefault()
            submitted = serializeForm(event.currentTarget)
            handle.update()
          })}
        >
          {fieldset ? <fieldset disabled>{control}</fieldset> : control}
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
        </form>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
