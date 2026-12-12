import type { Handle } from "@remix-run/component"
import { createResizable } from "@ui-sdk/remix/resizable"

function Example(handle: Handle) {
  const layout = createResizable(handle)
  const editor = createResizable(handle, { orientation: "vertical" })

  return () => (
    <div dir="rtl">
      <div mix={layout.mix.root()}>
        <div
          mix={layout.mix.panel({ id: "files", defaultSize: 35, minSize: 20 })}
        >
          <h3>الملفات</h3>
          <ul>
            <li>page.tsx</li>
            <li>layout.tsx</li>
            <li>globals.css</li>
          </ul>
        </div>
        <div aria-label="تغيير حجم الملفات" mix={layout.mix.handle()} />
        <div
          mix={layout.mix.panel({
            id: "workspace",
            defaultSize: 65,
            minSize: 40,
          })}
        >
          <div mix={editor.mix.root()}>
            <div
              mix={editor.mix.panel({
                id: "editor",
                defaultSize: 60,
                minSize: 30,
              })}
            >
              <h3>page.tsx</h3>
              <span data-slot="hint">حُفظ للتو</span>
            </div>
            <div aria-label="تغيير حجم المحرر" mix={editor.mix.handle()} />
            <div
              mix={editor.mix.panel({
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
