/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { mailConfig } from './config.js';

/**
 * Compiles and returns the full Developer Dashboard HTML.
 * Adheres strictly to the centralized design aesthetics:
 * - Pure black background (#000000)
 * - Crisp text colors (#ffffff, #a3a3a3)
 * - Sharp corners (0px border-radius)
 * - Dark gray borders (#262626)
 */
export function renderDashboardHtml(): string {
  const { theme, company, templates } = mailConfig;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aether Mail — Developer Dashboard</title>
  <!-- Load Inter font for clean typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
  <!-- Load Tailwind CSS via CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    }
  </script>
  <style>
    /* Force consistent scrollbar style and custom accent selections */
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: ${theme.backgroundColor};
    }
    ::-webkit-scrollbar-thumb {
      background: ${theme.borderColor};
    }
    ::selection {
      background: ${theme.textColor};
      color: ${theme.backgroundColor};
    }
    /* Enforce sharp corners globally */
    * {
      border-radius: ${theme.borderRadius} !important;
    }
  </style>
</head>
<body class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] font-sans min-h-screen flex flex-col antialiased selection:bg-white selection:text-black">

  <!-- Main System Header -->
  <header class="border-b border-[${theme.borderColor}] bg-[${theme.cardBackground}] px-6 py-4 flex items-center justify-between">
    <div class="flex items-center space-x-3">
      <div class="w-2.5 h-2.5 bg-[${theme.successColor}] animate-pulse"></div>
      <span class="font-mono text-xs tracking-wider text-[${theme.mutedTextColor}] uppercase">System: Live</span>
      <h1 class="text-lg font-bold tracking-tight uppercase border-l border-[${theme.borderColor}] pl-3 ml-3 font-sans">${company.name} Mailer</h1>
    </div>
    <div class="flex items-center space-x-4">
      <a href="${company.website}" target="_blank" class="text-xs text-[${theme.mutedTextColor}] hover:text-[${theme.textColor}] transition-colors uppercase tracking-wider font-mono">Documentation</a>
    </div>
  </header>

  <!-- Dashboard Workspace Grid -->
  <main class="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-7xl mx-auto w-full">
    
    <!-- Left Panel: Controls, Form and Stepper (7 Cols) -->
    <section class="lg:col-span-7 flex flex-col space-y-6">
      
      <!-- Send Email Controller Panel -->
      <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] p-6 flex flex-col space-y-5">
        <div class="border-b border-[${theme.borderColor}] pb-3">
          <h2 class="text-sm font-bold uppercase tracking-wider font-mono">1. Dispatched Mail Terminal</h2>
          <p class="text-xs text-[${theme.mutedTextColor}] mt-1">Configure your mock payload and recipient, then trigger a simulated or live email delivery dispatch.</p>
        </div>

        <form id="delivery-form" class="space-y-4">
          <!-- Template Selection -->
          <div class="flex flex-col space-y-1.5">
            <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="template-select">Select Email Template</label>
            <select id="template-select" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-sm font-mono cursor-pointer">
              <option value="${templates.otp.id}">${templates.otp.name} (OTP)</option>
              <option value="${templates.upgrade.id}">${templates.upgrade.name} (Upgrade)</option>
            </select>
          </div>

          <!-- Recipient Email -->
          <div class="flex flex-col space-y-1.5">
            <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="recipient-email">Recipient Email Address</label>
            <input type="email" id="recipient-email" required placeholder="recipient@example.com" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-sm font-mono placeholder:text-neutral-700">
          </div>

          <!-- Additional Parameters (Template Dependent) -->
          <div id="otp-param-container" class="grid grid-cols-2 gap-4">
            <div class="flex flex-col space-y-1.5">
              <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="otp-code-input">OTP Code (Mock)</label>
              <input type="text" id="otp-code-input" placeholder="Random 6-digit" maxlength="6" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-sm font-mono placeholder:text-neutral-700">
            </div>
            <div class="flex flex-col space-y-1.5">
              <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="recipient-name-otp">Recipient Name</label>
              <input type="text" id="recipient-name-otp" value="Developer Sandbox" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-sm font-mono">
            </div>
          </div>

          <div id="upgrade-param-container" class="grid grid-cols-2 gap-4 hidden">
            <div class="flex flex-col space-y-1.5">
              <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="plan-name-input">Selected Plan</label>
              <input type="text" id="plan-name-input" value="Enterprise Cloud Sandbox" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-sm font-mono">
            </div>
            <div class="flex flex-col space-y-1.5">
              <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="plan-price-input">Plan Pricing</label>
              <input type="text" id="plan-price-input" value="$49.00/mo" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-sm font-mono">
            </div>
          </div>

          <!-- Trigger Button -->
          <button type="submit" id="submit-btn" class="w-full bg-[${theme.textColor}] text-[${theme.backgroundColor}] hover:bg-neutral-200 transition-colors py-3 font-mono font-bold uppercase tracking-wider text-xs border border-[${theme.textColor}] cursor-pointer">
            Send Test Email &rarr;
          </button>
        </form>
      </div>

      <!-- Live Delivery Stepper Component -->
      <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] p-6 flex flex-col space-y-5">
        <div class="border-b border-[${theme.borderColor}] pb-3 flex justify-between items-center">
          <div>
            <h2 class="text-sm font-bold uppercase tracking-wider font-mono">2. Delivery Stepper</h2>
            <p class="text-xs text-[${theme.mutedTextColor}] mt-1">Real-time inspection of API pipeline stages as they are triggered.</p>
          </div>
          <button id="reset-stepper-btn" class="text-xs font-mono bg-neutral-900 border border-[${theme.borderColor}] px-2 py-1 text-[${theme.mutedTextColor}] hover:text-[${theme.textColor}] transition-all uppercase">Reset</button>
        </div>

        <!-- Stepper Container -->
        <div class="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-neutral-800">
          
          <!-- Step 1: Form Submitted -->
          <div id="step-1" class="relative group">
            <div class="step-indicator absolute -left-[30px] top-0 w-6 h-6 border-2 border-neutral-800 bg-[${theme.cardBackground}] flex items-center justify-center font-mono text-xs text-neutral-500 font-bold transition-all duration-300">
              1
            </div>
            <div>
              <h3 class="step-title text-sm font-bold font-mono text-neutral-500 uppercase tracking-wider transition-colors duration-300">Form Submitted</h3>
              <p class="step-desc text-xs text-neutral-600 mt-1 transition-colors duration-300">Client-side form submission triggered.</p>
            </div>
          </div>

          <!-- Step 2: Payload Validated -->
          <div id="step-2" class="relative group">
            <div class="step-indicator absolute -left-[30px] top-0 w-6 h-6 border-2 border-neutral-800 bg-[${theme.cardBackground}] flex items-center justify-center font-mono text-xs text-neutral-500 font-bold transition-all duration-300">
              2
            </div>
            <div>
              <h3 class="step-title text-sm font-bold font-mono text-neutral-500 uppercase tracking-wider transition-colors duration-300">Payload Validated</h3>
              <p class="step-desc text-xs text-neutral-600 mt-1 transition-colors duration-300">Hono server validation, matching rules, security guardrails check.</p>
            </div>
          </div>

          <!-- Step 3: Dispatched to Resend -->
          <div id="step-3" class="relative group">
            <div class="step-indicator absolute -left-[30px] top-0 w-6 h-6 border-2 border-neutral-800 bg-[${theme.cardBackground}] flex items-center justify-center font-mono text-xs text-neutral-500 font-bold transition-all duration-300">
              3
            </div>
            <div>
              <h3 class="step-title text-sm font-bold font-mono text-neutral-500 uppercase tracking-wider transition-colors duration-300">Dispatched to Resend</h3>
              <p class="step-desc text-xs text-neutral-600 mt-1 transition-colors duration-300">Initiating SDK connection, formatting HTML, dispatching request.</p>
            </div>
          </div>

          <!-- Step 4: Success / Delivered -->
          <div id="step-4" class="relative group">
            <div class="step-indicator absolute -left-[30px] top-0 w-6 h-6 border-2 border-neutral-800 bg-[${theme.cardBackground}] flex items-center justify-center font-mono text-xs text-neutral-500 font-bold transition-all duration-300">
              4
            </div>
            <div>
              <h3 class="step-title text-sm font-bold font-mono text-neutral-500 uppercase tracking-wider transition-colors duration-300">Delivered Successfully</h3>
              <p class="step-desc text-xs text-neutral-600 mt-1 transition-colors duration-300">Confirmation received from Resend SDK with message ID.</p>
            </div>
          </div>

        </div>
      </div>

    </section>

    <!-- Right Panel: Previews (5 Cols) -->
    <section class="lg:col-span-5 flex flex-col space-y-6">
      
      <!-- Template Quick Preview Sidebar Link Panel -->
      <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] p-6 flex flex-col space-y-4">
        <div class="border-b border-[${theme.borderColor}] pb-3">
          <h2 class="text-sm font-bold uppercase tracking-wider font-mono">3. Email HTML Previews</h2>
          <p class="text-xs text-[${theme.mutedTextColor}] mt-1">Direct access links to browser compiled static template previews.</p>
        </div>

        <div class="grid grid-cols-1 gap-3">
          <!-- OTP Link -->
          <a href="/dashboard/preview/otp" target="preview-iframe" onclick="selectPreviewTab('otp')" class="preview-tab-btn flex flex-col p-4 border border-[${theme.borderColor}] bg-black hover:border-white transition-all group">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono font-bold uppercase tracking-wider group-hover:text-white">otp verification preview</span>
              <span class="text-[10px] font-mono text-[${theme.mutedTextColor}] border border-[${theme.borderColor}] px-1.5 py-0.5">GET /dashboard/preview/otp</span>
            </div>
            <span class="text-xs text-neutral-500 mt-1.5 group-hover:text-neutral-400 transition-colors">Inspect exact visual representation of verification codes.</span>
          </a>

          <!-- Upgrade Link -->
          <a href="/dashboard/preview/upgrade" target="preview-iframe" onclick="selectPreviewTab('upgrade')" class="preview-tab-btn flex flex-col p-4 border border-[${theme.borderColor}] bg-black hover:border-white transition-all group">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono font-bold uppercase tracking-wider group-hover:text-white">upgrade pending preview</span>
              <span class="text-[10px] font-mono text-[${theme.mutedTextColor}] border border-[${theme.borderColor}] px-1.5 py-0.5">GET /dashboard/preview/upgrade</span>
            </div>
            <span class="text-xs text-neutral-500 mt-1.5 group-hover:text-neutral-400 transition-colors">Inspect client-facing invoice design and server coordinates.</span>
          </a>
        </div>
      </div>

      <!-- Preview Stage Container (Dynamic iframe) -->
      <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] flex flex-col h-[400px]">
        <div class="border-b border-[${theme.borderColor}] px-4 py-2.5 flex items-center justify-between bg-neutral-950">
          <span class="text-[11px] font-mono uppercase tracking-widest text-[${theme.mutedTextColor}]">Visual Frame Sandbox</span>
          <span id="preview-active-url" class="text-[10px] font-mono text-neutral-500">/dashboard/preview/otp</span>
        </div>
        <div class="flex-grow bg-neutral-900 relative">
          <iframe name="preview-iframe" id="preview-frame" src="/dashboard/preview/otp" class="w-full h-full border-none bg-black"></iframe>
        </div>
      </div>

    </section>

  </main>

  <!-- Real-time Console Logger at Footer of workspace -->
  <footer class="border-t border-[${theme.borderColor}] bg-[${theme.cardBackground}] mt-auto">
    <div class="max-w-7xl mx-auto w-full p-6">
      <div class="flex items-center justify-between border-b border-[${theme.borderColor}] pb-2.5 mb-3">
        <span class="text-xs font-bold uppercase font-mono tracking-widest">4. API System Console Output</span>
        <button id="clear-console-btn" class="text-[10px] font-mono uppercase tracking-wider text-[${theme.mutedTextColor}] hover:text-white transition-colors">Clear Logs</button>
      </div>
      <div id="terminal-console" class="bg-black border border-[${theme.borderColor}] p-4 h-36 font-mono text-xs text-[${theme.successColor}] overflow-y-auto space-y-1.5 flex flex-col justify-start">
        <div class="text-neutral-600">[SYSTEM READY] Aether Mail system initialized. Select parameters and dispatch.</div>
      </div>
    </div>
  </footer>

  <script>
    // Config values dynamically available to JS
    const successColor = '${theme.successColor}';
    const errorColor = '${theme.errorColor}';
    const mutedColor = '${theme.mutedTextColor}';
    const accentColor = '${theme.accentColor}';

    // Intercept template selection to switch input forms dynamically
    const templateSelect = document.getElementById('template-select');
    const otpContainer = document.getElementById('otp-param-container');
    const upgradeContainer = document.getElementById('upgrade-param-container');

    templateSelect.addEventListener('change', (e) => {
      if (e.target.value === 'otp') {
        otpContainer.classList.remove('hidden');
        upgradeContainer.classList.add('hidden');
      } else {
        otpContainer.classList.add('hidden');
        upgradeContainer.classList.remove('hidden');
      }
    });

    // Handle preview tab highlights and dynamic paths
    function selectPreviewTab(templateId) {
      document.getElementById('preview-active-url').textContent = '/dashboard/preview/' + templateId;
    }

    // Helper to log console info to the screen
    const terminal = document.getElementById('terminal-console');
    function logToTerminal(message, type = 'info') {
      const line = document.createElement('div');
      const timestamp = new Date().toISOString().split('T')[1].slice(0, 8);
      
      let colorClass = 'text-green-400';
      if (type === 'error') colorClass = 'text-red-400';
      if (type === 'warn') colorClass = 'text-yellow-400';
      if (type === 'sys') colorClass = 'text-blue-400';
      
      line.innerHTML = \`<span class="text-neutral-600">[\${timestamp}]</span> <span class="\${colorClass}">\${message}</span>\`;
      terminal.appendChild(line);
      terminal.scrollTop = terminal.scrollHeight;
    }

    // Clear console logs
    document.getElementById('clear-console-btn').addEventListener('click', () => {
      terminal.innerHTML = '<div class="text-neutral-600">[CONSOLE CLEANED] Ready.</div>';
    });

    // Helper to control stepper states
    function resetStepper() {
      for (let i = 1; i <= 4; i++) {
        setStepState(i, 'inactive');
      }
      logToTerminal('Stepper reset to baseline state.', 'sys');
    }

    document.getElementById('reset-stepper-btn').addEventListener('click', resetStepper);

    /**
     * Updates a step's appearance and classes
     * @param {number} stepNum - The step index (1 to 4)
     * @param {'inactive' | 'processing' | 'success' | 'error'} state - Step status
     * @param {string} [msg] - Optional status message description
     */
    function setStepState(stepNum, state, msg) {
      const stepEl = document.getElementById('step-' + stepNum);
      if (!stepEl) return;

      const indicator = stepEl.querySelector('.step-indicator');
      const title = stepEl.querySelector('.step-title');
      const desc = stepEl.querySelector('.step-desc');

      // Reset standard styling
      indicator.className = 'step-indicator absolute -left-[30px] top-0 w-6 h-6 border-2 bg-[${theme.cardBackground}] flex items-center justify-center font-mono text-xs font-bold transition-all duration-300';
      title.className = 'step-title text-sm font-bold font-mono uppercase tracking-wider transition-colors duration-300';
      desc.className = 'step-desc text-xs mt-1 transition-colors duration-300';

      if (state === 'inactive') {
        indicator.classList.add('border-neutral-800', 'text-neutral-500');
        title.classList.add('text-neutral-500');
        desc.classList.add('text-neutral-600');
        if (msg) desc.textContent = msg;
      } 
      else if (state === 'processing') {
        indicator.classList.add('border-white', 'text-white', 'animate-pulse');
        title.classList.add('text-white');
        desc.classList.add('text-neutral-300');
        if (msg) desc.textContent = msg;
      } 
      else if (state === 'success') {
        indicator.classList.add('border-[${theme.successColor}]', 'bg-[${theme.successColor}]', 'text-black');
        indicator.innerHTML = '&#10003;'; // Checkmark
        title.classList.add('text-[${theme.successColor}]');
        desc.classList.add('text-neutral-400');
        if (msg) desc.textContent = msg;
      } 
      else if (state === 'error') {
        indicator.classList.add('border-[${theme.errorColor}]', 'bg-[${theme.errorColor}]', 'text-white');
        indicator.innerHTML = '&#10007;'; // X mark
        title.classList.add('text-[${theme.errorColor}]');
        desc.classList.add('text-[${theme.errorColor}]');
        if (msg) desc.textContent = msg;
      }
    }

    // Handle Form submission and stream fetching
    const form = document.getElementById('delivery-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('submit-btn');
      const template = templateSelect.value;
      const email = document.getElementById('recipient-email').value;
      
      // Build dynamic templates variables mapping to mock fields
      const payload = {
        template: template,
        email: email
      };

      if (template === 'otp') {
        payload.otpCode = document.getElementById('otp-code-input').value || Math.floor(100000 + Math.random() * 900000).toString();
        payload.recipientName = document.getElementById('recipient-name-otp').value;
      } else {
        payload.planName = document.getElementById('plan-name-input').value;
        payload.amount = document.getElementById('plan-price-input').value;
        payload.recipientName = 'Valued Developer';
      }

      // Reset previous states to start fresh
      resetStepper();
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
      
      // Step 1: Form Triggered
      logToTerminal('Form submitted. Target: ' + email + ', Template: ' + template, 'sys');
      setStepState(1, 'success', 'Form payload package constructed successfully.');

      try {
        // Prepare to POST to the Hono API
        logToTerminal('Initializing streaming connection to Hono API route: POST /api/send...', 'sys');
        setStepState(2, 'processing', 'Dispatching request. Validating on Server-Side...');
        
        let response;
        try {
          response = await fetch('/api/send', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
        } catch (fetchErr) {
          throw new Error('Network error: Failed to initiate connection to server. ' + fetchErr.message);
        }

        if (!response.ok) {
          let errMsg = 'API server returned error code ' + response.status;
          try {
            const errJson = await response.json();
            if (errJson && errJson.error) {
              errMsg = errJson.error;
            }
          } catch (_) {
            // Fallback if response is not JSON
          }
          throw new Error(errMsg);
        }

        // Standard JS Streaming reader
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          let value, done;
          try {
            const result = await reader.read();
            value = result.value;
            done = result.done;
          } catch (streamErr) {
            logToTerminal('Stream read error: Connection interrupted mid-transit. ' + streamErr.message, 'error');
            setStepState(3, 'error', 'Network stream interrupted.');
            setStepState(4, 'error', 'Mail dispatch pipeline failed.');
            break;
          }

          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.trim() === '') continue;
            try {
              const data = JSON.parse(line);
              
              // Handle structured streaming logs
              if (data.type === 'log') {
                logToTerminal(data.message, data.status);
              }
              
              if (data.type === 'step') {
                setStepState(data.step, data.status, data.message);
              }
            } catch (jsonErr) {
              // Failback logging for direct string buffers
              logToTerminal(line, 'info');
            }
          }
        }
        
      } catch (err) {
        logToTerminal('Pipeline execution failed: ' + err.message, 'error');
        // Mark remaining steps as error or failed
        setStepState(2, 'error', 'Validation or processing pipeline failed.');
        setStepState(3, 'inactive', 'Halted.');
        setStepState(4, 'inactive', 'Halted.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        // Refresh the preview frame as well to show potential template state updates
        const frame = document.getElementById('preview-frame');
        frame.src = frame.src; // Force reload iframe
      }
    });

    // Auto-populate random OTP code
    document.getElementById('otp-code-input').placeholder = Math.floor(100000 + Math.random() * 900000).toString();
  </script>
</body>
</html>
`;
}
