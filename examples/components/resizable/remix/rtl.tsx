import type { Handle } from "remix/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle)
  const editor = createResizable(handle, { orientation: "vertical" })

  return () => (
    <div dir="rtl">
      <div mix={layout}>
        <div mix={layout.panel({ id: "files", defaultSize: 35, minSize: 20 })}>
          <h3>الملفات</h3>
          <ul>
            <li>page.tsx</li>
            <li>layout.tsx</li>
            <li>globals.css</li>
          </ul>
        </div>
        <div aria-label="تغيير حجم الملفات" mix={layout.handle()} />
        <div
          mix={layout.panel({
            id: "workspace",
            defaultSize: 65,
            minSize: 40,
          })}
        >
          <div mix={editor}>
            <div
              mix={editor.panel({
                id: "editor",
                defaultSize: 60,
                minSize: 30,
              })}
            >
              <h3>page.tsx</h3>
              <span data-slot="hint">حُفظ للتو</span>
            </div>
            <div aria-label="تغيير حجم المحرر" mix={editor.handle()} />
            <div
              mix={editor.panel({
                id: "terminal",
                defaultSize: 40,
                minSize: 30,
              })}
            >
              <h3>الطرفية</h3>
              <span data-slot="hint">جاهز على المنفذ 3000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
