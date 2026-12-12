import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "@remix-run/component"
import { selectAllKey } from "@ui-sdk/core/renderer"
import { useAsyncOptions } from "@ui-sdk/remix/async-options"
import { createCombobox, type ListData } from "@ui-sdk/remix/combobox"
import {
  cancelsValue,
  changedItems,
  comboboxFixture as f,
  comboboxOptions,
  createDelay,
  searchCountries,
  searchCountryPages,
} from "tests/fixtures/combobox.ts"
import { onItemsChange } from "tests/fixtures/items.ts"
import { longItems, serializeForm } from "tests/fixtures/select.ts"

function Fixture(handle: Handle<{ data?: boolean }>) {
  const {
    fieldset,
    grouped,
    create,
    slow,
    async: isAsync,
    long,
    late,
    container,
    highlight,
    recent,
    selectAll,
    overflow,
    pages,
    nostatus,
    summary,
    labelsFromItems,
    cancel,
    ...options
  } = comboboxOptions()

  let action = ""
  let submitted = ""
  let created: { value: string; label: string }[] = []
  let list: {
    value: string
    label: string
    keywords?: string[]
    disabled?: boolean
  }[] = f.items
  let arrived = false

  const remote = useAsyncOptions(
    handle,
    pages ? searchCountryPages : searchCountries,
    { immediate: isAsync || pages }
  )

  const fromData = handle.props.data || isAsync || long || recent || pages

  function buildItems() {
    if (isAsync || pages) {
      return remote.getState().items
    }
    if (long) {
      return longItems()
    }
    if (grouped) {
      return [
        {
          type: "group" as const,
          label: f.groups[0].label,
          items: f.groups[0].items,
        },
        {
          type: "group" as const,
          label: f.groups[1].label,
          items: f.groups[1].items,
        },
      ]
    }
    return [...list, ...created]
  }

  function currentLabels() {
    return new Map(
      [...f.items, ...list, ...created].map((item) => [item.value, item.label])
    )
  }

  function buildOptions() {
    const items = buildItems()
    const labels = currentLabels()
    return {
      ...options,
      name: f.name,
      container,
      items: late
        ? arrived
          ? items
          : undefined
        : fromData
          ? items
          : undefined,
      emptyItems: recent ? f.recent : undefined,
      filter: isAsync || pages ? (false as const) : undefined,
      status: isAsync || pages ? remote.getState().status : undefined,
      onLoadMore: pages ? () => remote.loadMore() : undefined,
      itemToLabel: labelsFromItems
        ? undefined
        : (value: string) => labels.get(value) ?? value,
      onValueChange(
        value: string | string[] | null,
        details: { cancel: () => void }
      ) {
        if (cancelsValue(value, cancel)) {
          return details.cancel()
        }
        action = `value:${Array.isArray(value) ? value.join(",") : String(value)}`
        handle.update()
      },
      onQueryChange(query: string) {
        if (isAsync || pages) {
          remote.setQuery(query)
        }
      },
    }
  }

  function syncOptions() {
    combobox.instance.setOptions({
      ...buildOptions(),
      id: combobox.instance.id,
    })
  }

  const combobox = createCombobox(handle, {
    ...buildOptions(),
    onChange: () => handle.update(),
  })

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

  if (!fromData && !late) {
    combobox.api.internal.learnLabels((keys) =>
      [...list, ...created]
        .filter((item) => keys.has(combobox.api.internal.keyOf(item.value)))
        .map((item) => ({ value: item.value, label: item.label }))
    )
  }

  const onCreate = async (query: string) => {
    action = `create:${query}`
    handle.update()
    await createDelay(slow)
    if (handle.signal.aborted) {
      return
    }
    created = [...created, { value: query.toLowerCase(), label: query }]
    syncOptions()
    handle.update()
  }

  function renderItem(
    item: {
      value: string
      label: string
      keywords?: string[]
      disabled?: boolean
    },
    group?: string
  ) {
    const indicatorProps = { id: `ind-${item.value}`, item: item.value }
    const textProps = { id: item.value, text: item.label }
    return (
      <div
        key={item.value}
        class="item"
        mix={combobox.mix.item(item.value, {
          label: item.label,
          keywords: item.keywords,
          disabled: item.disabled,
          group,
        })}
      >
        {highlight ? (
          <span mix={combobox.mix.itemText(textProps)}>
            {combobox
              .itemText(textProps)
              .segments.map((seg, i) =>
                seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
              )}
          </span>
        ) : (
          item.label
        )}
        {combobox.itemIndicator(indicatorProps).present ? (
          <span
            class="indicator"
            mix={combobox.mix.itemIndicator(indicatorProps)}
          >
            ✓
          </span>
        ) : null}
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
        return <div key={`separator-${index}`} mix={combobox.mix.separator()} />
      }
      const groupId = `group-${entry.label}`
      return (
        <div key={entry.label} mix={combobox.mix.group({ id: groupId })}>
          <div
            class="label"
            mix={combobox.mix.groupLabel({ id: groupId, group: groupId })}
          >
            {entry.label}
          </div>
          {renderDataItems(entry.items, groupId)}
        </div>
      )
    })
  }

  return () => {
    const labels = currentLabels()
    const inHeader = combobox.header.present
    const contentState = combobox.content
    const listState = combobox.list
    const emptyState = combobox.empty
    const statusState = combobox.status
    const createProps = { onCreate }
    const createState = create ? combobox.create(createProps) : undefined
    const saAllId = selectAllKey()

    const renderInput = () => <input class="input" mix={combobox.mix.input()} />

    const renderPopup = () => {
      const inner = late ? (
        <div class="popup list-popup" mix={combobox.mix.content()}>
          {inHeader ? (
            <div mix={combobox.mix.header()}>{renderInput()}</div>
          ) : null}
          {contentState.items ? (
            <div mix={combobox.mix.list()}>
              {renderDataItems(contentState.items as ListData)}
            </div>
          ) : null}
        </div>
      ) : (
        <div
          class={pages ? "popup list-popup list-short" : "popup list-popup"}
          mix={combobox.mix.content()}
        >
          {inHeader ? (
            <div mix={combobox.mix.header()}>{renderInput()}</div>
          ) : null}
          {!nostatus ? (
            <div class="status" mix={combobox.mix.status()}>
              {statusState.loading
                ? pages
                  ? "Loading more…"
                  : "Loading…"
                : ""}
            </div>
          ) : null}
          <div class="empty" mix={combobox.mix.empty()}>
            {emptyState.empty ? f.empty : null}
          </div>
          {fromData ? (
            <div mix={combobox.mix.list()}>
              {selectAll && combobox.selectAll({ id: saAllId }).present ? (
                <div class="item" mix={combobox.mix.selectAll({ id: saAllId })}>
                  {f.selectAll}
                </div>
              ) : null}
              {renderDataItems((listState.items ?? []) as ListData)}
              {create && createState?.present ? (
                <div class="item" mix={combobox.mix.create(createProps)}>
                  Create “{createState.query}”
                </div>
              ) : null}
            </div>
          ) : (
            <div mix={combobox.mix.list()}>
              {selectAll &&
              !grouped &&
              combobox.selectAll({ id: saAllId }).present ? (
                <div class="item" mix={combobox.mix.selectAll({ id: saAllId })}>
                  {f.selectAll}
                </div>
              ) : null}
              {grouped
                ? f.groups.map((group) => {
                    const groupId = `group-${group.label}`
                    const saId = selectAllKey(groupId)
                    return (
                      <div
                        key={group.label}
                        mix={combobox.mix.group({ id: groupId })}
                      >
                        <div
                          class="label"
                          mix={combobox.mix.groupLabel({
                            id: groupId,
                            group: groupId,
                          })}
                        >
                          {group.label}
                        </div>
                        {selectAll &&
                        combobox.selectAll({ id: saId }).present ? (
                          <div
                            class="item"
                            mix={combobox.mix.selectAll({ id: saId })}
                          >
                            {f.selectAll} {group.label}
                          </div>
                        ) : null}
                        {group.items.map((item) => renderItem(item, groupId))}
                      </div>
                    )
                  })
                : [...list, ...created].map((item) => renderItem(item))}
              {create && createState?.present ? (
                <div class="item" mix={combobox.mix.create(createProps)}>
                  Create “{createState.query}”
                </div>
              ) : null}
            </div>
          )}
        </div>
      )

      return combobox.viewport.present ? (
        <div key="viewport" mix={combobox.mix.viewport()}>
          {inner}
        </div>
      ) : (
        inner
      )
    }

    const body = (
      <>
        <label class="label" mix={combobox.mix.label()}>
          {f.label}
        </label>
        {options.multiple ? (
          <div
            class={overflow ? "chips chips-line" : "chips"}
            mix={combobox.mix.chips()}
          >
            {((combobox.value.value as string[] | null) ?? []).map((item) => {
              const itemLabel = labels.get(item) ?? item
              return (
                <div
                  key={item}
                  class="chip"
                  mix={combobox.mix.chip(item, {
                    id: combobox.api.internal.keyOf(item),
                  })}
                >
                  {itemLabel}
                  <button
                    aria-label={`Remove ${itemLabel}`}
                    mix={combobox.mix.chipRemove(item, {
                      id: combobox.api.internal.keyOf(item),
                    })}
                  >
                    ×
                  </button>
                </div>
              )
            })}
            {overflow && combobox.chipsOverflow.present ? (
              <span class="chips-overflow" mix={combobox.mix.chipsOverflow()}>
                +{combobox.chipsOverflow.count} more
              </span>
            ) : null}
            {!inHeader ? renderInput() : null}
          </div>
        ) : !inHeader ? (
          renderInput()
        ) : null}
        {summary ? (
          <output aria-label={f.summary}>
            {combobox.value({ maxLabels: summary }).label}
          </output>
        ) : null}
        <button aria-label={f.trigger} mix={combobox.mix.trigger()}>
          ▾
        </button>
        {combobox.clear.present ? (
          <button mix={combobox.mix.clear()}>{f.clear}</button>
        ) : null}
        {contentState.present ? placePopup(container, renderPopup()) : null}
        {combobox.formInput.present ? (
          <>
            <textarea mix={combobox.mix.formInput()} />
            {combobox.state.multiple
              ? (combobox.api.internal.serialized() as string[]).map((key) => (
                  <input
                    key={key}
                    mix={combobox.mix.valueInput(key, { id: key })}
                  />
                ))
              : null}
          </>
        ) : null}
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
            submitted = serializeForm(event.currentTarget as HTMLFormElement)
            handle.update()
          })}
        >
          {fieldset ? <fieldset disabled>{body}</fieldset> : body}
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
