import { createRoot, on, type Handle } from "remix/component"
import {
  createListbox,
  createListboxController,
  type ListData,
} from "@ui-sdk/remix/listbox"
import { onItemsChange } from "tests/fixtures/items.ts"
import {
  changedToppings,
  listboxAction,
  listboxData,
  listboxFixture as f,
  listboxOptions,
  longToppings,
  type ListboxFixtureItem,
} from "tests/fixtures/listbox.ts"
import { serializeForm } from "tests/fixtures/select.ts"

function Fixture(handle: Handle<{ data?: boolean }>) {
  const controller = createListboxController<string, boolean>()
  const {
    fieldset,
    grouped,
    cancel,
    long,
    controlled,
    defaultValue,
    ...options
  } = listboxOptions()
  const data = Boolean(handle.props?.data)
  let action = ""
  let reason = ""
  let submitted = ""
  let list: ListboxFixtureItem[] = f.items
  let value: string | string[] | null =
    defaultValue ?? (options.multiple ? [] : null)

  const lb = createListbox(handle, {
    ...options,
    ...(controlled ? { value } : { defaultValue }),
    name: f.name,
    controller,
    items: data
      ? long
        ? longToppings()
        : grouped
          ? listboxData(true)
          : list
      : undefined,
    onValueChange: (next, details) => {
      reason = details.reason
      if (cancel) {
        handle.update()
        return details.cancel()
      }
      value = next
      action = listboxAction(next)
      handle.update()
    },
  })

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const stopItems = onItemsChange(changedToppings, (next) => {
      list = next
      handle.update()
    })
    handle.signal.addEventListener("abort", stopItems, { once: true })
  })

  function renderItem(
    item: ListboxFixtureItem,
    group?: ReturnType<typeof lb.group>
  ) {
    const props = {
      value: item.value,
      disabled: item.disabled,
    }
    const option = group ? group.item(props) : lb.item(props)
    const indicator = option.indicator()
    return (
      <div key={item.value} class="item" mix={option}>
        <span class="icon" mix={option.icon()} />
        {item.label}
        {indicator.present ? (
          <span class="indicator" mix={indicator}>
            ✓
          </span>
        ) : null}
      </div>
    )
  }

  function renderDataItems(
    entries: ListData<string>,
    group?: ReturnType<typeof lb.group>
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
            mix={lb.separator()}
          />
        )
      }
      const groupId = `group-${entry.label}`
      const section = lb.group({ id: groupId })
      return (
        <div key={entry.label} class="group" mix={section}>
          <div class="label" mix={section.label()}>
            {entry.label}
          </div>
          {renderDataItems(entry.items, section)}
        </div>
      )
    })
  }

  return () => {
    if (controlled || (data && !long && !grouped)) {
      lb.setOptions({
        ...(controlled && { value }),
        ...(data && !long && !grouped && { items: list }),
      })
    }
    const lbFormInput = lb.formInput()
    const lbRoot = lb.root()
    const listboxEl = (
      <>
        <div class="listbox" aria-label={f.label} mix={lbRoot}>
          {data
            ? renderDataItems((lbRoot.state.items ?? []) as ListData<string>)
            : long
              ? longToppings().map((item) => renderItem(item))
              : grouped
                ? f.groups.map((group, index) => {
                    const groupId = `group-${group.label}`
                    const section = lb.group({ id: groupId })
                    return (
                      <>
                        {index > 0 ? (
                          <div class="separator" mix={lb.separator()} />
                        ) : null}
                        <div key={group.label} class="group" mix={section}>
                          <div class="label" mix={section.label()}>
                            {group.label}
                          </div>
                          {group.items.map((item) => renderItem(item, section))}
                        </div>
                      </>
                    )
                  })
                : list.map((item) => renderItem(item))}
        </div>
        {lbFormInput.present ? (
          <>
            <textarea mix={lbFormInput} />
            {lbFormInput.state.values.map((key) => (
              <input key={key} mix={lb.valueInput(key)} />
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
            submitted = serializeForm(event.currentTarget)
            handle.update()
          })}
        >
          {fieldset ? <fieldset disabled>{listboxEl}</fieldset> : listboxEl}
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
        </form>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
        <output role="status" aria-label="Reason">
          {reason}
        </output>
        <output role="status" aria-label="Submitted">
          {submitted}
        </output>
        <button
          mix={on("click", () => {
            controller.clear()
          })}
        >
          {f.clear}
        </button>
        <button
          mix={on("click", () => {
            controller.selectAll()
          })}
        >
          {f.selectAll}
        </button>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
