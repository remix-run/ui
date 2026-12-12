import { on, type Handle } from "@remix-run/component"
import { createPagination } from "@ui-sdk/remix/pagination"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide"
import { Icon } from "../../../shared/remix/icon"
import { useLog } from "../../../shared/remix/log"

function Example(handle: Handle) {
  const log = useLog(handle)
  let page = 2
  let pageSize = 20
  const total = 95
  const options = () => ({
    total,
    pageSize,
    page,
    onPageChange(next: number) {
      page = next
      update()
      log(`Page ${next}`)
    },
  })
  const pages = createPagination(handle, {
    ...options(),
    onChange: () => handle.update(),
  })

  function update() {
    pages.instance.setOptions({ ...options(), id: pages.instance.id })
    handle.update()
  }

  return () => (
    <div data-slot="stack">
      <div data-slot="row">
        <p>
          Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)}{" "}
          of {total}
        </p>
        <label data-slot="label">
          Rows per page
          <select
            value={String(pageSize)}
            mix={on("change", (event) => {
              pageSize = Number(event.currentTarget.value)
              page = 1
              update()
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
      <nav aria-label="Pagination" mix={pages.mix.root()}>
        <ul mix={pages.mix.list()}>
          <li mix={pages.mix.item()}>
            <button data-variant="ghost" mix={pages.mix.previous()}>
              <Icon icon={ChevronLeft} />
              <span data-slot="visually-hidden">Previous</span>
            </button>
          </li>
          {pages.list.items.map((item) => (
            <li key={item} mix={pages.mix.item()}>
              {typeof item === "number" ? (
                <button
                  data-variant="ghost"
                  mix={pages.mix.link({ page: item })}
                >
                  {item}
                </button>
              ) : (
                <span mix={pages.mix.ellipsis()}>
                  <Icon icon={Ellipsis} />
                </span>
              )}
            </li>
          ))}
          <li mix={pages.mix.item()}>
            <button data-variant="ghost" mix={pages.mix.next()}>
              <span data-slot="visually-hidden">Next</span>
              <Icon icon={ChevronRight} />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export { Example }
