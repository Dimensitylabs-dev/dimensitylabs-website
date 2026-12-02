A labelled text input. The label sits above the field and is always visible; a placeholder is an example, never the label.

**You provide:** `label`, plus `hint` for what the reader needs to know before typing and `error` once validation fails. An error says what went wrong and how to fix it.

- Do: give every field a stable `id` when it must be referenced from elsewhere.
- Do: keep error text specific ("Enter a full address, such as name@company.com.").
- Don't: show an error by color alone; the component adds a cross shape and text.
- Don't: use the placeholder to carry instructions.

The border uses `line-strong` so the field's edge meets 3:1 on `surface` and `surface-raised`.
