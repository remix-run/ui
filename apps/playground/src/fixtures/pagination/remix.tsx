import { createRoot, on, type Handle } from "@remix-run/component"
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

  const buildOptions = () => ({
    controller: pages,
    ...options,
    ...(controlled ? { page } : { defaultPage }),
    onPageChange(
      next: number,
      details: { cancel: () => void; reason: string }
    ) {
      if (next === cancel) {
        return details.cancel()
      }
      page = next
      action = paginationAction(next, details.reason)
      if (controlled) {
        pagination.instance.setOptions({
          ...buildOptions(),
          id: pagination.instance.id,
        })
      }
      handle.update()
    },
  })

  const pagination = createPagination(handle, {
    ...buildOptions(),
    onChange: () => handle.update(),
  })

  return () => {
    const items = pagination.list.items
    const isLink = Boolean(options.getHref)
    return (
      <div class="fixture">
        <button>Before</button>
        <nav
          aria-label={f.label}
          class="pagination"
          mix={pagination.mix.root()}
        >
          <ul
            class="pagination-list"
            key={rekey ? page : undefined}
            mix={pagination.mix.list()}
          >
            <li mix={pagination.mix.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.first}
                  mix={pagination.mix.first()}
                >
                  «
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.first}
                  mix={pagination.mix.first()}
                >
                  «
                </button>
              )}
            </li>
            <li mix={pagination.mix.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.previous}
                  mix={pagination.mix.previous()}
                >
                  ‹
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.previous}
                  mix={pagination.mix.previous()}
                >
                  ‹
                </button>
              )}
            </li>
            {items.map((item) => (
              <li key={item} mix={pagination.mix.item()}>
                {typeof item === "number" ? (
                  isLink ? (
                    <a
                      class="pagination-link"
                      mix={pagination.mix.link({ page: item })}
                    >
                      {item}
                    </a>
                  ) : (
                    <button
                      class="pagination-link"
                      mix={pagination.mix.link({ page: item })}
                    >
                      {item}
                    </button>
                  )
                ) : (
                  <span
                    class="pagination-ellipsis"
                    mix={pagination.mix.ellipsis()}
                  >
                    …
                  </span>
                )}
              </li>
            ))}
            <li mix={pagination.mix.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.next}
                  mix={pagination.mix.next()}
                >
                  ›
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.next}
                  mix={pagination.mix.next()}
                >
                  ›
                </button>
              )}
            </li>
            <li mix={pagination.mix.item()}>
              {isLink ? (
                <a
                  class="pagination-step"
                  aria-label={f.last}
                  mix={pagination.mix.last()}
                >
                  »
                </a>
              ) : (
                <button
                  class="pagination-step"
                  aria-label={f.last}
                  mix={pagination.mix.last()}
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
