# Exercise: Modal Dialog Component

## Difficulty

**Level 1 — Warm-up**

### Estimated Time

20–30 minutes

## Context

You are joining a frontend platform team at a SaaS company. The design system
needs a small, accessible `Modal` component that any product team can drop in to
confirm destructive actions, show details, or collect a small piece of input.

A junior developer started the component and wrote a full test suite, but never
finished the implementation. Your job is to make all of the tests pass without
changing them.

## Goal

Implement the `Modal` component in `src/components/Modal.tsx` so that the
existing test suite in `src/tests/Modal.test.tsx` passes.

You **must not** modify the tests.

## User Stories

- As a user, I can see a modal with a title and a body when the app opens it.
- As a user, I can close the modal by clicking the close button.
- As a user, I can close the modal by clicking the backdrop area outside the
  dialog.
- As a user, I can close the modal by pressing the **Escape** key.
- As a screen-reader user, the modal is announced as a dialog and is labelled
  by its title.

## Acceptance Criteria

- [ ] When `isOpen` is `false`, the component renders nothing.
- [ ] When `isOpen` is `true`, the component renders a backdrop element with
      `data-testid="modal-backdrop"` that wraps the dialog.
- [ ] The dialog has `role="dialog"` and `aria-modal="true"`.
- [ ] The dialog is labelled by its title via `aria-labelledby`. The title
      element is an `<h2>` with `id="modal-title"`.
- [ ] There is a close button with an accessible name of **"Close dialog"**.
- [ ] Clicking the close button calls `onClose` once.
- [ ] Clicking the backdrop calls `onClose` once.
- [ ] Clicking inside the dialog content (title or body) does **not** call
      `onClose`.
- [ ] The body of the modal has `data-testid="modal-body"` and renders the
      `children` prop.
- [ ] Pressing **Escape** while the modal is open calls `onClose`.
- [ ] Pressing **Escape** while the modal is closed does **not** call
      `onClose`.
- [ ] Pressing other keys (e.g. `Enter`, letters) never calls `onClose`.

## Component API

```ts
type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};
```

## File Structure

```txt
src/
  components/
    Modal.tsx          // implement here
    Modal.module.css   // optional styling
  tests/
    Modal.test.tsx     // do NOT modify
    setup.ts
  App.tsx              // manual playground
  App.css
  main.tsx
```

## Commands

```bash
npm install
npm test         # run the failing test suite
npm run dev      # optional: open the manual playground
```

## What I Should Implement

Only `src/components/Modal.tsx`. Do not modify the tests.

The TODOs inside the file walk through every behavior the tests require:

```ts
// TODO: when isOpen is false, render nothing.
// TODO: when isOpen is true, render a backdrop with data-testid="modal-backdrop".
// TODO: render the dialog with role="dialog" and aria-modal="true".
// TODO: render an <h2 id="modal-title"> for the title and link it via aria-labelledby.
// TODO: render a close button with accessible name "Close dialog".
// TODO: clicking the backdrop calls onClose; clicking inside the dialog does not.
// TODO: Escape calls onClose only while the modal is open.
// TODO: render children inside an element with data-testid="modal-body".
```

## Hints

- For the backdrop click behavior, compare `e.target` and `e.currentTarget`,
  or stop propagation on the inner dialog click.
- For the Escape key, attach a `keydown` listener inside a `useEffect` and
  remember to clean it up. Make sure the listener is only active while the
  modal is open.
- You do not need a portal for these tests to pass (but it's a reasonable
  improvement to mention in the walkthrough).

## Evaluation Rubric

| Area                       | Positive Signal                                                                  | Concern                                                                          |
| -------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Problem Understanding      | Reads the tests first; restates behavior in their own words                      | Starts coding without scanning tests or acceptance criteria                      |
| Algorithmic Approach       | Picks a clear strategy for backdrop vs. content clicks and Escape handling       | Confused about event bubbling or where to place the keydown listener             |
| Coding Fluency             | Writes idiomatic React + TypeScript; uses `useEffect` cleanup; types props       | Fights the type system; forgets to clean up listeners; uses `any`                |
| Communication              | Narrates trade-offs (portal? focus trap? aria) without going down rabbit holes   | Silent debugging; ignores tests as the spec                                      |
| Edge Cases & Testing       | Notices Escape-when-closed and click-inside-content cases proactively            | Misses `isOpen` guard on Escape; calls `onClose` on every click inside the modal |
| Frontend Architecture      | Separates concerns; keeps the API minimal; respects accessibility semantics      | Inlines everything; ignores aria attributes; couples Modal to a specific use case|

## Stretch Goals (only if you finish early)

These are intentionally not covered by the tests, but would be worth
discussing with an interviewer:

- Render the modal in a portal (`createPortal`) so it escapes ancestor
  `overflow: hidden` / stacking contexts.
- Trap focus inside the modal while it is open.
- Restore focus to the trigger element when the modal closes.
- Lock background scroll while open.
- Animate enter/exit transitions.
