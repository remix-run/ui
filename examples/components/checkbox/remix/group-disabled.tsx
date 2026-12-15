import { Check, Minus } from "lucide"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "remix/component"

const backups = [
  { value: "photos", label: "Photos" },
  { value: "documents", label: "Documents" },
  { value: "messages", label: "Messages" },
]
const folders = [
  { value: "desktop", label: "Desktop", disabled: true },
  { value: "projects", label: "Projects", disabled: false },
  { value: "downloads", label: "Downloads", disabled: false },
]
function CheckboxOption(
  handle: Handle<{
    value?: string
    parent?: boolean
    disabled?: boolean
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    value: handle.props.value,
    parent: handle.props.parent,
    disabled: handle.props.disabled,
  })
  return () => (
    <>
      <button mix={checkbox}>
        <span mix={checkbox.indicator()}>{handle.props.children}</span>
      </button>
      <checkbox.FormInput />
    </>
  )
}
function Example(handle: Handle) {
  const backup = createCheckboxGroup(handle, {
    defaultValue: ["photos", "documents"],
    disabled: true,
  })
  const sync = createCheckboxGroup(handle, {
    defaultValue: ["desktop"],
    allValues: folders.map((item) => item.value),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="stack">
        <h3 id="disabled-backups">Backups</h3>
        <p data-slot="hint">Managed by your organization.</p>
        <div aria-labelledby="disabled-backups" mix={backup.group()}>
          <backup.Context>
            {backups.map((item) => (
              <label data-slot="label" key={item.value}>
                <CheckboxOption value={item.value}>
                  <Icon icon={Check} />
                </CheckboxOption>
                {item.label}
              </label>
            ))}
          </backup.Context>
        </div>
      </div>
      <div data-slot="stack">
        <h3 id="disabled-folders">Sync folders</h3>
        <div aria-labelledby="disabled-folders" mix={sync.group()}>
          <sync.Context>
            <label data-slot="label">
              <CheckboxOption parent>
                <Icon icon={Check} />
                <Icon icon={Minus} />
              </CheckboxOption>
              Select all
            </label>
            <div data-slot="stack">
              {folders.map((item) => (
                <label data-slot="label" key={item.value}>
                  <CheckboxOption value={item.value} disabled={item.disabled}>
                    <Icon icon={Check} />
                  </CheckboxOption>
                  {item.label}
                </label>
              ))}
            </div>
          </sync.Context>
        </div>
      </div>
    </div>
  )
}

export { Example }
