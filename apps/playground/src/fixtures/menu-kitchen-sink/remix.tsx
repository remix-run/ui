import {
  createRoot,
  on,
  type Handle,
  type RemixNode,
} from "@remix-run/component"
import {
  createMenu,
  type MenuContentProps,
  type MenuData,
  type MenuDataItem,
  type MenuOptions,
} from "@ui-sdk/remix/menu"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

type Menu = ReturnType<typeof createMenu>
type Presentation = {
  popup: string
  item: string
  separator: string
  groupLabel?: string
  indicator?: string
  chevron?: string
}

function Submenu(
  handle: Handle<{
    parent: Menu
    item: Extract<MenuDataItem, { type: "submenu" }>
    presentation: Presentation
  }>
) {
  const { parent } = handle.props
  const submenu = createMenu(handle, {
    parent: parent.api,
    onChange: () => handle.update(),
  })
  return () => {
    const { item, presentation } = handle.props
    return (
      <>
        <div
          class={presentation.item}
          mix={submenu.mix.trigger({ disabled: item.disabled })}
        >
          {item.label}
          {presentation.chevron && (
            <span aria-hidden="true" class={presentation.chevron}>
              ›
            </span>
          )}
        </div>
        <MenuEntries
          menu={submenu}
          items={item.items}
          presentation={presentation}
        />
      </>
    )
  }
}

function renderItems(
  menu: Menu,
  items: MenuData,
  presentation: Presentation,
  path: string
): RemixNode {
  return items.map((entry, index) => {
    const item =
      typeof entry === "string" ? { value: entry, label: entry } : entry
    const id = `${path}-${index}`
    switch (item.type) {
      case undefined:
      case "item":
        return (
          <div
            key={item.value}
            class={presentation.item}
            mix={menu.mix.item(item.value, {
              label: item.label,
              disabled: item.disabled,
              shortcut: item.shortcut,
              closeOnSelect: item.closeOnSelect,
              destructive: item.destructive,
            })}
          >
            {item.label}
          </div>
        )
      case "separator":
        return (
          <div
            key={id}
            class={presentation.separator}
            mix={menu.mix.separator()}
          />
        )
      case "group":
        return (
          <div key={id} mix={menu.mix.group({ id })}>
            {item.label && presentation.groupLabel && (
              <div
                class={presentation.groupLabel}
                mix={menu.mix.groupLabel({ group: id })}
              >
                {item.label}
              </div>
            )}
            {renderItems(menu, item.items, presentation, id)}
          </div>
        )
      case "checkbox":
        return (
          <div
            key={item.value}
            class={presentation.item}
            mix={menu.mix.checkboxItem(item.value, {
              label: item.label,
              disabled: item.disabled,
              checked: item.checked,
              defaultChecked: item.defaultChecked,
              closeOnSelect: item.closeOnSelect,
            })}
          >
            {presentation.indicator &&
              menu.itemIndicator({ item: "checkbox-item", itemKey: item.value })
                .present && (
                <span
                  class={presentation.indicator}
                  mix={menu.mix.itemIndicator({
                    item: "checkbox-item",
                    itemKey: item.value,
                  })}
                >
                  ✓
                </span>
              )}
            {item.label}
          </div>
        )
      case "radio-group":
        return (
          <div
            key={item.name}
            mix={menu.mix.radioGroup({
              id: item.name,
              name: item.name,
              value: item.value,
              defaultValue: item.defaultValue,
            })}
          >
            {item.label && presentation.groupLabel && (
              <div
                class={presentation.groupLabel}
                mix={menu.mix.groupLabel({ group: item.name })}
              >
                {item.label}
              </div>
            )}
            {item.items.map((radio) => (
              <div
                key={radio.value}
                class={presentation.item}
                mix={menu.mix.radioItem(radio.value, {
                  group: item.name,
                  label: radio.label,
                  disabled: radio.disabled,
                })}
              >
                {presentation.indicator &&
                  menu.itemIndicator({
                    item: "radio-item",
                    itemKey: radio.value,
                    group: item.name,
                  }).present && (
                    <span
                      class={presentation.indicator}
                      mix={menu.mix.itemIndicator({
                        item: "radio-item",
                        itemKey: radio.value,
                        group: item.name,
                      })}
                    >
                      •
                    </span>
                  )}
                {radio.label}
              </div>
            ))}
          </div>
        )
      case "submenu":
        return (
          <Submenu
            key={id}
            parent={menu}
            item={item}
            presentation={presentation}
          />
        )
    }
  })
}

function MenuEntries(
  handle: Handle<{
    menu: Menu
    items: MenuData
    presentation: Presentation
    content?: MenuContentProps
  }>
) {
  return () => {
    const { menu, items, presentation, content } = handle.props
    if (!menu.content(content).present) {
      return null
    }
    const body = (
      <div class={presentation.popup} mix={menu.mix.content(content)}>
        {renderItems(menu, items, presentation, "menu")}
      </div>
    )
    return menu.viewport.present ? (
      <div mix={menu.mix.viewport()}>{body}</div>
    ) : (
      body
    )
  }
}

function Menu(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  let open = false
  const presentation = { ...classes, popup: classes.content(variant.animation) }
  function settings() {
    return {
      ...variant.options,
      controller: env.controller,
      container: env.container,
      ...(variant.controlled && { open }),
      items: variant.mode === "data" ? variant.items : undefined,
      onOpenChange(next, details) {
        if (variant.controlled) {
          open = next
          sync()
        }
        env.log(`openChange ${next} (${details.reason})`)
      },
      onAction: (value) => env.log(`action ${value}`),
    } satisfies MenuOptions
  }

  const menu = createMenu(handle, {
    ...settings(),
    onChange: () => handle.update(),
  })
  const sync = () => {
    menu.instance.setOptions({ ...settings(), id: menu.instance.id })
    handle.update()
  }
  return () => (
    <div class="flex items-center gap-3">
      <button class={classes.trigger} mix={menu.mix.trigger()}>
        {variant.trigger ?? "Open"}
      </button>
      <MenuEntries
        menu={menu}
        items={variant.items}
        presentation={presentation}
        content={variant.content}
      />
      {variant.controlled && (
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
    </div>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    createRoot(slot).render(<Menu variant={variant} env={env} />)
  })
}

export { MenuEntries, mount }
