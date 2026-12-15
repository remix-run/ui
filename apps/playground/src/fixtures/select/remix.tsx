import { placePopup } from "../remix-popup"
import { createRoot, on, type Handle, type RemixNode } from "remix/component"
import { createField } from "@ui-sdk/remix/field"
import {
  createSelect,
  createSelectController,
  type ListData,
} from "@ui-sdk/remix/select"
import { onItemsChange } from "tests/fixtures/items.ts"
import {
  changedItems,
  longItems,
  selectFixture as f,
  selectOptions,
  serializeForm,
} from "tests/fixtures/select.ts"

const controller = createSelectController<string, boolean>()

function StyledContent(
  handle: Handle<{
    select: Pick<ReturnType<typeof createSelect>, "content">
    children: RemixNode
  }>
) {
  return () => (
    <div class="popup list-popup" mix={handle.props.select.content()}>
      {handle.props.children}
    </div>
  )
}

function Fixture(handle: Handle<{ data?: boolean }>) {
  const params = new URLSearchParams(location.search)
  const wrapped = params.has("wrapped")
  const flushed = params.has("flushed")
  const {
    fieldset,
    field: useField,
    grouped,
    cancel,
    align,
    long,
    container,
    search,
    selectAll,
    recent,
    max,
    ...options
  } = selectOptions()

  let action = ""
  let submitted = ""
  let query = ""
  const fromData = handle.props.data || long || recent
  let list: { value: string; label: string; disabled?: boolean }[] = f.items

  function buildItems() {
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
        { type: "separator" as const },
        {
          type: "group" as const,
          label: f.groups[1].label,
          items: f.groups[1].items,
        },
      ]
    }
    return list
  }

  const fieldBehavior = useField ? createField(handle) : undefined

  const select = createSelect<string, boolean>(handle, {
    ...options,
    name: f.name,
    placeholder: f.placeholder,
    controller,
    container,
    items: fromData || wrapped ? buildItems() : undefined,
    filter: flushed ? false : undefined,
    emptyItems: recent ? f.recent : undefined,
    onValueChange(value, details) {
      if (cancel) {
        return details.cancel()
      }
      action = `value:${Array.isArray(value) ? value.join(",") : String(value)}`
      handle.update()
    },
  })

  handle.queueTask(() => {
    const stopItems = onItemsChange(changedItems, (next) => {
      list = next
      handle.update()
    })
    handle.signal.addEventListener("abort", stopItems, { once: true })
  })

  if (!fromData && !wrapped) {
    select.api.internal.learnLabels((keys) =>
      list
        .filter((item) => keys.has(select.api.internal.keyOf(item.value)))
        .map((item) => ({ value: item.value, label: item.label }))
    )
  }

  function renderItem(
    item: {
      value: string
      label: string
      disabled?: boolean
    },
    group?: ReturnType<typeof select.group>
  ) {
    const props = {
      value: item.value,
      label: item.label,
      disabled: item.disabled,
    }
    const option = group ? group.item(props) : select.item(props)
    const indicator = option.indicator()
    const text = option.text({ text: item.label })
    return (
      <div key={item.value} class="item" mix={option}>
        <span mix={text}>
          {text.state.segments.map((seg, i) =>
            seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
          )}
        </span>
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
    group?: ReturnType<typeof select.group>
  ) {
    return entries.map((entry, index) => {
      if (typeof entry === "string") {
        return renderItem({ value: entry, label: entry }, group)
      }
      if ("value" in entry) {
        return renderItem(entry, group)
      }
      if (entry.type === "separator") {
        return (
          <div
            key={`separator-${index}`}
            class="separator"
            mix={select.separator()}
          />
        )
      }
      const groupId = `group-${entry.label}`
      const section = select.group({ id: groupId })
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

  function renderComposedItems(
    shown: { value: string; label: string; disabled?: boolean }[]
  ) {
    if (!grouped) {
      return shown.map((item) => renderItem(item))
    }
    return f.groups.map((group, index) => {
      const groupId = `group-${group.label}`
      const section = select.group({ id: groupId })
      const selectSelectAll = section.selectAll()
      return (
        <div key={group.label}>
          {index > 0 ? (
            <div class="separator" mix={select.separator()} />
          ) : null}
          <div mix={section}>
            <div class="label" mix={section.label()}>
              {group.label}
            </div>
            {selectAll && selectSelectAll.present ? (
              <div class="item" mix={selectSelectAll}>
                {f.selectAll} {group.label}
              </div>
            ) : null}
            {group.items.map((item) => renderItem(item, section))}
          </div>
        </div>
      )
    })
  }

  return () => {
    if ((fromData || wrapped) && !long && !grouped) {
      select.setOptions({ items: list })
    }
    const shown = flushed
      ? list.filter((item) =>
          item.label.toLowerCase().includes(query.toLowerCase())
        )
      : list
    const valueProps = max !== undefined ? { maxLabels: max } : {}
    const valueState = select.value(valueProps)
    const valueText = valueState.state.placeholder
      ? (select.state.placeholder ?? "")
      : valueState.state.label
    const contentProps = { alignItemWithTrigger: align }
    const contentState = select.content(contentProps)
    const selectClear = select.clear()
    const clearPresent = selectClear.present
    const emptyState = select.empty()
    const all = select.selectAll()

    const renderPopup = () => {
      let inner
      if (wrapped) {
        inner = (
          <StyledContent select={select}>
            {renderDataItems((contentState.state.items ?? []) as ListData)}
          </StyledContent>
        )
      } else if (search) {
        const listState = select.list()
        inner = (
          <div class="popup list-popup" mix={contentState}>
            {flushed ? (
              <input
                class="input"
                aria-label={f.search}
                value={query}
                mix={[
                  select.input(),
                  on("input", (event) => {
                    query = (event.currentTarget as HTMLInputElement).value
                    handle.update()
                  }),
                ]}
              />
            ) : (
              <input class="input" aria-label={f.search} mix={select.input()} />
            )}
            <div class="empty" mix={emptyState}>
              {emptyState.state.empty ? f.empty : null}
            </div>
            <div mix={listState}>
              {selectAll && !grouped && all.present ? (
                <div class="item" mix={all}>
                  {f.selectAll}
                </div>
              ) : null}
              {fromData
                ? renderDataItems((listState.state.items ?? []) as ListData)
                : renderComposedItems(shown)}
            </div>
          </div>
        )
      } else if (fromData) {
        inner = (
          <div class="popup list-popup" mix={contentState}>
            {selectAll && all.present ? (
              <div class="item" mix={all}>
                {f.selectAll}
              </div>
            ) : null}
            {renderDataItems((contentState.state.items ?? []) as ListData)}
          </div>
        )
      } else {
        inner = (
          <div class="popup list-popup" mix={contentState}>
            {selectAll && !grouped && all.present ? (
              <div class="item" mix={all}>
                {f.selectAll}
              </div>
            ) : null}
            {renderComposedItems(list)}
          </div>
        )
      }
      const selectViewport = select.viewport()
      return selectViewport.present ? (
        <div key="viewport" mix={selectViewport}>
          {inner}
        </div>
      ) : (
        inner
      )
    }

    const selectFormInput = select.formInput()
    const body = (
      <>
        {fieldBehavior ? (
          <div mix={fieldBehavior.root()}>
            <label class="label" mix={fieldBehavior.label()}>
              {f.label}
            </label>
            <button
              class="trigger"
              mix={[fieldBehavior.control(), select.trigger({ named: true })]}
            >
              <span class="value" mix={valueState}>
                {valueText}
              </span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
        ) : (
          <>
            <div class="label" mix={select.label()}>
              {f.label}
            </div>
            <button class="trigger" mix={select.trigger()}>
              <span class="value" mix={valueState}>
                {valueText}
              </span>
              <span aria-hidden="true">▾</span>
            </button>
          </>
        )}
        {clearPresent ? <button mix={selectClear}>{f.clear}</button> : null}
        {contentState.present ? placePopup(container, renderPopup()) : null}
        {selectFormInput.present ? (
          <>
            <textarea mix={selectFormInput} />
            {selectFormInput.state.values.map((key) => (
              <input key={key} mix={select.valueInput(key)} />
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
        <button
          mix={on("click", async () => {
            await controller.open()
          })}
        >
          Open with controller
        </button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
