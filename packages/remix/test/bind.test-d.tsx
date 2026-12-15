import type { Handle } from "remix/component"
import { createToastRegion, createToaster } from "../src/toast"
import { createCalendar } from "../src/calendar"
import { createSlider } from "../src/slider"
import { createMenu } from "../src/menu"
import { createTabs } from "../src/tabs"
import { select } from "@ui-sdk/core/select"
import { bindPrimitive, type SlotView } from "../src/primitive"
import { createDialog } from "../src/dialog"
import { createRadioGroup } from "../src/radio"
import { createSelect } from "../src/select"

declare const handle: Handle

const menu = createMenu(handle)
const item = menu.checkboxItem("wrap")
const stopItem: () => void = item.subscribe(handle, "checked", "present")
void stopItem
item.indicator().subscribe(handle, "present")
const { indicator } = item
// @ts-expect-error The method needs its parent item.
indicator()

menu.group({ id: "file" }).label()
createSelect(handle).group({ id: "plans" }).item("pro", { label: "Pro" })

const formInput = createSelect(handle, { multiple: true }).formInput()
const values: readonly string[] = formInput.state.values
void values
formInput.subscribe(handle, "values")
const plain = bindPrimitive(select)(handle, { multiple: true })
// @ts-expect-error Only the Remix factory adds serialized values to form-input state.
void plain.formInput().state.values

// @ts-expect-error MixinDescriptor internals are not leaked onto SlotView.
void item.type
// @ts-expect-error MixinDescriptor internals are not leaked onto SlotView.
void item.args

// @ts-expect-error LifecycleScope requires an AbortSignal.
createMenu({})
// @ts-expect-error Only a group supplies the label's group.
menu.content().part("group-label")
// @ts-expect-error A radio item still needs its own value.
menu.radioGroup({ name: "theme" }).radioItem()
// @ts-expect-error Pass the thumb index by name.
createSlider(handle).thumb(0)
// @ts-expect-error Pass the month offset by name.
createCalendar(handle).grid(1)
// @ts-expect-error Only primitive options are accepted.
createMenu(handle, { onChange() {} })
// @ts-expect-error Adapter update option is not smuggled into primitive options.
createMenu(handle, { update: false })
// @ts-expect-error Options getters are replaced by explicit setOptions().
createMenu(handle, () => ({ modal: true }))
// @ts-expect-error Read fields through the part's state.
void item.checked
// @ts-expect-error Only a part accepts field names.
menu.subscribe(handle, item, "checked")
// @ts-expect-error A menu item has no collapsed field.
item.subscribe(handle, "collapsed")
// @ts-expect-error A checkbox item has no serialized values.
item.subscribe(handle, "values")

// @ts-expect-error Behavior subscribe takes a Remix handle, not a raw callback.
menu.subscribe((liveOnly: boolean) => {
  void liveOnly
})

const tabs = createTabs(handle, {
  defaultValue: "account" as "account" | "billing",
  onValueChange(next) {
    const picked: "account" | "billing" | null = next
    void picked
  },
})
tabs.setOptions({ value: "billing" })
// @ts-expect-error Generic tabs value is narrowed to "account" | "billing".
tabs.setOptions({ value: "other" })

declare const key: unique symbol
declare const custom: SlotView<{ [key]: number; label: string }>
custom.subscribe(handle, "label")
// @ts-expect-error Subscriptions accept named fields.
custom.subscribe(handle, key)
// @ts-expect-error A menu item does not own the popup trigger.
item.trigger()
// @ts-expect-error A slider thumb has no calendar day.
createSlider(handle).thumb({ index: 0 }).day()
// @ts-expect-error A week needs an index.
createCalendar(handle).grid().week()
createCalendar(handle).grid().week({ index: 1 }).subscribe(handle)

const toaster = createToaster<{ message: string }>()
const notices = createToastRegion(handle, { toaster })
notices.region().state.toasts[0].toast.title?.message.toUpperCase()
notices.setOptions({ side: "top" })
notices.setOptions({ toaster, side: "top" })
// @ts-expect-error The toaster holds message objects.
notices.region().state.toasts[0].toast.title?.toUpperCase()
createToastRegion(handle).region().state.toasts[0].toast.title?.toUpperCase()

notices.state.items[0].toast.title?.message.toUpperCase()
notices.state.toaster({ title: { message: "Saved" } })
// @ts-expect-error The queue does not take plain text.
notices.state.toaster("Saved")
// @ts-expect-error The shared toaster takes strings.
createToastRegion<{ message: string }>(handle)
declare const maybe: typeof toaster | undefined
// @ts-expect-error The queue could fall back to the shared string toaster.
createToastRegion<{ message: string }>(handle, { toaster: maybe })

const dialog = createDialog(handle)
const radios = createRadioGroup(handle)
const validRootMix = <div mix={tabs} />
const validRootArray = <div mix={[tabs]} />
// @ts-expect-error Primitives without a root slot are not mixable directly.
const invalidDialogMix = <div mix={dialog} />
// @ts-expect-error Primitives without a root slot are not mixable directly.
const invalidMenuMix = <div mix={menu} />
// @ts-expect-error RadioGroup's root slot requires a value prop.
const invalidRadioMix = <div mix={radios} />
// @ts-expect-error ToastRegion's root slot represents individual toasts, not the region.
const invalidToastMix = <section mix={notices} />
void [
  validRootMix,
  validRootArray,
  invalidDialogMix,
  invalidMenuMix,
  invalidRadioMix,
  invalidToastMix,
]
