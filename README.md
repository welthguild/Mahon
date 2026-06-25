# Aether Mail Delivery System

A highly polished, full-stack Developer Workspace, Email Preview Engine, and live tracking pipeline built with **Hono (v4 Node-Server)**, **React 19 (Vite)**, and **Resend**.

This system represents a robust workspace for crafting, debugging, and visually auditing transaction emails before they hit production. It is powered by high-frequency chunked streaming responses to keep developers informed of precise processing milestones.

---

## 🚀 Key Architectural Modules

### 1. Developer Dashboard & UI Sandbox (`/dashboard`)
Serves a beautiful, responsive workspace designed to test and monitor transactional emails.
- **Strict Aesthetics**: Governed directly by `src/config.ts` featuring deep pure-black backgrounds (`#000000`), sharp terminal borders (`#262626`), and flat sharp-corner nodes (`0px` border-radius).
- **Template Controller Form**: Allows selection of templates, recipient addresses, and dynamic mock variables (like custom 6-digit verification codes or pricing plans).
- **API System Console**: A live terminal output widget that decodes real-time streaming feedback and formats logs asynchronously.

### 2. Live Delivery Stepper Component
Located inside the Dashboard UI, the **Delivery Stepper** provides interactive visual progress tracking for dispatched payloads. 
- **Step 1: Form Submitted**: Client-side triggers, package encoding, validation.
- **Step 2: Payload Validated**: Server-side format authentication, security audits.
- **Step 3: Dispatched to Resend**: Real-time handshake with Resend API endpoint.
- **Step 4: Delivered Successfully**: Confirmed transmission with upstream Message ID.

*Step indicators dynamically change color, pulse, light up, or transition to error states with custom checkmarks (`✓`) and crossmarks (`✗`) depending on the streaming pipeline logs.*

### 3. Visual Template Previews (`/dashboard/preview/*`)
Exposes dedicated preview routes for static template audits in the browser.
- **GET `/dashboard/preview/otp`**: Compiles and renders the strict verification layout with randomized OTP code indicators.
- **GET `/dashboard/preview/upgrade`**: Compiles and renders the Premium Activation Pending subscription invoice.

### 4. Real-time Hono API Pipeline (`POST /api/send`)
Unlike traditional JSON endpoints, the sending route uses **HTTP Chunked Transfer Encoding** to stream live micro-milestones back to the client.
- Uses `streamText` to log background tasks (e.g. DNS handshake, compiler formatting, SDK responses) incrementally.
- Automatically executes in **Local Simulation Mode** if no API credentials are supplied, ensuring continuous local developer productivity without crashing.

---

## 🛠️ Intelligent Error Handling & Diagnostics

The dispatch pipeline contains highly documented, smart error-trapping logic that intercepts API failures and supplies precise diagnostics:
1. **Sandbox Restriction Detection**: Intercepts standard Resend free account limitations (e.g. attempting to send test emails to accounts other than your registered owner). It automatically alerts the developer and explains:
   > `💡 DIAGNOSIS: You are using a Resend free/sandbox account which restricts recipients to the account owner (zzam09984@gmail.com). To send to other emails, please register/verify your custom domain at resend.com.`
2. **Domain Alignment Detection**: Catches failures when sending from `noreply@spacexhqvip.com` if that domain isn't fully verified in the respective Resend dashboard.
3. **Robust Syntax Guards**: Catches invalid emails, empty bodies, and broken JSON payloads safely before launching transactions.

---

## 📂 Project Directory Map

```text
├── .env.example              # Documented Environment variable examples
├── package.json              # Fully custom startup and bundling commands
├── server.ts                 # Full-stack Hono and Vite adapter entry point
├── src/
│   ├── config.ts             # SINGLE SOURCE OF TRUTH (Design aesthetics, themes, templates)
│   ├── templates.ts          # Compiled HTML operational templates
│   ├── dashboardHtml.ts      # Visually polished Dashboard DOM layout
│   ├── App.tsx               # Primary landing page and spec details
│   ├── index.css             # Main stylesheet configuring fonts & Tailwind core
│   └── main.tsx              # React mounting entry point
```

---

## 💻 Technical Setup & Environment

### Dependencies
This codebase relies on lightweight, industry-grade packages:
- **Hono & @hono/node-server**: Handles high-performance server-side operations and chunked streaming.
- **Resend**: Communicates with standard Resend email delivery systems.
- **Vite & React 19**: Builds and hot-swaps client-side layouts.

### Environment Variable Declaration (`.env`)
Make sure to configure your secrets inside your environment before running the server:
```env
# Required for live dispatches
RESEND_API_KEY="re_your_secret_resend_api_key_here"

# Required for self-referential links or OAuth redirects (automatically configured by AI Studio)
APP_URL="https://your-applet-domain.run.app"
```

### Installation & Startup
To launch the developer workspace:
1. Run `npm install` to install dependencies.
2. Run `npm run dev` to boot up the Hono development server on Port `3000`.
3. Open `http://localhost:3000/dashboard` in your browser.
