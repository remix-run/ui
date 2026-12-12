import { createRoot, ref, type Handle } from "@remix-run/component"
import { bindScrollPicker } from "@ui-sdk/core"
import { createListbox } from "@ui-sdk/remix/listbox"
import {
  pickerFixtures,
  type PickerFixture,
} from "tests/fixtures/listbox-picker.ts"

function Picker(handle: Handle<{ picker: PickerFixture }>) {
  const { picker } = handle.props
  let value: string | null = picker.defaultValue
  let changes: string[] = []
  let syncing = false
  let cleanup: (() => void) | undefined

  const choose = (next: string | null) => {
    value = next
    changes = [...changes, String(next)]
    handle.update()
  }

  const listboxOpts = () => ({
    orientation: picker.orientation,
    keepInView: false,
    value,
    onValueChange: choose,
    onChange: () => {
      if (!syncing) {
        handle.update()
      }
    },
  })

  const listbox = createListbox(handle, listboxOpts())

  handle.signal.addEventListener("abort", () => {
    cleanup?.()
    cleanup = undefined
  })

  return () => {
    syncing = true
    try {
      listbox.instance.setOptions({ ...listboxOpts(), id: listbox.instance.id })
    } finally {
      syncing = false
    }

    return (
      <>
        <div
          class="picker"
          aria-label={picker.label}
          mix={[
            listbox.mix.root(),
            ref((el: HTMLDivElement) => {
              cleanup?.()
              cleanup = bindScrollPicker(el, {
                onSelect: (index) => choose(picker.items[index].value),
              })
            }),
          ]}
        >
          {picker.items.map((item) => (
            <div
              key={item.value}
              class="picker-item"
              mix={listbox.mix.item(item.value, { disabled: item.disabled })}
            >
              {item.value}
            </div>
          ))}
        </div>
        <output role="status" aria-label={`${picker.label} changes`}>
          {changes.join(",")}
        </output>
      </>
    )
  }
}

function Fixture(_handle: Handle) {
  return () => (
    <div class="fixture">
      <button>Before</button>
      {pickerFixtures.map((picker) => (
        <Picker key={picker.label} picker={picker} />
      ))}
      <button>After</button>
    </div>
  )
}

function mount(root: HTMLElement) {
  createRoot(root).render(<Fixture />)
}

export { Fixture, mount }
