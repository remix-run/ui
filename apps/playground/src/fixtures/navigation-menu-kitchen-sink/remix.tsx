import { createRoot, on, type Handle } from "remix/component"
import {
  createNavigationMenu,
  type NavigationMenuOptions,
} from "@ui-sdk/remix/navigation-menu"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import {
  hasViewport,
  href,
  items,
  moreLinks,
  nestedLinks,
  type Item,
  type Variant,
} from "./variants"

type Navigation = ReturnType<typeof createNavigationMenu>

function Chevron() {
  return () => (
    <svg
      class={classes.chevron}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 4.5 6 7.5l3-3"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
    </svg>
  )
}

function Link(
  handle: Handle<{
    menu: Navigation
    variant: Variant
    label: string
    description?: string
    closeOnSelect?: boolean
  }>
) {
  return () => {
    const { menu, variant, label, description, closeOnSelect } = handle.props
    return (
      <li>
        <a
          class={classes.link}
          href={href(variant, label)}
          mix={menu.link({ closeOnSelect })}
        >
          <span class={classes.linkTitle}>{label}</span>
          {description && (
            <span class={classes.linkDescription}>{description}</span>
          )}
        </a>
      </li>
    )
  }
}

function Nested(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const menu = createNavigationMenu(handle, {
    orientation: "vertical",
    onValueChange(value, { reason }) {
      env.log(`nested valueChange ${value} (${reason})`)
    },
  })
  const learn = { value: "learn" }
  return () => {
    const section = menu.item(learn)
    const menuContent = section.content()
    return (
      <nav class={classes.nestedRoot} mix={menu.root()}>
        <ul class={classes.list} mix={menu.list()}>
          <li mix={section}>
            <button class={classes.trigger} mix={section.trigger()}>
              Learn <Chevron />
            </button>
            {menuContent.present && (
              <div class={classes.nestedContent} mix={menuContent}>
                <ul class={classes.links}>
                  {nestedLinks.map((label) => (
                    <Link
                      key={label}
                      menu={menu}
                      variant={variant}
                      label={label}
                    />
                  ))}
                </ul>
              </div>
            )}
          </li>
        </ul>
      </nav>
    )
  }
}

function Panel(
  handle: Handle<{ menu: Navigation; variant: Variant; env: Env; item: Item }>
) {
  const { menu, variant, env, item } = handle.props
  let grown = false
  const first = item.value === "products"
  const closes = variant.options?.closeOnSelect ?? true
  const links =
    first && variant.body === "long"
      ? Array.from({ length: 30 }, (_, index) => ({
          label: `Product ${index + 1}`,
          description: "",
        }))
      : item.links
  const content = {
    ...variant.content,
    value: item.value,
    anchor: hasViewport(variant) ? undefined : env.anchor,
  }
  return () => {
    const menuContent = menu.content(content)
    return menuContent.present ? (
      <div
        class={classes.content(variant, item.value, first && grown)}
        mix={menuContent}
      >
        <ul class={classes.links}>
          {links.map((link, index) => (
            <Link
              key={link.label}
              menu={menu}
              variant={variant}
              label={link.label}
              description={link.description}
              closeOnSelect={
                variant.linkCloseOnSelect && index === 0 ? !closes : undefined
              }
            />
          ))}
          {grown &&
            moreLinks.map((label) => (
              <Link key={label} menu={menu} variant={variant} label={label} />
            ))}
        </ul>
        {first && variant.body === "dynamic" && (
          <button
            class={classes.more}
            mix={on("click", () => {
              grown = !grown
              handle.update()
            })}
          >
            {grown ? "Show less" : "Show more"}
          </button>
        )}
        {first && variant.body === "nested" && (
          <Nested variant={variant} env={env} />
        )}
      </div>
    ) : null
  }
}

function NavigationMenu(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  let value: string | null = null
  const viewport = hasViewport(variant)
  const viewportProps = { ...variant.viewport, anchor: env.anchor }

  function settings() {
    return {
      ...variant.options,
      ...(variant.controlled && { value }),
      container: env.container,
      controller: env.controller,
      onValueChange(next, details) {
        env.log(`valueChange ${next} (${details.reason})`)
        if (variant.controlled && !details.canceled) {
          setValue(next)
        }
      },
      onOpenChangeComplete: (open) => env.log(`openChangeComplete ${open}`),
    } satisfies NavigationMenuOptions
  }
  const menu = createNavigationMenu(handle, settings())
  function setValue(next: string | null) {
    value = next
    if (env.select) {
      env.select.value = next ?? ""
    }
    handle.update()
  }
  env.select?.addEventListener(
    "change",
    () => setValue(env.select?.value || null),
    { signal: handle.signal }
  )
  return () => {
    menu.setOptions(settings())
    const viewportPart = menu.viewport(viewportProps)
    const panels = menu.state.viewport
      ? items.filter((item) => menu.api.internal.inViewport(item.value))
      : []
    return (
      <nav
        id={env.navId}
        aria-label={`Main ${variant.id}`}
        class={classes.root}
        mix={menu.root()}
      >
        <ul class={classes.list} mix={menu.list()}>
          {items.map((item) => (
            <li key={item.value} mix={menu.item(item.value)}>
              <button
                class={classes.trigger}
                mix={menu.trigger({
                  value: item.value,
                  disabled: variant.disabled === item.value,
                })}
              >
                {item.label} <Chevron />
              </button>
              {!panels.includes(item) && (
                <Panel menu={menu} variant={variant} env={env} item={item} />
              )}
            </li>
          ))}
          <li mix={menu.item("pricing")}>
            <a
              class={classes.topLink}
              href={href(variant, "pricing")}
              mix={menu.link({ current: variant.activeLink !== false })}
            >
              Pricing
            </a>
          </li>
        </ul>
        <div class={classes.indicator} mix={menu.indicator()} />
        {viewport && viewportPart.present && (
          <div class={classes.viewport(variant.animation)} mix={viewportPart}>
            {panels.map((item) => (
              <Panel
                key={item.value}
                menu={menu}
                variant={variant}
                env={env}
                item={item}
              />
            ))}
          </div>
        )}
      </nav>
    )
  }
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) => {
    queueMicrotask(() => {
      createRoot(slot).render(<NavigationMenu variant={variant} env={env} />)
    })
  })
}

export { mount }
