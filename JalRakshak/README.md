# JalRakshak — AI-Powered Water Safety Assistant (SDG 6)

**JalRakshak** is a responsive, multilingual AI-powered web application supporting **UN Sustainable Development Goal 6 (Clean Water and Sanitation)**. It helps users—especially communities in rural and semi-urban India—ask natural-language questions and receive AI-guided information about:

- Drinking water safety checks
- Household water purification methods (boiling, filtration, chlorination, SODIS)
- Waterborne diseases (diarrhoea, typhoid, cholera, hepatitis) and prevention
- Water conservation and rainwater harvesting
- Government water and sanitation schemes (Jal Jeevan Mission, Swachh Bharat Mission, Field Test Kits)
- General water hygiene and sanitation

---

## Features

- **User Registration & Login**: Account creation and sign-in with client-side validation, SHA-256 password hashing (Web Crypto API), persistent browser sessions (`localStorage`), and a **Quick Demo Access** option.
- **Responsive Dashboard & Sidebar Navigation**: Clean blue-and-white interface with a desktop sidebar and collapsible mobile navigation drawer covering AI Assistant, Water Safety & Purification, Waterborne Diseases, Save Water & Hygiene, and Government Schemes.
- **Genuine Botpress AI Integration (Inline Embedded)**: Embeds the configured Botpress Webchat v5.0 chatbot directly inside the dashboard (`#bp-embedded-webchat`) with **no separate floating bubble** and **no hardcoded keyword-matching fallback chatbot**.
- **Multilingual Support (English, Hindi, Marathi)**: Users can switch between **English**, **हिन्दी (Hindi)**, and **मराठी (Marathi)** in the UI. Language selection updates dashboard text, syncs Botpress webchat configuration (`language`, `composerPlaceholder`, and `user.data.preferredLanguage`), and provides localized starter questions sent directly to the Botpress AI agent.

---

## Technologies Used

- **HTML5** — Semantic structure for Authentication, Navigation Sidebar, Dashboard Sections, and the Botpress embedded container.
- **CSS3** — Custom properties, responsive Flexbox & CSS Grid layouts, mobile drawer navigation, and clean blue-and-white SDG 6 styling.
- **Vanilla JavaScript (ES6+)** — Authentication & session management, i18n UI switching, sidebar navigation, and Botpress Webchat v5.0 lifecycle integration.
- **Botpress Webchat v5.0** — Real conversational AI engine (`cdn.botpress.cloud/webchat/v5.0/inject.js` + bot configuration bundle).

---

## How the Botpress AI Integration Works

1. `index.html` loads the Botpress Webchat v5.0 runtime and the configured bot script:
   - `https://cdn.botpress.cloud/webchat/v5.0/inject.js`
   - `https://files.bpcontent.cloud/2026/12/17/09/20261217091403-7SL4ASZ8.js` (`defer`)
2. `app.js` (`defer`) executes immediately after the bot configuration script initializes `window.botpress` and sets `embeddedChatId: "bp-embedded-webchat"` via `window.botpress.config(...)`.
3. When `webchat:initialized` fires, Botpress Webchat v5.0 mounts its inline `EmbeddedChat` interface inside `<div id="bp-embedded-webchat">`, suppressing the default floating action button (`.bpChatContainer`).
4. When a user selects a preferred language (`en`, `hi`, or `mr`) or clicks a topic card/prompt chip:
   - `window.botpress.config(...)` and `window.botpress.updateUser(...)` update the session language and user metadata.
   - `window.botpress.sendMessage(...)` forwards natural-language prompts directly to the Botpress AI agent for real conversational responses.
   - **New Conversation** triggers `window.botpress.restartConversation()`.

---

## Project Structure

```text
JalRakshak/
├── index.html   # Auth view, dashboard sidebar layout, Botpress v5.0 scripts & embedded container
├── styles.css   # Blue & white responsive theme, mobile sidebar drawer, chat container styles
├── app.js       # Auth/session handling, multilingual UI, navigation, and Botpress v5.0 integration
└── README.md    # Project documentation and setup instructions
```

---

## Setup & Execution Instructions

### Option 1: Run with a Local HTTP Server (Recommended)

Using a local server ensures Web Crypto (`crypto.subtle`) and browser storage behave identically to production hosting:

```bash
# Using Node.js (npx)
npx serve .

# OR using Python 3
python -m http.server 8080
```

Then open `http://localhost:8080` (or the printed port) in your browser.

### Option 2: Open Directly in Browser

Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari) with an active internet connection so the Botpress Webchat v5.0 scripts can connect to Botpress Cloud.

---

## Notes on Security & Botpress Deployment

- No private API keys, admin secrets, or backend credentials are stored in this repository.
- Authentication uses browser `localStorage` for demonstration/capstone purposes; for production deployment with sensitive user data, pair the frontend with a server-side authentication backend.
- In Botpress Studio (**Webchat > Deploy Settings**), you may also set **Chat interface** to **Embedded** with Element ID `bp-embedded-webchat` to match the configuration enforced by `app.js`.
