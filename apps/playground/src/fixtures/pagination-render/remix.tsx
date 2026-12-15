import {
  createRoot,
  ref,
  type MixInput,
  type RemixNode,
  type Handle,
} from "remix/component"
import { createPagination } from "@ui-sdk/remix/pagination"

function RouterLink(
  handle: Handle<{
    class: string
    part: MixInput<HTMLAnchorElement>
    target?: number | null
    children: RemixNode
  }>
) {
  const route = ref((node: HTMLAnchorElement, signal) => {
    node.ownerDocument.addEventListener(
      "click",
      (event) => {
        if (
          event.defaultPrevented ||
          !node.contains(event.target as Node) ||
          !node.href
        ) {
          return
        }
        event.preventDefault()
        history.pushState(null, "", node.href)
      },
      { signal }
    )
  })
  return () => {
    const { class: className, part, target, children } = handle.props
    return (
      <a
        class={className}
        data-target={target ?? undefined}
        mix={[part, route]}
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
    onPageChange(page, details) {
      if (page === 4) {
        details.cancel()
        return
      }
      action = `page: ${page}`
    },
  })
  return () => {
    const pagesList = pages.list()
    const pagesNext = pages.next()
    return (
      <div class="fixture">
        <button>Before</button>
        <nav aria-label="Results pages" mix={pages.root()}>
          <ul class="pagination-list" mix={pagesList}>
            <li mix={pages.item()}>
              <RouterLink class="pagination-step" part={pages.previous()}>
                Previous
              </RouterLink>
            </li>
            {pagesList.state.items.map((page) => {
              if (typeof page !== "number") {
                return (
                  <li key={page} mix={pages.item()}>
                    <span mix={pages.ellipsis()}>…</span>
                  </li>
                )
              }
              const link = pages.link({ page })
              const { current } = link.state
              return (
                <li key={page} mix={pages.item()}>
                  <RouterLink
                    class={`pagination-link ${current ? "is-active" : "is-inactive"}`}
                    part={link}
                  >
                    {page}
                    {current && <span aria-hidden="true">•</span>}
                  </RouterLink>
                </li>
              )
            })}
            <li mix={pages.item()}>
              <RouterLink
                class="pagination-step"
                target={pagesNext.state.page}
                part={pagesNext}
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
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { mount }
