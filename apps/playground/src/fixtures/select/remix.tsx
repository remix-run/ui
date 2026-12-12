import { placePopup } from "../remix-popup"
import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import { selectAllKey } from "@ui-sdk/core/renderer"
import { createField } from "@ui-sdk/remix/field"
import {
  createSelect,
  createSelectController,
  type ListData,
  type SelectOptions,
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
    select: ReturnType<typeof createSelect>
    children: RemixNode
  }>
) {
  return () => (
    <div class="popup list-popup" mix={handle.props.select.mix.content()}>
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

  function getOptions() {
    const items = buildItems()
    return {
      ...options,
      name: f.name,
      placeholder: f.placeholder,
      controller,
      container,
      items: fromData || wrapped ? items : undefined,
      ...(flushed && { filter: false as const }),
      emptyItems: recent ? f.recent : undefined,
      onValueChange(value, details) {
        if (cancel) {
          return details.cancel()
        }
        action = `value:${Array.isArray(value) ? value.join(",") : String(value)}`
        handle.update()
      },
    } satisfies SelectOptions<string, boolean>
  }

  const fieldBehavior = useField ? createField(handle) : undefined

  const select = createSelect(handle, {
    ...getOptions(),
    onChange: () => handle.update(),
  })

  handle.queueTask(() => {
    const stopItems = onItemsChange(changedItems, (next) => {
      list = next
      if (fromData || wrapped) {
        select.instance.setOptions({ ...getOptions(), id: select.instance.id })
      }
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
    group?: string
  ) {
    const textState = select.itemText({ id: item.value, text: item.label })
    const indicatorProps = { id: `ind-${item.value}`, item: item.value }
    return (
      <div
        key={item.value}
        class="item"
        mix={select.mix.item(item.value, {
          label: item.label,
          disabled: item.disabled,
          group,
        })}
      >
        <span mix={select.mix.itemText({ id: item.value, text: item.label })}>
          {textState.segments.map((seg, i) =>
            seg.match ? <mark key={i}>{seg.text}</mark> : seg.text
          )}
        </span>
        {select.itemIndicator(indicatorProps).present ? (
          <span
            class="indicator"
            mix={select.mix.itemIndicator(indicatorProps)}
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
        return (
          <div
            key={`separator-${index}`}
            class="separator"
            mix={select.mix.separator()}
          />
        )
      }
      const groupId = `group-${entry.label}`
      return (
        <div key={entry.label} mix={select.mix.group({ id: groupId })}>
          <div
            class="label"
            mix={select.mix.groupLabel({ id: groupId, group: groupId })}
          >
            {entry.label}
          </div>
          {renderDataItems(entry.items, groupId)}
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
      const saId = selectAllKey(groupId)
      return (
        <div key={group.label}>
          {index > 0 ? (
            <div class="separator" mix={select.mix.separator()} />
          ) : null}
          <div mix={select.mix.group({ id: groupId })}>
            <div
              class="label"
              mix={select.mix.groupLabel({ id: groupId, group: groupId })}
            >
              {group.label}
            </div>
            {selectAll && select.selectAll({ id: saId }).present ? (
              <div class="item" mix={select.mix.selectAll({ id: saId })}>
                {f.selectAll} {group.label}
              </div>
            ) : null}
            {group.items.map((item) => renderItem(item, groupId))}
          </div>
        </div>
      )
    })
  }

  return () => {
    const shown = flushed
      ? list.filter((item) =>
          item.label.toLowerCase().includes(query.toLowerCase())
        )
      : list
    const valueProps = max !== undefined ? { maxLabels: max } : {}
    const valueState = select.value(valueProps)
    const valueText = valueState.placeholder
      ? (select.state.placeholder ?? "")
      : valueState.label
    const contentProps = { alignItemWithTrigger: align }
    const contentState = select.content(contentProps)
    const clearPresent = select.clear.present
    const emptyState = select.empty
    const saAllId = selectAllKey()

    const renderPopup = () => {
      let inner
      if (wrapped) {
        inner = (
          <StyledContent select={select}>
            {renderDataItems((contentState.items ?? []) as ListData)}
          </StyledContent>
        )
      } else if (search) {
        const listState = select.list
        inner = (
          <div class="popup list-popup" mix={select.mix.content(contentProps)}>
            {flushed ? (
              <input
                class="input"
                aria-label={f.search}
                value={query}
                mix={[
                  select.mix.input(),
                  on("input", (event) => {
                    query = (event.currentTarget as HTMLInputElement).value
                    handle.update()
                  }),
                ]}
              />
            ) : (
              <input
                class="input"
                aria-label={f.search}
                mix={select.mix.input()}
              />
            )}
            <div class="empty" mix={select.mix.empty()}>
              {emptyState.empty ? f.empty : null}
            </div>
            <div mix={select.mix.list()}>
              {selectAll &&
              !grouped &&
              select.selectAll({ id: saAllId }).present ? (
                <div class="item" mix={select.mix.selectAll({ id: saAllId })}>
                  {f.selectAll}
                </div>
              ) : null}
              {fromData
                ? renderDataItems((listState.items ?? []) as ListData)
                : renderComposedItems(shown)}
            </div>
          </div>
        )
      } else if (fromData) {
        inner = (
          <div class="popup list-popup" mix={select.mix.content()}>
            {selectAll && select.selectAll({ id: saAllId }).present ? (
              <div class="item" mix={select.mix.selectAll({ id: saAllId })}>
                {f.selectAll}
              </div>
            ) : null}
            {renderDataItems((contentState.items ?? []) as ListData)}
          </div>
        )
      } else {
        inner = (
          <div class="popup list-popup" mix={select.mix.content(contentProps)}>
            {selectAll &&
            !grouped &&
            select.selectAll({ id: saAllId }).present ? (
              <div class="item" mix={select.mix.selectAll({ id: saAllId })}>
                {f.selectAll}
              </div>
            ) : null}
            {renderComposedItems(list)}
          </div>
        )
      }
      return select.viewport.present ? (
        <div key="viewport" mix={select.mix.viewport()}>
          {inner}
        </div>
      ) : (
        inner
      )
    }

    const body = (
      <>
        {fieldBehavior ? (
          <div mix={fieldBehavior.mix.root()}>
            <label class="label" mix={fieldBehavior.mix.label()}>
              {f.label}
            </label>
            <button
              class="trigger"
              mix={[
                fieldBehavior.mix.control(),
                select.mix.trigger({ named: true }),
              ]}
            >
              <span class="value" mix={select.mix.value(valueProps)}>
                {valueText}
              </span>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
        ) : (
          <>
            <div class="label" mix={select.mix.label()}>
              {f.label}
            </div>
            <button class="trigger" mix={select.mix.trigger()}>
              <span class="value" mix={select.mix.value(valueProps)}>
                {valueText}
              </span>
              <span aria-hidden="true">▾</span>
            </button>
          </>
        )}
        {clearPresent ? (
          <button mix={select.mix.clear()}>{f.clear}</button>
        ) : null}
        {contentState.present ? placePopup(container, renderPopup()) : null}
        {select.formInput.present ? (
          <>
            <textarea mix={select.mix.formInput()} />
            {select.state.multiple
              ? (select.api.internal.serialized() as string[]).map((key) => (
                  <input
                    key={key}
                    mix={select.mix.valueInput(key, { id: key })}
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
