import type { Handle } from "remix/component"
import { createPagination } from "@ui-sdk/remix/pagination"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const pages = createPagination(handle, {
    pageCount: 10,
  })
  return () => {
    const list = pages.list()
    return (
      <div dir="rtl">
        <nav aria-label="ترقيم الصفحات" mix={pages}>
          <ul mix={list}>
            <li mix={pages.item()}>
              <button data-variant="ghost" mix={pages.previous()}>
                <Icon icon={ChevronLeft} />
                <span data-slot="visually-hidden">السابق</span>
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
                <span data-slot="visually-hidden">التالي</span>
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
