# Modal_window — Reusable UI Modal Component

An accessible, reusable modal window UI component built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**[span_1](start_span)[span_1](end_span). It demonstrates clean DOM selection, `classList` state toggling, shared open/close handler functions, and multiple dismissal paths (close button, backdrop overlay click, and keyboard `Escape`).

## Key Features & Behaviour
- **Multiple Trigger Support:** Opens the modal dialog from any of the trigger buttons on the page using a shared opening routine.
- **Centralised State Toggling:** Uses a visibility utility class (such as `.hidden`) on both the modal container and backdrop overlay to show and hide the dialog predictably.
- **Multiple Ways to Dismiss:** Supports closing via the dedicated close (`×`) button, clicking the semi-transparent backdrop overlay, or pressing the `Escape` key when the modal is open.
- **Consistent Formatting:** Configured with `.prettierrc` to keep markup, styles, and JavaScript neatly formatted across the project[span_2](start_span)[span_2](end_span).

## Project Architecture
- `index.html`: Defines the trigger buttons, modal dialog markup (close button, heading, and body content), backdrop overlay container, and script/stylesheet links[span_3](start_span)[span_3](end_span).
- `style.css`: Controls layout centering, modal surface styling, backdrop overlay appearance, and visibility toggling rules[span_4](start_span)[span_4](end_span).
- `script.js`: Queries DOM elements (`btnsOpenModal`, `btnCloseModal`, `modal`, `overlay`), defines reusable `openModal` and `closeModal` functions, and registers click and `keydown` (`Escape`) event listeners.
- `.prettierrc`: Stores Prettier code-formatting rules for consistent style across project files[span_5](start_span)[span_5](end_span).

## Accessibility Considerations
- **Keyboard Dismissal (`Escape` Key):** Listens for `keydown` events and closes the modal when `Escape` is pressed while the modal is visible, helping keyboard-only users exit dialogs quickly without hunting for the close icon.
- **Native Interactive Controls:** Uses semantic `<button>` elements for opening and closing actions rather than clickable `<div>` elements so controls are focusable via `Tab` and triggerable with `Enter` or `Space`.
- **Clear Visual Separation:** Pairs a dimmed/blurred backdrop overlay with a distinct modal card so active dialog content stands out clearly from background content.
- **Readable Typography & Contrast:** Uses clear text hierarchy and spacing inside the modal so headings and body copy remain legible.
