/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { mailConfig } from './config.js';

/**
 * Shared HTML wrapper to maintain the unified pure-black, flat, sharp-cornered aesthetics
 */
function wrapEmailHtml(title: string, bodyContent: string): string {
  const { theme, company } = mailConfig;
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <style>
        body {
          margin: 0;
          padding: 0;
          background-color: ${theme.backgroundColor};
          color: ${theme.textColor};
          font-family: ${theme.fontFamily};
          -webkit-font-smoothing: antialiased;
        }
        .container {
          width: 100%;
          max-width: 600px;
          margin: 40px auto;
          background-color: ${theme.cardBackground};
          border: 1px solid ${theme.borderColor};
          border-radius: ${theme.borderRadius};
          padding: 40px;
          box-sizing: border-box;
          overflow-x: hidden;
        }
        .header {
          border-bottom: 1px solid ${theme.borderColor};
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: ${theme.textColor};
          text-transform: uppercase;
          white-space: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .logo::-webkit-scrollbar {
          display: none;
        }
        .title {
          font-size: 20px;
          font-weight: 600;
          margin-top: 0;
          margin-bottom: 20px;
          letter-spacing: -0.01em;
          color: ${theme.textColor};
          text-transform: uppercase;
          white-space: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .title::-webkit-scrollbar {
          display: none;
        }
        .paragraph {
          font-size: 14px;
          line-height: 1.6;
          color: ${theme.mutedTextColor};
          margin-top: 0;
          margin-bottom: 20px;
          white-space: nowrap;
          overflow-x: auto;
          scrollbar-width: thin;
        }
        .paragraph::-webkit-scrollbar {
          height: 4px;
        }
        .paragraph::-webkit-scrollbar-track {
          background: transparent;
        }
        .paragraph::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 2px;
        }
        .otp-box {
          background-color: ${theme.backgroundColor};
          border: 1px solid ${theme.borderColor};
          border-radius: ${theme.borderRadius};
          padding: 24px;
          text-align: center;
          margin: 28px 0;
          overflow: hidden;
        }
        .otp-code {
          font-family: 'JetBrains Mono', Courier, monospace;
          font-size: 32px;
          font-weight: 700;
          letter-spacing: 0.25em;
          color: ${theme.textColor};
          margin: 0;
          white-space: nowrap;
          overflow-x: auto;
          scrollbar-width: thin;
        }
        .otp-code::-webkit-scrollbar {
          height: 4px;
        }
        .otp-code::-webkit-scrollbar-track {
          background: transparent;
        }
        .otp-code::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 2px;
        }
        .action-container {
          margin: 28px 0;
          text-align: left;
          overflow: hidden;
        }
        .detail-card {
          background-color: ${theme.backgroundColor};
          border: 1px solid ${theme.borderColor};
          border-radius: ${theme.borderRadius};
          padding: 20px;
          margin: 24px 0;
          overflow: hidden;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          font-size: 13px;
          border-bottom: 1px solid #1c1c1c;
          gap: 16px;
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .detail-label {
          color: ${theme.mutedTextColor};
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.05em;
          white-space: nowrap;
          overflow-x: auto;
          max-width: 40%;
          scrollbar-width: none;
        }
        .detail-label::-webkit-scrollbar {
          display: none;
        }
        .detail-value {
          color: ${theme.textColor};
          font-weight: 500;
          white-space: nowrap;
          overflow-x: auto;
          max-width: 55%;
          scrollbar-width: thin;
        }
        .detail-value::-webkit-scrollbar {
          height: 3px;
        }
        .detail-value::-webkit-scrollbar-track {
          background: transparent;
        }
        .detail-value::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 1.5px;
        }
        .button {
          display: inline-block;
          background-color: ${theme.textColor};
          color: ${theme.backgroundColor};
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          padding: 12px 28px;
          border-radius: ${theme.borderRadius};
          border: 1px solid ${theme.textColor};
          text-transform: uppercase;
          letter-spacing: 0.1em;
          transition: background-color 0.2s ease;
          white-space: nowrap;
          overflow-x: auto;
          max-width: 100%;
          scrollbar-width: none;
        }
        .button::-webkit-scrollbar {
          display: none;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid ${theme.borderColor};
          font-size: 10px;
          color: ${theme.mutedTextColor};
          line-height: 1.5;
          letter-spacing: 0.02em;
          overflow-x: auto;
          white-space: nowrap;
          scrollbar-width: none;
        }
        .footer::-webkit-scrollbar {
          display: none;
        }
        .footer-link {
          color: ${theme.textColor};
          text-decoration: none;
          font-weight: 500;
          white-space: nowrap;
          overflow-x: auto;
          display: inline-block;
          max-width: 100%;
          scrollbar-width: none;
        }
        .footer-link::-webkit-scrollbar {
          display: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">${company.name}</div>
        </div>
        ${bodyContent}
        <div class="footer">
          <div>&copy; ${new Date().getFullYear()} ${company.name}. All rights reserved.</div>
          <div style="margin-top: 4px;">${company.address}</div>
          <div style="margin-top: 8px;"><a href="${company.website}" class="footer-link">${company.website}</a></div>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Renders the OTP (One-Time Password) Verification Email template (5 Sentences).
 */
export function renderOtpEmail(otpCode: string, recipientName: string = 'User'): string {
  const code = otpCode || '000000';
  const body = `
    <h1 class="title">Security Verification</h1>
    <p class="paragraph" style="color: #ffffff;">Hi ${recipientName},</p>
    <p class="paragraph">We received a sign-in request for your account.</p>
    
    <div class="otp-box">
      <div class="otp-code">${code}</div>
    </div>
    
    <p class="paragraph">Your verification code is ${code}.</p>
    <p class="paragraph">This code expires in 10 minutes.</p>
    <p class="paragraph">If this wasn’t you, please ignore this email.</p>
  `;
  return wrapEmailHtml(mailConfig.templates.otp.subject, body);
}

/**
 * Renders the Membership Upgrade Activation Email template (5 Sentences).
 */
export function renderUpgradeEmail(
  planName: string = 'Premium Member',
  amount: string = '$49.00/mo',
  recipientName: string = 'User'
): string {
  const body = `
    <h1 class="title">Upgrade Processing</h1>
    <p class="paragraph" style="color: #ffffff;">Hi ${recipientName},</p>
    <p class="paragraph">Thanks for upgrading to ${planName}.</p>
    
    <div class="detail-card">
      <div class="detail-row">
        <span class="detail-label">Selected Tier</span>
        <span class="detail-value">${planName}</span>
      </div>
      <div class="detail-row">
        <span class="detail-label">Subscription Rate</span>
        <span class="detail-value">${amount}</span>
      </div>
    </div>
    
    <p class="paragraph">We’re currently processing your upgrade.</p>
    <p class="paragraph">We’ll notify you as soon as everything is ready.</p>
    <p class="paragraph">Thank you for being part of our community.</p>
  `;
  return wrapEmailHtml(mailConfig.templates.upgrade.subject, body);
}

/**
 * Renders the VIP Membership Approval Email template (5 Sentences).
 */
export function renderVipApprovalEmail(recipientName: string = 'User'): string {
  const body = `
    <h1 class="title">VIP Approved</h1>
    <p class="paragraph" style="color: #ffffff;">Hi ${recipientName},</p>
    <p class="paragraph">Your VIP membership has been approved.</p>
    
    <div class="action-container">
      <a href="${mailConfig.company.website}/dashboard" class="button">Access Member Portal</a>
    </div>
    
    <p class="paragraph">Your account now has access to VIP benefits and updates.</p>
    <p class="paragraph">Watch for future announcements and opportunities.</p>
    <p class="paragraph">We’re excited to have you with us.</p>
  `;
  return wrapEmailHtml(mailConfig.templates.vip_approval.subject, body);
}

/**
 * Renders the Exclusive Event Invitation Email template (5 Sentences).
 */
export function renderEventInvitationEmail(recipientName: string = 'User'): string {
  const body = `
    <h1 class="title">Event Invitation</h1>
    <p class="paragraph" style="color: #ffffff;">Hi ${recipientName},</p>
    <p class="paragraph">You’re invited to an upcoming SpaceX community event.</p>
    
    <div class="action-container">
      <a href="${mailConfig.company.website}/dashboard" class="button">RSVP & View Details</a>
    </div>
    
    <p class="paragraph">Event details are available in your member dashboard.</p>
    <p class="paragraph">Please confirm your attendance if you plan to join.</p>
    <p class="paragraph">We look forward to seeing you there.</p>
  `;
  return wrapEmailHtml(mailConfig.templates.event_invite.subject, body);
}
