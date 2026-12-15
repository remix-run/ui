import { createRoot, type Handle, type RemixNode } from "remix/component"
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
  const pagination = createPagination(handle, {
    ...variant.options,
    ...(variant.controlled && { page }),
    getHref: variant.links
      ? (target) => `#kitchen-${variant.id}-${target}`
      : undefined,
    controller,
    onPageChange(next, details) {
      if (variant.cancel) {
        return details.cancel()
      }
      if (variant.controlled) {
        page = next
        handle.update()
      }
      env.log(`pageChange ${next} (${details.reason}, ${details.source})`)
    },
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
      <li mix={pagination.item()}>
        {variant.links ? (
          <a class={classes.step} aria-label={label} mix={pagination[name]()}>
            {children}
          </a>
        ) : (
          <button
            class={classes.step}
            aria-label={label}
            mix={pagination[name]()}
          >
            {children}
          </button>
        )}
      </li>
    )
  }

  return () => {
    if (variant.controlled) {
      pagination.setOptions({ page })
    }
    const paginationList = pagination.list()
    return (
      <nav aria-label={variant.title} mix={pagination.root()}>
        <ul class={classes.list} mix={paginationList}>
          {!text && step("first", "«", "First page")}
          {step(
            "previous",
            text ? "‹ Previous" : "‹",
            text ? undefined : "Previous page"
          )}
          {paginationList.state.items.map((item) => (
            <li key={item} mix={pagination.item()}>
              {typeof item === "number" ? (
                variant.links ? (
                  <a class={classes.link} mix={pagination.link({ page: item })}>
                    {item}
                  </a>
                ) : (
                  <button
                    class={classes.link}
                    mix={pagination.link({ page: item })}
                  >
                    {item}
                  </button>
                )
              ) : (
                <span class={classes.ellipsis} mix={pagination.ellipsis()}>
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
}

function mount(root: HTMLElement) {
  kitchenSink(root, "remix", (slot, variant, env) =>
    createRoot(slot).render(<Pagination variant={variant} env={env} />)
  )
}

export { mount }
