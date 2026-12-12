import type { Handle } from "@remix-run/component"
import { createPagination } from "@ui-sdk/remix/pagination"
import { ArrowLeft, ArrowRight } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const pages = createPagination(handle, {
    pageCount: 10,
    onChange: () => handle.update(),
  })
  return () => {
    const previous = pages.previous
    const next = pages.next
    return (
      <nav aria-label="Pagination" mix={pages.mix.root()}>
        <ul mix={pages.mix.list()}>
          <li mix={pages.mix.item()}>
            <button
              aria-label="Previous page"
              title={
                previous.disabled ? undefined : `Go to page ${previous.page}`
              }
              mix={pages.mix.previous()}
            >
              <Icon icon={ArrowLeft} />
              {!previous.disabled && (
                <span aria-hidden="true">{previous.page}</span>
              )}
            </button>
          </li>
          {pages.list.items.map((item) => (
            <li key={item} mix={pages.mix.item()}>
              {typeof item === "number" ? (
                <button mix={pages.mix.link({ page: item })}>
                  {pages.link({ page: item }).current ? `Page ${item}` : item}
                </button>
              ) : (
                <span mix={pages.mix.ellipsis()}>…</span>
              )}
            </li>
          ))}
          <li mix={pages.mix.item()}>
            <button
              aria-label="Next page"
              title={next.disabled ? undefined : `Go to page ${next.page}`}
              mix={pages.mix.next()}
            >
              {!next.disabled && <span aria-hidden="true">{next.page}</span>}
              <Icon icon={ArrowRight} />
            </button>
          </li>
        </ul>
      </nav>
    )
  }
}

export { Example }
