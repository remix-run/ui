# Remix expert decisions

Last reviewed: `acdb17f6`

## Settled

- **Own the behavior in setup.** The adapter attaches primitive parts to JSX hosts with Remix mixins. Use the host tag directly when changing the element.
- **Core owns behavior and live DOM writes.** The adapter supplies attributes, attachment and cleanup. A component updates only when its render needs state, such as popup presence or the value selected by `usePart`.
- **A custom reactive part needs one bind and one subscription.** The same subscription observes rendered child state and attributes. The performance gate counts both leases and checks that rerendering adds none.
- **Popup state and presence are separate.** Keep the viewport and content for the lifecycle core reports, including exit, and keep the viewport around content that requires it.
- **Release retained popup handles.** A prototype getter cannot close over the first instance. The runtime's shared abort error also needs to be made outside component teardown so its stack does not retain a component.
- **Verify hydration with a server render.** Use Remix client entries in the fixture harness to preserve entry IDs. Keep browser-only side effects after commit.
- **Count gates and timing are separate.** Run shared work and heap specs with their normal assertions. Time the production playground without count instrumentation and report frameworks that have a fixture for each case.

## Known and open

- Remix mixins do not supply children on a host. A composed editor that needs server markup provides it on the host or through a rendering helper. The client leaves it to core so it can recover text typed before hydration.
- A client entry preserves the entry handle ID. For children within a larger SSR tree, check the IDs the browser actually keeps before relying on them.
