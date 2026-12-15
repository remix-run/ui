import { on, type Handle } from "remix/component"
import { createPagination } from "@ui-sdk/remix/pagination"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { getLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = getLog(handle)
  let page = 2
  let pageSize = 20
  const total = 95

  const pages = createPagination(handle, {
    total,
    pageSize,
    page,
    onPageChange(next) {
      page = next
      handle.update()
      log(`Page ${next}`)
    },
  })

  return () => {
    pages.setOptions({ pageSize, page })
    const list = pages.list()
    return (
      <div data-slot="stack">
        <div data-slot="row">
          <p>
            Showing {(page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, total)} of {total}
          </p>
          <label data-slot="label">
            Rows per page
            <select
              value={String(pageSize)}
              mix={on("change", (event) => {
                pageSize = Number(event.currentTarget.value)
                page = 1
                handle.update()
                log(`${pageSize} rows per page`)
              })}
            >
              {[10, 20, 50].map((size) => (
                <option
                  key={size}
                  value={String(size)}
                  selected={size === pageSize}
                >
                  {size}
                </option>
              ))}
            </select>
          </label>
        </div>
        <nav aria-label="Pagination" mix={pages}>
          <ul mix={list}>
            <li mix={pages.item()}>
              <button data-variant="ghost" mix={pages.previous()}>
                <Icon icon={ChevronLeft} />
                <span data-slot="visually-hidden">Previous</span>
              </button>
            </li>
            {list.state.items.map((item) => (
              <li key={item} mix={pages.item()}>
                {typeof item === "number" ? (
                  <button data-variant="ghost" mix={pages.link({ page: item })}>
                    {item}
                  </button>
                ) : (
                  <span mix={pages.ellipsis()}>
                    <Icon icon={Ellipsis} />
                  </span>
                )}
              </li>
            ))}
            <li mix={pages.item()}>
              <button data-variant="ghost" mix={pages.next()}>
                <span data-slot="visually-hidden">Next</span>
                <Icon icon={ChevronRight} />
              </button>
            </li>
          </ul>
        </nav>
      </div>
    )
  }
}

export { Example }
