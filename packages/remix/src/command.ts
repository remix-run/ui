import { command as commandPrimitive } from "@ui-sdk/core/command"
import { bindPrimitive } from "./use-primitive"
import type { ListFactory } from "./list-types"
import { item, itemChild } from "./list-parts"

const commandChildren = {
  page: { group: "group", item: "item" },
  group: { label: "group-label", item: "item" },
  item: { text: "item-text", icon: "item-icon", shortcut: "shortcut" },
} as const

/**
 * Search commands, run actions, and open pages of more choices.
 * @experimental
 */
const createCommand = /* @__PURE__ */ bindPrimitive(commandPrimitive, {
  parts: {
    item,
    "item-icon": itemChild,
    "item-text": itemChild,
  },
  children: commandChildren,
}) as unknown as ListFactory<
  typeof commandPrimitive & { children: typeof commandChildren }
>

export { createCommand }
export { createCommandController } from "@ui-sdk/core/command"
export type {
  CommandActionDetails,
  CommandApi,
  CommandChangeOptions,
  CommandController,
  CommandData,
  CommandDataGroup,
  CommandDataItem,
  CommandEmptyState,
  CommandInputState,
  CommandItemIconProps,
  CommandItemIconState,
  CommandItemProps,
  CommandItemState,
  CommandItemTextState,
  CommandListState,
  CommandOptions,
  CommandPageProps,
  CommandPagesChangeReason,
  CommandPrimitive,
  CommandQueryChangeReason,
  CommandState,
  CommandShortcutProps,
  CommandShortcutState,
  CommandStatusState,
  CommandValueChangeDetails,
  CommandValueChangeReason,
  ListAnnouncement,
  ListFilter,
  ListSeparator,
  MatchSegment,
  SearchFilter,
} from "@ui-sdk/core/command"
