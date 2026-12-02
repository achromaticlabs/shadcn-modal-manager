# shadcn-modal-manager

## 1.0.1

### Patch Changes

- Stabilize modal lifecycle handling:
  - Keep lifecycle promises bound to their original modal reference so internal close results are delivered reliably.
  - Open delayed modals without replacing their pending lifecycle callbacks.
  - Notify the modal manager when Base UI dialogs, alert dialogs, popovers and sheets finish transitioning so closed content unmounts correctly.
  - Preserve the `"use client"` directive in both ESM and CommonJS builds.
