import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle } from "remix/component"
import { createAsyncOptions } from "@ui-sdk/remix/async-options"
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

  const remote = createAsyncOptions(
    handle,
    pages ? searchCountryPages : searchCountries,
    { immediate: isAsync || pages }
  )

  const fromData = handle.props.data || isAsync || long || recent || pages

  function buildItems() {
    if (isAsync || pages) {
      return remote.state.items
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

  function currentItems() {
    const items = buildItems()
    return late ? (arrived ? items : undefined) : fromData ? items : undefined
  }

  const combobox = createCombobox<string, boolean>(handle, {
    ...options,
    name: f.name,
    container,
    items: currentItems(),
    emptyItems: recent ? f.recent : undefined,
    filter: isAsync || pages ? false : undefined,
    status: isAsync || pages ? remote.state.status : undefined,
    onLoadMore: pages ? remote.loadMore : undefined,
    itemToLabel: labelsFromItems
      ? undefined
      : (value) => currentLabels().get(value) ?? value,
    onValueChange(value, details) {
      if (cancelsValue(value, cancel)) {
        return details.cancel()
      }
      action = `value:${Array.isArray(value) ? value.join(",") : String(value)}`
      handle.update()
    },
    onQueryChange: isAsync || pages ? remote.setQuery : undefined,
  })

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const stopItems = onItemsChange(changedItems, (next) => {
      list = next
      arrived = true
      handle.update()
    })
    handle.signal.addEventListener("abort", stopItems, { once: true })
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
    handle.update()
  }

  function renderItem(
    item: {
      value: string
      label: string
      keywords?: string[]
      disabled?: boolean
    },
    group?: ReturnType<typeof combobox.group>
  ) {
    const props = {
      value: item.value,
      label: item.label,
      keywords: item.keywords,
      disabled: item.disabled,
    }
    const option = group ? group.item(props) : combobox.item(props)
    const indicator = option.indicator()
    const text = option.text({ text: item.label })
    return (
      <div key={item.value} class="item" mix={option}>
        {highlight ? (
          <span mix={text}>
            {text.state.segments.map((seg, i) =>
              seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
            )}
          </span>
        ) : (
          item.label
        )}
        {indicator.present ? (
          <span class="indicator" mix={indicator}>
            ✓
          </span>
        ) : null}
      </div>
    )
  }

  function renderDataItems(
    entries: ListData,
    group?: ReturnType<typeof combobox.group>
  ) {
    return entries.map((entry, index) => {
      if (typeof entry === "string") {
        return renderItem({ value: entry, label: entry }, group)
      }
      if ("value" in entry) {
        return renderItem(entry, group)
      }
      if (entry.type === "separator") {
        return <div key={`separator-${index}`} mix={combobox.separator()} />
      }
      const groupId = `group-${entry.label}`
      const section = combobox.group({ id: groupId })
      return (
        <div key={entry.label} mix={section}>
          <div class="label" mix={section.label()}>
            {entry.label}
          </div>
          {renderDataItems(entry.items, section)}
        </div>
      )
    })
  }

  return () => {
    combobox.setOptions({
      items: currentItems(),
      ...(isAsync || pages ? { status: remote.state.status } : undefined),
    })
    const labels = currentLabels()
    const header = combobox.header()
    const inHeader = header.present
    const contentState = combobox.content()
    const listState = combobox.list()
    const emptyState = combobox.empty()
    const statusState = combobox.status()
    const createProps = { onCreate }
    const createState = create ? combobox.create(createProps) : undefined

    const renderInput = () => <input class="input" mix={combobox.input()} />

    const renderPopup = () => {
      const comboboxSelectAll = combobox.selectAll()
      const inner = late ? (
        <div class="popup list-popup" mix={contentState}>
          {inHeader ? <div mix={header}>{renderInput()}</div> : null}
          {contentState.state.items ? (
            <div mix={listState}>
              {renderDataItems(contentState.state.items as ListData)}
            </div>
          ) : null}
        </div>
      ) : (
        <div
          class={pages ? "popup list-popup list-short" : "popup list-popup"}
          mix={contentState}
        >
          {inHeader ? <div mix={header}>{renderInput()}</div> : null}
          {!nostatus ? (
            <div class="status" mix={statusState}>
              {statusState.state.loading
                ? pages
                  ? "Loading more…"
                  : "Loading…"
                : ""}
            </div>
          ) : null}
          <div class="empty" mix={emptyState}>
            {emptyState.state.empty ? f.empty : null}
          </div>
          {fromData ? (
            <div mix={listState}>
              {selectAll && comboboxSelectAll.present ? (
                <div class="item" mix={comboboxSelectAll}>
                  {f.selectAll}
                </div>
              ) : null}
              {renderDataItems((listState.state.items ?? []) as ListData)}
              {create && createState?.present ? (
                <div class="item" mix={createState}>
                  Create “{createState.state.query}”
                </div>
              ) : null}
            </div>
          ) : (
            <div mix={listState}>
              {selectAll && !grouped && comboboxSelectAll.present ? (
                <div class="item" mix={comboboxSelectAll}>
                  {f.selectAll}
                </div>
              ) : null}
              {grouped
                ? f.groups.map((group) => {
                    const groupId = `group-${group.label}`
                    const section = combobox.group({ id: groupId })
                    const comboboxSelectAll = section.selectAll()
                    return (
                      <div key={group.label} mix={section}>
                        <div class="label" mix={section.label()}>
                          {group.label}
                        </div>
                        {selectAll && comboboxSelectAll.present ? (
                          <div class="item" mix={comboboxSelectAll}>
                            {f.selectAll} {group.label}
                          </div>
                        ) : null}
                        {group.items.map((item) => renderItem(item, section))}
                      </div>
                    )
                  })
                : [...list, ...created].map((item) => renderItem(item))}
              {create && createState?.present ? (
                <div class="item" mix={createState}>
                  Create “{createState.state.query}”
                </div>
              ) : null}
            </div>
          )}
        </div>
      )

      const comboboxViewport = combobox.viewport()
      return comboboxViewport.present ? (
        <div key="viewport" mix={comboboxViewport}>
          {inner}
        </div>
      ) : (
        inner
      )
    }

    const comboboxFormInput = combobox.formInput()
    const comboboxClear = combobox.clear()
    const comboboxChipsOverflow = combobox.chipsOverflow()
    const body = (
      <>
        <label class="label" mix={combobox.label()}>
          {f.label}
        </label>
        {options.multiple ? (
          <div
            class={overflow ? "chips chips-line" : "chips"}
            mix={combobox.chips()}
          >
            {((combobox.value().state.value as string[] | null) ?? []).map(
              (item) => {
                const itemLabel = labels.get(item) ?? item
                const chip = combobox.chip(item)
                return (
                  <div key={item} class="chip" mix={chip}>
                    {itemLabel}
                    <button
                      aria-label={`Remove ${itemLabel}`}
                      mix={chip.remove()}
                    >
                      ×
                    </button>
                  </div>
                )
              }
            )}
            {overflow && comboboxChipsOverflow.present ? (
              <span class="chips-overflow" mix={comboboxChipsOverflow}>
                +{comboboxChipsOverflow.state.count} more
              </span>
            ) : null}
            {!inHeader ? renderInput() : null}
          </div>
        ) : !inHeader ? (
          renderInput()
        ) : null}
        {summary ? (
          <output aria-label={f.summary}>
            {combobox.value({ maxLabels: summary }).state.label}
          </output>
        ) : null}
        <button aria-label={f.trigger} mix={combobox.trigger()}>
          ▾
        </button>
        {comboboxClear.present ? (
          <button mix={comboboxClear}>{f.clear}</button>
        ) : null}
        {contentState.present ? placePopup(container, renderPopup()) : null}
        {comboboxFormInput.present ? (
          <>
            <textarea mix={comboboxFormInput} />
            {comboboxFormInput.state.values.map((key) => (
              <input key={key} mix={combobox.valueInput(key)} />
            ))}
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
