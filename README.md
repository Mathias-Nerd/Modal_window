# Modal_window — Reusable UI Modal Component

An accessible and reusable modal window component built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)**.

This project demonstrates DOM manipulation, event handling, CSS class toggling, reusable functions, and multiple ways of interacting with and dismissing a modal window.

---

## 🚀 Key Features & Behaviour

- **Multiple Trigger Support:** Opens the modal window using multiple trigger buttons through a shared opening function.

- **Centralised State Management:** Uses a `.hidden` CSS class to control the visibility of the modal window and backdrop overlay.

- **Multiple Dismissal Methods:** Allows users to close the modal using:
  - The close (`×`) button.
  - Clicking the backdrop overlay.
  - Pressing the `Escape` key.

- **Reusable Functions:** Implements shared `openModal()` and `closeModal()` functions to avoid unnecessary code repetition.

- **Consistent Code Formatting:** Uses Prettier configuration to maintain clean and consistent formatting across project files.

---

## 📁 Project Architecture

The project is organised into the following files:

| File | Description |
|---|---|
| `index.html` | Contains the HTML structure, trigger buttons, modal dialog, close button, and backdrop overlay. |
| `style.css` | Handles page layout, modal styling, backdrop appearance, and visibility rules. |
| `script.js` | Handles DOM selection, modal functionality, and event listeners. |
| `.prettierrc` | Contains Prettier configuration for consistent code formatting. |

---

## ♿ Accessibility Considerations

- **Keyboard Dismissal:** Supports the `Escape` key to allow users to close the modal without using a mouse.
- **Semantic HTML:** Uses native HTML `<button>` elements for interactive controls, making them keyboard accessible.
- **Visual Separation:** Uses a semi-transparent backdrop overlay to distinguish the active modal from the background content.
- **Readable Typography:** Maintains a clear text hierarchy and appropriate spacing to improve readability.

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Prettier

---

## ⚙️ Getting Started

To run this project locally:

### 1. Clone the repository

```bash
git clone https://github.com/Mathias-Nerd/Modal_window.git
```

### 2. Navigate into the project directory

```bash
cd Modal_window
```

### 3. Open the project

Open `index.html` in your preferred web browser.

---

## 📚 What I Learned

Through this project, I practised:

- Selecting and manipulating DOM elements.
- Working with JavaScript event listeners.
- Using CSS classes to manage element visibility.
- Writing reusable functions.
- Handling keyboard events.
- Managing multiple event triggers with a centralised approach.

---

## 👨‍💻 Author

**Mathias Aminu**

- GitHub: [Mathias-Nerd](https://github.com/Mathias-Nerd)

---

*Built with HTML, CSS, and JavaScript.*
