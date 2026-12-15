import type { Handle } from "remix/component"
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
  const menu = createNavigationMenu(handle)
  return () => (
    <div dir="rtl">
      <nav aria-label="الرئيسية" mix={menu}>
        <ul mix={menu.list()}>
          {sections.map(({ value, label }) => {
            const section = menu.item(value)
            return (
              <li key={value} mix={section}>
                <button mix={section.trigger()}>
                  {label}
                  <Icon icon={ChevronDown} />
                </button>
              </li>
            )
          })}
          <li mix={menu.item("docs")}>
            <a href="#" mix={menu.link()}>
              المستندات
            </a>
          </li>
        </ul>
        <div mix={menu.viewport({ sideOffset: 8 })}>
          {sections.map(({ value, links }) => (
            <div key={value} mix={menu.item(value).content()}>
              <ul>
                {links.map((link) => (
                  <li key={link.title}>
                    <a href={link.href} mix={menu.link()}>
                      <span>{link.title}</span>
                      <span data-slot="hint">{link.description}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </div>
  )
}

export { Example }
