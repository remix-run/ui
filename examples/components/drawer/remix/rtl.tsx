import { createDrawer } from "@ui-sdk/remix/drawer"
import { type Handle } from "remix/component"

const links = ["الرئيسية", "الطلبات", "المنتجات", "العملاء", "الإعدادات"]
function Example(handle: Handle) {
  const drawer = createDrawer(handle, {
    side: "start",
  })
  return () => (
    <div dir="rtl">
      <button mix={drawer.trigger()}>القائمة</button>
      <div mix={drawer.backdrop()} />
      <div mix={drawer.content()}>
        <div data-slot="stack">
          <h2 mix={drawer.title()}>القائمة</h2>
          <p mix={drawer.description()}>اسحبها نحو حافتها لإغلاقها.</p>
        </div>
        <nav aria-label="الأقسام">
          <ul>
            {links.map((link) => (
              <li key={link}>
                <a href="https://example.com">{link}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button data-variant="solid" mix={drawer.close()}>
          إغلاق
        </button>
      </div>
    </div>
  )
}

export { Example }
