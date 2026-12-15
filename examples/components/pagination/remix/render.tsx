import type { Handle } from "remix/component"
import { createPagination } from "@ui-sdk/remix/pagination"
import { ArrowLeft, ArrowRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const pages = createPagination(handle, {
    pageCount: 10,
  })
  return () => {
    const previous = pages.previous()
    const next = pages.next()
    const list = pages.list()
    return (
      <nav aria-label="Pagination" mix={pages}>
        <ul mix={list}>
          <li mix={pages.item()}>
            <button
              aria-label="Previous page"
              title={
                previous.state.disabled
                  ? undefined
                  : `Go to page ${previous.state.page}`
              }
              mix={previous}
            >
              <Icon icon={ArrowLeft} />
              {!previous.state.disabled && (
                <span aria-hidden="true">{previous.state.page}</span>
              )}
            </button>
          </li>
          {list.state.items.map((item) => {
            const link =
              typeof item === "number" ? pages.link({ page: item }) : null
            return (
              <li key={item} mix={pages.item()}>
                {link ? (
                  <button mix={link}>
                    {link.state.current ? `Page ${item}` : item}
                  </button>
                ) : (
                  <span mix={pages.ellipsis()}>…</span>
                )}
              </li>
            )
          })}
          <li mix={pages.item()}>
            <button
              aria-label="Next page"
              title={
                next.state.disabled
                  ? undefined
                  : `Go to page ${next.state.page}`
              }
              mix={next}
            >
              {!next.state.disabled && (
                <span aria-hidden="true">{next.state.page}</span>
              )}
              <Icon icon={ArrowRight} />
            </button>
          </li>
        </ul>
      </nav>
    )
  }
}

export { Example }
