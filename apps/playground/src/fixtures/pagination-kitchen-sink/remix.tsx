import { createRoot, type Handle, type RemixNode } from "@remix-run/component"
import {
  createPagination,
  createPaginationController,
} from "@ui-sdk/remix/pagination"
import * as classes from "./classes"
import { kitchenSink, type Env } from "./shell"
import type { Variant } from "./variants"

function Pagination(handle: Handle<{ variant: Variant; env: Env }>) {
  const { variant, env } = handle.props
  const controller = variant.controller
    ? createPaginationController()
    : undefined
  let page = 1
  const options = () => ({
    ...variant.options,
    ...(variant.controlled && { page }),
    getHref: variant.links
      ? (target: number) => `#kitchen-${variant.id}-${target}`
      : undefined,
    controller,
    onPageChange(
      next: number,
      details: { cancel: () => void; reason: string; source: string }
    ) {
      if (variant.cancel) {
        return details.cancel()
      }
      if (variant.controlled) {
        page = next
        pagination.instance.setOptions({
          ...options(),
          id: pagination.instance.id,
        })
      }
      env.log(`pageChange ${next} (${details.reason}, ${details.source})`)
    },
  })
  const pagination = createPagination(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  if (controller) {
    env.controls([
      ["next()", () => controller.next()],
      ["previous()", () => controller.previous()],
      ["first()", () => controller.first()],
      ["last()", () => controller.last()],
      ["setPage(5)", () => controller.setPage(5)],
      ["getPage()", () => controller.getPage()],
      ["getPageCount()", () => controller.getPageCount()],
    ])
  }

  const text = variant.steps === "text"
  function step(
    name: "first" | "last" | "next" | "previous",
    children: RemixNode,
    label?: string
  ) {
    return (
      <li mix={pagination.mix.item()}>
        {variant.links ? (
          <a
            class={classes.step}
            aria-label={label}
            mix={pagination.mix[name]()}
          >
            {children}
          </a>
        ) : (
          <button
            class={classes.step}
            aria-label={label}
            mix={pagination.mix[name]()}
          >
            {children}
          </button>
        )}
      </li>
    )
  }

  return () => (
    <nav aria-label={variant.title} mix={pagination.mix.root()}>
      <ul class={classes.list} mix={pagination.mix.list()}>
        {!text && step("first", "«", "First page")}
        {step(
          "previous",
          text ? "‹ Previous" : "‹",
          text ? undefined : "Previous page"
        )}
        {pagination.list.items.map((item) => (
          <li key={item} mix={pagination.mix.item()}>
            {typeof item === "number" ? (
              variant.links ? (
                <a
                  class={classes.link}
                  mix={pagination.mix.link({ page: item })}
                >
                  {item}
                </a>
              ) : (
                <button
                  class={classes.link}
                  mix={pagination.mix.link({ page: item })}
                >
                  {item}
                </button>
              )
            ) : (
              <span class={classes.ellipsis} mix={pagination.mix.ellipsis()}>
                …
              </span>
            )}
          </li>
        ))}
        {step("next", text ? "Next ›" : "›", text ? undefined : "Next page")}
        {!text && step("last", "»", "Last page")}
      </ul>
    </nav>
  )
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Pagination variant={variant} env={env} />)
  )
}

export { mount }
