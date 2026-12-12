import { createRoot, on, type Handle } from "@remix-run/component"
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
  let syncing = false

  const buildOptions = () => ({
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
    onValueChange: (
      next: string | string[] | null,
      details: { reason: string; cancel: () => void }
    ) => {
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

  const lb = createListbox(handle, {
    ...buildOptions(),
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  handle.queueTask(() => {
    if (handle.signal.aborted) {
      return
    }
    const stopItems = onItemsChange(changedToppings, (next) => {
      list = next
      if (data) {
        lb.instance.setOptions({ ...buildOptions(), id: lb.instance.id })
      }
      handle.update()
    })
    handle.signal.addEventListener("abort", stopItems, { once: true })
  })

  function renderItem(item: ListboxFixtureItem, group?: string) {
    const indProps = { id: `ind-${item.value}`, item: item.value }
    return (
      <div
        key={item.value}
        class="item"
        mix={lb.mix.item(item.value, {
          disabled: item.disabled,
          group,
        })}
      >
        <span class="icon" mix={lb.mix.itemIcon()} />
        {item.label}
        {lb.itemIndicator(indProps).present ? (
          <span class="indicator" mix={lb.mix.itemIndicator(indProps)}>
            ✓
          </span>
        ) : null}
      </div>
    )
  }

  function renderDataItems(entries: ListData<string>, group?: string) {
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
            mix={lb.mix.separator()}
          />
        )
      }
      const groupId = `group-${entry.label}`
      return (
        <div
          key={entry.label}
          class="group"
          mix={lb.mix.group({ id: groupId })}
        >
          <div
            class="label"
            mix={lb.mix.groupLabel({ id: groupId, group: groupId })}
          >
            {entry.label}
          </div>
          {renderDataItems(entry.items, groupId)}
        </div>
      )
    })
  }

  return () => {
    if (controlled) {
      syncing = true
      try {
        lb.instance.setOptions({ ...buildOptions(), id: lb.instance.id })
      } finally {
        syncing = false
      }
    }

    const listboxEl = (
      <>
        <div class="listbox" aria-label={f.label} mix={lb.mix.root()}>
          {data
            ? renderDataItems((lb.root.items ?? []) as ListData<string>)
            : long
              ? longToppings().map((item) => renderItem(item))
              : grouped
                ? f.groups.map((group, index) => {
                    const groupId = `group-${group.label}`
                    return (
                      <>
                        {index > 0 ? (
                          <div class="separator" mix={lb.mix.separator()} />
                        ) : null}
                        <div
                          key={group.label}
                          class="group"
                          mix={lb.mix.group({ id: groupId })}
                        >
                          <div
                            class="label"
                            mix={lb.mix.groupLabel({
                              id: groupId,
                              group: groupId,
                            })}
                          >
                            {group.label}
                          </div>
                          {group.items.map((item) => renderItem(item, groupId))}
                        </div>
                      </>
                    )
                  })
                : list.map((item) => renderItem(item))}
        </div>
        {lb.formInput.present ? (
          <>
            <textarea mix={lb.mix.formInput()} />
            {lb.state.multiple
              ? (lb.api.internal.serialized() as string[]).map((key) => (
                  <input key={key} mix={lb.mix.valueInput(key, { id: key })} />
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
