import type { Handle } from "@remix-run/component"
import { createPagination } from "@ui-sdk/remix/pagination"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide"
import { Icon } from "../../../shared/remix/icon"

function Example(handle: Handle) {
  const pages = createPagination(handle, {
    pageCount: 10,
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <nav aria-label="ترقيم الصفحات" mix={pages.mix.root()}>
        <ul mix={pages.mix.list()}>
          <li mix={pages.mix.item()}>
            <button data-variant="ghost" mix={pages.mix.previous()}>
              <Icon icon={ChevronLeft} />
              <span data-slot="visually-hidden">السابق</span>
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
              <span data-slot="visually-hidden">التالي</span>
              <Icon icon={ChevronRight} />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export { Example }
