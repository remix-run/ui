import { createDrawer } from "@ui-sdk/remix/drawer"
import { type Handle } from "@remix-run/component"

const links = ["الرئيسية", "الطلبات", "المنتجات", "العملاء", "الإعدادات"]
function Example(handle: Handle) {
  const drawer = createDrawer(handle, {
    side: "start",
    onChange: () => handle.update(),
  })
  return () => (
    <div dir="rtl">
      <button mix={drawer.mix.trigger()}>القائمة</button>
      {drawer.backdrop().present ? <div mix={drawer.mix.backdrop()} /> : null}
      {drawer.content().present ? (
        <div mix={drawer.mix.content()}>
          <div data-slot="stack">
            <h2 mix={drawer.mix.title()}>القائمة</h2>
            <p mix={drawer.mix.description()}>اسحبها نحو حافتها لإغلاقها.</p>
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
          <button data-variant="solid" mix={drawer.mix.close()}>
            إغلاق
          </button>
        </div>
      ) : null}
    </div>
  )
}

export { Example }
