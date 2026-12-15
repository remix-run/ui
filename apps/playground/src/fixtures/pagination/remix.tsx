import { createRoot, on, type Handle } from "remix/component"
import {
  createPagination,
  createPaginationController,
} from "@ui-sdk/remix/pagination"
import {
  paginationAction,
  paginationFixture as f,
  paginationOptions,
} from "tests/fixtures/pagination.ts"

const pages = createPaginationController()

function Fixture(handle: Handle) {
  const { controlled, cancel, rekey, defaultPage, ...options } =
    paginationOptions()
  let action = ""
  let page = defaultPage ?? 1

  const pagination = createPagination(handle, {
    controller: pages,
    ...options,
    ...(controlled ? { page } : { defaultPage }),
    onPageChange(next, details) {
      if (next === cancel) {
        return details.cancel()
      }
      page = next
      action = paginationAction(next, details.reason)
      handle.update()
    },
  })

  return () => {
    if (controlled) {
      pagination.setOptions({ page })
    }
    const paginationList = pagination.list()
    const items = paginationList.state.items
    const isLink = Boolean(options.getHref)
    return (
      <div class="fixture">
        <button>Before</button>
        <nav aria-label={f.label} class="pagination" mix={pagination.root()}>
          <ul
            class="pagination-list"
            key={rekey ? page : undefined}
            mix={paginationList}
          >
            <li mix={pagination.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.first}
                  mix={pagination.first()}
                >
                  «
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.first}
                  mix={pagination.first()}
                >
                  «
                </button>
              )}
            </li>
            <li mix={pagination.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.previous}
                  mix={pagination.previous()}
                >
                  ‹
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.previous}
                  mix={pagination.previous()}
                >
                  ‹
                </button>
              )}
            </li>
            {items.map((item) => (
              <li key={item} mix={pagination.item()}>
                {typeof item === "number" ? (
                  isLink ? (
                    <a
                      class="pagination-link"
                      mix={pagination.link({ page: item })}
                    >
                      {item}
                    </a>
                  ) : (
                    <button
                      class="pagination-link"
                      mix={pagination.link({ page: item })}
                    >
                      {item}
                    </button>
                  )
                ) : (
                  <span class="pagination-ellipsis" mix={pagination.ellipsis()}>
                    …
                  </span>
                )}
              </li>
            ))}
            <li mix={pagination.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.next}
                  mix={pagination.next()}
                >
                  ›
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.next}
                  mix={pagination.next()}
                >
                  ›
                </button>
              )}
            </li>
            <li mix={pagination.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.last}
                  mix={pagination.last()}
                >
                  »
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.last}
                  mix={pagination.last()}
                >
                  »
                </button>
              )}
            </li>
          </ul>
        </nav>
        <button
          mix={on("click", () => {
            pages.setPage(f.controller.page)
          })}
        >
          {f.controller.label}
        </button>
        <button>After</button>
        <output role="status" aria-label="Last action">
          {action}
        </output>
      </div>
    )
  }
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
