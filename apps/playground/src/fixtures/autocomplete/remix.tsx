import { placePopup } from "../remix-popup"
import { createRoot, on, ref, type Handle } from "remix/component"
import { createAsyncOptions } from "@ui-sdk/remix/async-options"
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

  const remote = createAsyncOptions(handle, searchFruits, {
    immediate: isAsync,
  })

  function buildItems() {
    if (isAsync) {
      return remote.state.items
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

  function currentItems() {
    const items = buildItems()
    return late
      ? arrived
        ? items
        : undefined
      : data || isAsync || recent
        ? items
        : undefined
  }

  const ac = createAutocomplete(handle, {
    ...options,
    name: f.name,
    container,
    items: currentItems(),
    emptyItems: recent ? f.recent : undefined,
    filter: isAsync ? false : undefined,
    status: isAsync ? remote.state.status : undefined,
    onValueChange: (value, details) => {
      action = `value:${value}:${details.reason}`
      if (isAsync) {
        remote.setQuery(value, details)
      }
      handle.update()
    },
    onSubmit: (value) => {
      action = `submit:${value}`
      handle.update()
    },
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

  function renderItem(
    item: {
      value: string
      label: string
      keywords?: string[]
      disabled?: boolean
    },
    group?: ReturnType<typeof ac.group>
  ) {
    const props = {
      value: item.value,
      label: item.label,
      keywords: item.keywords,
      disabled: item.disabled,
    }
    const option = group ? group.item(props) : ac.item(props)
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
      </div>
    )
  }

  function renderDataItems(
    entries: ListData,
    group?: ReturnType<typeof ac.group>
  ) {
    return entries.map((entry, index) => {
      if (typeof entry === "string") {
        return renderItem({ value: entry, label: entry }, group)
      }
      if ("value" in entry) {
        return renderItem(entry, group)
      }
      if (entry.type === "separator") {
        return <div key={`separator-${index}`} mix={ac.separator()} />
      }
      const groupId = `group-${entry.label}`
      const section = ac.group({ id: groupId })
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
    ac.setOptions({
      items: currentItems(),
      ...(isAsync && { status: remote.state.status }),
    })
    const acStatus = ac.status()
    const acEmpty = ac.empty()
    const header = ac.header()
    const inHeader = header.present
    const contentState = ac.content()
    const listState = ac.list()
    const renderInput = (inSheet = false) => (
      <input
        class="input"
        mix={
          inSheet
            ? [
                ac.input(),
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
            : ac.input()
        }
      />
    )

    const renderPopup = () => {
      const inner = late ? (
        <div class="popup list-popup" mix={contentState}>
          {inHeader ? <div mix={header}>{renderInput(true)}</div> : null}
          {contentState.state.items ? (
            <div mix={listState}>
              {renderDataItems(contentState.state.items as ListData)}
            </div>
          ) : null}
        </div>
      ) : (
        <div class="popup list-popup" mix={contentState}>
          {inHeader ? <div mix={header}>{renderInput(true)}</div> : null}
          {!nostatus ? (
            <div class="status" mix={acStatus}>
              {acStatus.state.loading ? "Loading…" : ""}
            </div>
          ) : null}
          <div class="empty" mix={acEmpty}>
            {acEmpty.state.empty ? f.empty : null}
          </div>
          <div mix={listState}>
            {data || isAsync || recent
              ? renderDataItems((listState.state.items ?? []) as ListData)
              : grouped
                ? f.groups.map((group) => {
                    const groupId = `group-${group.label}`
                    const section = ac.group({ id: groupId })
                    return (
                      <div key={group.label} mix={section}>
                        <div class="label" mix={section.label()}>
                          {group.label}
                        </div>
                        {group.items.map((item) => renderItem(item, section))}
                      </div>
                    )
                  })
                : list.map((item) => renderItem(item))}
          </div>
        </div>
      )
      const acViewport = ac.viewport()
      return acViewport.present ? (
        <div key="viewport" mix={acViewport}>
          {inner}
        </div>
      ) : (
        inner
      )
    }

    const acClear = ac.clear()
    const control = (
      <>
        <label class="label" mix={ac.label()}>
          {f.label}
        </label>
        {!inHeader ? renderInput() : null}
        <button aria-label={f.trigger} mix={ac.trigger()}>
          ▾
        </button>
        {acClear.present ? <button mix={acClear}>{f.clear}</button> : null}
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
