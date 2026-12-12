import { Check, Minus } from "lucide"
import { createCheckboxGroup, createCheckbox } from "@ui-sdk/remix/checkbox"
import { Icon } from "../../../shared/remix/icon"
import { type RemixNode, type Handle } from "@remix-run/component"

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
    options: NonNullable<Parameters<typeof createCheckbox>[1]>
    children?: RemixNode
  }>
) {
  const checkbox = createCheckbox(handle, {
    ...handle.props.options,
    onChange: () => handle.update(),
  })
  return () => (
    <>
      <button mix={checkbox.mix.root()}>
        {checkbox.indicator.present && (
          <span mix={checkbox.mix.indicator()}>{handle.props.children}</span>
        )}
      </button>
      {checkbox.input.present && <input mix={checkbox.mix.input()} />}
    </>
  )
}
function Example(handle: Handle) {
  const checkboxGroup = createCheckboxGroup(handle, {
    defaultValue: ["photos", "documents"],
    disabled: true,
    onChange: () => handle.update(),
  })
  const checkboxGroup1 = createCheckboxGroup(handle, {
    defaultValue: ["desktop"],
    allValues: folders.map((item) => item.value),
    onChange: () => handle.update(),
  })
  return () => (
    <div data-slot="stack">
      <div data-slot="stack">
        <h3 id="disabled-backups">Backups</h3>
        <p data-slot="hint">Managed by your organization.</p>
        <div aria-labelledby="disabled-backups" mix={checkboxGroup.mix.group()}>
          {backups.map((item) => (
            <label data-slot="label" key={item.value}>
              <CheckboxOption
                options={{ group: () => checkboxGroup.api, value: item.value }}
              >
                <Icon icon={Check} />
              </CheckboxOption>
              {item.label}
            </label>
          ))}
        </div>
      </div>
      <div data-slot="stack">
        <h3 id="disabled-folders">Sync folders</h3>
        <div
          aria-labelledby="disabled-folders"
          mix={checkboxGroup1.mix.group()}
        >
          <label data-slot="label">
            <CheckboxOption
              options={{ group: () => checkboxGroup1.api, parent: true }}
            >
              <Icon icon={Check} />
              <Icon icon={Minus} />
            </CheckboxOption>
            Select all
          </label>
          <div data-slot="stack">
            {folders.map((item) => (
              <label data-slot="label" key={item.value}>
                <CheckboxOption
                  options={{
                    group: () => checkboxGroup1.api,
                    value: item.value,
                    disabled: item.disabled,
                  }}
                >
                  <Icon icon={Check} />
                </CheckboxOption>
                {item.label}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export { Example }
