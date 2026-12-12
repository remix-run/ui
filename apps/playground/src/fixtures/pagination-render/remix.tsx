import {
  createRoot,
  on,
  type MixInput,
  type RemixNode,
  type Handle,
} from "@remix-run/component"
import { createPagination } from "@ui-sdk/remix/pagination"

function RouterLink(
  handle: Handle<{
    class: string
    part: MixInput<HTMLAnchorElement>
    target?: number | null
    children: RemixNode
  }>
) {
  return () => {
    const { class: className, part, target, children } = handle.props
    return (
      <a
        class={className}
        data-target={target ?? undefined}
        mix={[
          part,
          on("click", (event) => {
            const { href } = event.currentTarget
            if (!event.defaultPrevented && href) {
              event.preventDefault()
              history.pushState(null, "", href)
            }
          }),
        ]}
      >
        {children}
      </a>
    )
  }
}

function Fixture(handle: Handle) {
  let action = ""
  const pages = createPagination(handle, {
    pageCount: 5,
    getHref: (page) => `#results-${page}`,
    onChange: () => handle.update(),
    onPageChange(page, details) {
      if (page === 4) {
        details.cancel()
        return
      }
      action = `page: ${page}`
    },
  })
  return () => (
    <div class="fixture">
      <button>Before</button>
      <nav aria-label="Results pages" mix={pages.mix.root()}>
        <ul class="pagination-list" mix={pages.mix.list()}>
          <li mix={pages.mix.item()}>
            <RouterLink class="pagination-step" part={pages.mix.previous()}>
              Previous
            </RouterLink>
          </li>
          {pages.list.items.map((page) => {
            if (typeof page !== "number") {
              return (
                <li key={page} mix={pages.mix.item()}>
                  <span mix={pages.mix.ellipsis()}>…</span>
                </li>
              )
            }
            const { current } = pages.link({ page })
            return (
              <li key={page} mix={pages.mix.item()}>
                <RouterLink
                  class={`pagination-link ${current ? "is-active" : "is-inactive"}`}
                  part={pages.mix.link({ page })}
                >
                  {page}
                  {current && <span aria-hidden="true">•</span>}
                </RouterLink>
              </li>
            )
          })}
          <li mix={pages.mix.item()}>
            <RouterLink
              class="pagination-step"
              target={pages.next.page}
              part={pages.mix.next()}
            >
              Next
            </RouterLink>
          </li>
        </ul>
      </nav>
      <button>After</button>
      <output role="status" aria-label="Last action">
        {action}
      </output>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
