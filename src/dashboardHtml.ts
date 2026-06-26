/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { mailConfig } from './config.js';

/**
 * Compiles and returns the full Business Mail Dispatch Dashboard HTML.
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
  <title>Aether Mail — Business Dispatch Control</title>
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
    #preview-active-url::-webkit-scrollbar {
      display: none;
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
<body class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] font-sans antialiased selection:bg-white selection:text-black min-h-screen w-full p-0 m-0 overflow-y-auto">

  <!-- Dashboard Workspace Grid -->
  <main class="grid grid-cols-1 md:grid-cols-12 gap-6 w-full p-1">
    
    <!-- Left Panel: Dispatch Console (6 Cols) -->
    <section class="md:col-span-6 flex flex-col space-y-6">
      
      <!-- Send Email Controller Panel -->
      <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] p-6 flex flex-col space-y-5">
            <div class="border-b border-[${theme.borderColor}] pb-3">
              <h2 class="text-sm font-bold uppercase tracking-wider font-mono">Mail Dispatch Console</h2>
              <p class="text-xs text-[${theme.mutedTextColor}] mt-1">Configure client recipient parameters and trigger a safe email transmission.</p>
            </div>

            <form id="delivery-form" class="space-y-4">
              <!-- Template Selection -->
              <div class="flex flex-col space-y-1.5">
                <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="template-select">Email Template</label>
                <select id="template-select" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-base md:text-sm font-mono cursor-pointer">
                  <option value="${templates.otp.id}">${templates.otp.name}</option>
                  <option value="${templates.upgrade.id}">${templates.upgrade.name}</option>
                  <option value="${templates.vip_approval.id}">${templates.vip_approval.name}</option>
                  <option value="${templates.event_invite.id}">${templates.event_invite.name}</option>
                </select>
              </div>

              <!-- Recipient Email -->
              <div class="flex flex-col space-y-1.5">
                <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="recipient-email">Recipient Email Address</label>
                <input type="email" id="recipient-email" required placeholder="recipient@example.com" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-base md:text-sm font-mono placeholder:text-neutral-700">
              </div>

              <!-- Recipient Name (General for personalization) -->
              <div class="flex flex-col space-y-1.5">
                <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="recipient-name">Recipient Full Name</label>
                <input type="text" id="recipient-name" value="Alex Rivera" placeholder="Alex Rivera" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-base md:text-sm font-mono">
              </div>

              <!-- Dynamic Parameters (Template Dependent) -->
              <div id="otp-param-container" class="flex flex-col space-y-1.5">
                <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="otp-code-input">OTP Verification Code</label>
                <input type="text" id="otp-code-input" placeholder="Random 6-digit Code" maxlength="6" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-base md:text-sm font-mono placeholder:text-neutral-700">
              </div>

              <div id="upgrade-param-container" class="grid grid-cols-2 gap-4 hidden">
                <div class="flex flex-col space-y-1.5">
                  <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="plan-name-input">Selected Plan</label>
                  <input type="text" id="plan-name-input" value="Premium VIP Access" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-base md:text-sm font-mono">
                </div>
                <div class="flex flex-col space-y-1.5">
                  <label class="text-xs font-mono uppercase tracking-wider text-[${theme.mutedTextColor}]" for="plan-price-input">Plan Price</label>
                  <input type="text" id="plan-price-input" value="$49.00/mo" class="bg-[${theme.backgroundColor}] text-[${theme.textColor}] border border-[${theme.borderColor}] px-3 py-2.5 focus:border-[${theme.textColor}] focus:outline-none transition-colors text-base md:text-sm font-mono">
                </div>
              </div>

              <!-- Trigger Button -->
              <button type="submit" id="submit-btn" class="w-full bg-[${theme.textColor}] text-[${theme.backgroundColor}] hover:bg-neutral-200 transition-colors py-3 font-mono font-bold uppercase tracking-wider text-xs border border-[${theme.textColor}] cursor-pointer">
                Dispatch Email &rarr;
              </button>
            </form>
          </div>

        </section>

        <!-- Right Panel: Visual Template & Status Report (6 Cols) -->
        <section class="lg:col-span-6 flex flex-col space-y-6">
          
          <!-- Visual Stage Preview Container -->
          <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] flex flex-col h-[400px]">
            <div class="border-b border-[${theme.borderColor}] px-4 py-2.5 flex items-center justify-between bg-neutral-950 gap-4 overflow-hidden">
              <span class="text-[11px] font-mono uppercase tracking-widest text-[${theme.mutedTextColor}] shrink-0 whitespace-nowrap">Visual Template Preview</span>
              <span id="preview-active-url" class="text-[10px] font-mono text-neutral-500 flex-grow text-right overflow-x-auto whitespace-nowrap min-w-0" style="scrollbar-width: none; -ms-overflow-style: none;">/dashboard/preview/otp</span>
            </div>
            <div class="flex-grow bg-neutral-900 relative">
              <iframe name="preview-iframe" id="preview-frame" src="/dashboard/preview/otp" class="w-full h-full border-none bg-black"></iframe>
            </div>
          </div>

          <!-- Quick Template Selector Tabs directly under preview -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button id="tab-otp-btn" class="border border-white bg-black p-3 text-left transition-all hover:bg-neutral-950 group">
              <span class="block text-[10px] font-mono text-white uppercase font-bold">1. OTP Code</span>
              <span class="block text-[10px] text-neutral-400 mt-1">Interactive security</span>
            </button>
            <button id="tab-upgrade-btn" class="border border-[${theme.borderColor}] bg-black p-3 text-left transition-all hover:bg-neutral-950 hover:border-neutral-400 group">
              <span class="block text-[10px] font-mono text-[${theme.mutedTextColor}] uppercase font-bold group-hover:text-white">2. Upgrade</span>
              <span class="block text-[10px] text-neutral-500 mt-1">Processing status</span>
            </button>
            <button id="tab-vip-btn" class="border border-[${theme.borderColor}] bg-black p-3 text-left transition-all hover:bg-neutral-950 hover:border-neutral-400 group">
              <span class="block text-[10px] font-mono text-[${theme.mutedTextColor}] uppercase font-bold group-hover:text-white">3. VIP Approved</span>
              <span class="block text-[10px] text-neutral-500 mt-1">Welcome priorities</span>
            </button>
            <button id="tab-event-btn" class="border border-[${theme.borderColor}] bg-black p-3 text-left transition-all hover:bg-neutral-950 hover:border-neutral-400 group">
              <span class="block text-[10px] font-mono text-[${theme.mutedTextColor}] uppercase font-bold group-hover:text-white">4. Invitation</span>
              <span class="block text-[10px] text-neutral-500 mt-1">Community event</span>
            </button>
          </div>

          <!-- Unified Business Status Report Panel -->
          <div class="bg-[${theme.cardBackground}] border border-[${theme.borderColor}] p-6 flex flex-col space-y-4">
            <div class="border-b border-[${theme.borderColor}] pb-2.5">
              <h3 class="text-xs font-bold uppercase tracking-wider font-mono">Transmission Status Report</h3>
            </div>
            
            <div id="status-display-box" class="border border-[${theme.borderColor}] p-4 flex flex-col space-y-2.5 bg-black">
              <div class="flex items-center space-x-2">
                <div id="status-indicator-dot" class="w-2 h-2 bg-neutral-500"></div>
                <span id="status-title" class="font-mono text-xs font-bold uppercase tracking-wider">Ready to dispatch</span>
              </div>
              <p id="status-description" class="text-xs text-neutral-400">Configure parameters on the left and select "Dispatch Email". Your chosen variables will map instantly.</p>
              
              <!-- Smart business advisor diagnostic block -->
              <div id="status-advise-box" class="hidden border-t border-neutral-900 pt-2.5 mt-2.5">
                <span class="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">System Diagnostic Insight:</span>
                <p id="status-advise" class="text-xs text-yellow-500/80 mt-1 font-mono leading-relaxed"></p>
              </div>
            </div>
          </div>

        </section>

      </main>

  <script>
    // Mobile Drawer Script
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileSidebarDrawer = document.getElementById('mobile-sidebar-drawer');
    const mobileSidebarBackdrop = document.getElementById('mobile-sidebar-backdrop');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    if (mobileMenuToggle && mobileSidebarDrawer && mobileSidebarBackdrop) {
      mobileMenuToggle.addEventListener('click', () => {
        const isOpen = !mobileSidebarDrawer.classList.contains('-translate-x-full');
        if (isOpen) {
          mobileSidebarDrawer.classList.add('-translate-x-full');
          mobileSidebarBackdrop.classList.add('hidden');
          menuIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        } else {
          mobileSidebarDrawer.classList.remove('-translate-x-full');
          mobileSidebarBackdrop.classList.remove('hidden');
          menuIcon.classList.add('hidden');
          closeIcon.classList.remove('hidden');
        }
      });

      mobileSidebarBackdrop.addEventListener('click', () => {
        mobileSidebarDrawer.classList.add('-translate-x-full');
        mobileSidebarBackdrop.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      });
    }

    // System Styling colors
    const successColor = '${theme.successColor}';
    const errorColor = '${theme.errorColor}';
    const mutedColor = '${theme.mutedTextColor}';
    const accentColor = '${theme.accentColor}';

    // Interactive elements
    const templateSelect = document.getElementById('template-select');
    const otpContainer = document.getElementById('otp-param-container');
    const upgradeContainer = document.getElementById('upgrade-param-container');

    const recipientNameInput = document.getElementById('recipient-name');
    const otpCodeInput = document.getElementById('otp-code-input');
    const planNameInput = document.getElementById('plan-name-input');
    const planPriceInput = document.getElementById('plan-price-input');

    const tabOtpBtn = document.getElementById('tab-otp-btn');
    const tabUpgradeBtn = document.getElementById('tab-upgrade-btn');
    const tabVipBtn = document.getElementById('tab-vip-btn');
    const tabEventBtn = document.getElementById('tab-event-btn');
    const previewFrame = document.getElementById('preview-frame');
    const previewActiveUrl = document.getElementById('preview-active-url');

    // Status Report elements
    const statusDot = document.getElementById('status-indicator-dot');
    const statusTitle = document.getElementById('status-title');
    const statusDescription = document.getElementById('status-description');
    const adviseBox = document.getElementById('status-advise-box');
    const adviseText = document.getElementById('status-advise');

    // Form submission
    const deliveryForm = document.getElementById('delivery-form');
    const submitBtn = document.getElementById('submit-btn');

    // Helper to regenerate placeholders
    const defaultOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
    otpCodeInput.placeholder = defaultOtpCode;

    // Synchronize Form input visual elements with template preview iframe
    function syncTemplatePreview() {
      const template = templateSelect.value;
      const name = encodeURIComponent(recipientNameInput.value || 'Alex Rivera');
      
      if (template === 'otp') {
        const otp = encodeURIComponent(otpCodeInput.value || defaultOtpCode);
        const url = '/dashboard/preview/otp?name=' + name + '&otp=' + otp;
        previewFrame.src = url;
        previewActiveUrl.textContent = url;
      } else if (template === 'upgrade') {
        const plan = encodeURIComponent(planNameInput.value || 'Premium VIP Access');
        const price = encodeURIComponent(planPriceInput.value || '$49.00/mo');
        const url = '/dashboard/preview/upgrade?name=' + name + '&plan=' + plan + '&price=' + price;
        previewFrame.src = url;
        previewActiveUrl.textContent = url;
      } else if (template === 'vip_approval') {
        const url = '/dashboard/preview/vip_approval?name=' + name;
        previewFrame.src = url;
        previewActiveUrl.textContent = url;
      } else if (template === 'event_invite') {
        const url = '/dashboard/preview/event_invite?name=' + name;
        previewFrame.src = url;
        previewActiveUrl.textContent = url;
      }
    }

    // Attach sync triggers to form elements
    templateSelect.addEventListener('change', () => {
      const selected = templateSelect.value;
      
      // Hide and show dynamic parameters
      if (selected === 'otp') {
        otpContainer.classList.remove('hidden');
        upgradeContainer.classList.add('hidden');
      } else if (selected === 'upgrade') {
        otpContainer.classList.add('hidden');
        upgradeContainer.classList.remove('hidden');
      } else {
        otpContainer.classList.add('hidden');
        upgradeContainer.classList.add('hidden');
      }

      // Sync active states across all 4 selector tabs
      const tabs = [
        { id: 'otp', element: tabOtpBtn, name: '1. OTP Code' },
        { id: 'upgrade', element: tabUpgradeBtn, name: '2. Upgrade' },
        { id: 'vip_approval', element: tabVipBtn, name: '3. VIP Approved' },
        { id: 'event_invite', element: tabEventBtn, name: '4. Invitation' }
      ];

      tabs.forEach(tab => {
        if (tab.id === selected) {
          tab.element.className = 'border border-white bg-black p-3 text-left transition-all hover:bg-neutral-950 group';
          tab.element.querySelector('span').className = 'block text-[10px] font-mono text-white uppercase font-bold';
        } else {
          tab.element.className = 'border border-[${theme.borderColor}] bg-black p-3 text-left transition-all hover:bg-neutral-950 hover:border-neutral-400 group';
          tab.element.querySelector('span').className = 'block text-[10px] font-mono text-[${theme.mutedTextColor}] uppercase font-bold group-hover:text-white';
        }
      });

      syncTemplatePreview();
    });

    [recipientNameInput, otpCodeInput, planNameInput, planPriceInput].forEach(element => {
      element.addEventListener('input', syncTemplatePreview);
    });

    // Quick Tab Clicks
    tabOtpBtn.addEventListener('click', () => {
      templateSelect.value = 'otp';
      templateSelect.dispatchEvent(new Event('change'));
    });

    tabUpgradeBtn.addEventListener('click', () => {
      templateSelect.value = 'upgrade';
      templateSelect.dispatchEvent(new Event('change'));
    });

    tabVipBtn.addEventListener('click', () => {
      templateSelect.value = 'vip_approval';
      templateSelect.dispatchEvent(new Event('change'));
    });

    tabEventBtn.addEventListener('click', () => {
      templateSelect.value = 'event_invite';
      templateSelect.dispatchEvent(new Event('change'));
    });

    // Update system display reporting
    function setReportStatus(state, title, desc, advice = '') {
      adviseBox.classList.add('hidden');
      statusDot.className = 'w-2 h-2';

      if (state === 'idle') {
        statusDot.classList.add('bg-neutral-500');
        statusTitle.textContent = title;
        statusTitle.className = 'font-mono text-xs font-bold uppercase tracking-wider text-neutral-400';
        statusDescription.textContent = desc;
      }
      else if (state === 'pending') {
        statusDot.classList.add('bg-yellow-500', 'animate-pulse');
        statusTitle.textContent = title;
        statusTitle.className = 'font-mono text-xs font-bold uppercase tracking-wider text-yellow-500';
        statusDescription.textContent = desc;
      }
      else if (state === 'success') {
        statusDot.classList.add('bg-[${theme.successColor}]');
        statusTitle.textContent = title;
        statusTitle.className = 'font-mono text-xs font-bold uppercase tracking-wider text-[${theme.successColor}]';
        statusDescription.textContent = desc;
      }
      else if (state === 'error') {
        statusDot.classList.add('bg-[${theme.errorColor}]');
        statusTitle.textContent = title;
        statusTitle.className = 'font-mono text-xs font-bold uppercase tracking-wider text-[${theme.errorColor}]';
        statusDescription.textContent = desc;
        
        if (advice) {
          adviseBox.classList.remove('hidden');
          adviseText.textContent = advice;
        }
      }
    }

    // Process Mail Dispatch Submission
    deliveryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = document.getElementById('recipient-email').value;
      const template = templateSelect.value;
      const recipientName = recipientNameInput.value;

      const payload = {
        template: template,
        email: email,
        recipientName: recipientName
      };

      if (template === 'otp') {
        payload.otpCode = otpCodeInput.value || defaultOtpCode;
      } else {
        payload.planName = planNameInput.value;
        payload.amount = planPriceInput.value;
      }

      // UI state locking
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
      setReportStatus('pending', 'Transmitting transaction...', 'Form package approved and dispatched to API portal. Awaiting server-side response and delivery clearance.');

      try {
        const response = await fetch('/api/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (response.ok && data.success) {
          if (data.mode === 'simulation') {
            setReportStatus('success', 'Simulated Delivery Successful', 'The dispatch was successfully processed locally. Message ID: ' + data.messageId + '. Info: ' + data.warning);
          } else {
            setReportStatus('success', 'Email Delivered Successfully', 'Verified and accepted by Resend servers. Message ID: ' + data.messageId + '. User ' + recipientName + ' (' + email + ') will receive the personalized layout shortly.');
          }
        } else {
          const errMsg = data.error || 'Server rejected transaction.';
          const details = data.details || 'Operational error during mail validation or Resend connection.';
          const diagnosis = data.diagnosis || 'Please ensure your RESEND_API_KEY environment secret is entered properly.';
          setReportStatus('error', errMsg, details, diagnosis);
        }
      } catch (err) {
        setReportStatus('error', 'Network Connection Failed', 'Failed to reach the API dispatch gateway. Please check that your server instance is running.', err.message);
      } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        // Refresh frame to represent synced values
        syncTemplatePreview();
      }
    });

    // Initialize layout
    syncTemplatePreview();
  </script>
</body>
</html>
`;
}

