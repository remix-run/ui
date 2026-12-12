import type { Handle } from "@remix-run/component"
import { createNavigationMenu } from "@ui-sdk/remix/navigation-menu"
import { ChevronDown } from "lucide"
import { Icon } from "../../../shared/remix/icon"

const sections = [
  {
    value: "guides",
    label: "الأدلة",
    links: [
      {
        title: "مقدمة",
        href: "#",
        description: "مكونات بلا أنماط بنواة واحدة لكل إطار عمل.",
      },
      {
        title: "التثبيت",
        href: "#",
        description: "أضف الحزمة لإطار عملك واعرض أول جزء.",
      },
      {
        title: "التنسيق",
        href: "#",
        description: "نسّق الأجزاء بسمات البيانات ومتغيرات CSS.",
      },
    ],
  },
  {
    value: "components",
    label: "المكونات",
    links: [
      {
        title: "مربع تنبيه",
        href: "#",
        description: "يطلب قرارًا قبل استخدام أي شيء آخر في الصفحة.",
      },
      {
        title: "بطاقة التمرير",
        href: "#",
        description: "معاينة لما يشير إليه الرابط.",
      },
      {
        title: "علامات التبويب",
        href: "#",
        description: "تعرض لوحة واحدة من المحتوى في كل مرة.",
      },
    ],
  },
]

function Example(handle: Handle) {
  const menu = createNavigationMenu(handle, { onChange: () => handle.update() })
  return () => (
    <div dir="rtl">
      <nav aria-label="الرئيسية" mix={menu.mix.root()}>
        <ul mix={menu.mix.list()}>
          {sections.map(({ value, label }) => (
            <li key={value} mix={menu.mix.item(value)}>
              <button mix={menu.mix.trigger({ value })}>
                {label}
                <Icon icon={ChevronDown} />
              </button>
            </li>
          ))}
          <li mix={menu.mix.item("docs")}>
            <a href="#" mix={menu.mix.link()}>
              المستندات
            </a>
          </li>
        </ul>
        {menu.viewport.present && (
          <div mix={menu.mix.viewport({ sideOffset: 8 })}>
            {sections.map(
              ({ value, links }) =>
                menu.content({ value }).present && (
                  <div key={value} mix={menu.mix.content({ value })}>
                    <ul>
                      {links.map((link) => (
                        <li key={link.title}>
                          <a href={link.href} mix={menu.mix.link()}>
                            <span>{link.title}</span>
                            <span data-slot="hint">{link.description}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
            )}
          </div>
        )}
      </nav>
    </div>
  )
}

export { Example }
