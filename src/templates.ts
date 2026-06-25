/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { mailConfig } from './config.js';

/**
 * Renders the OTP (One-Time Password) Verification Email template.
 * Perfectly integrates the centralized theme variables from src/config.ts.
 * 
 * @param otpCode A 6-digit mock OTP code
 * @param recipientName Name of the recipient (optional)
 * @returns Fully compiled HTML string for the email body
 */
export function renderOtpEmail(otpCode: string, recipientName: string = 'Developer'): string {
  const { theme, company } = mailConfig;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${mailConfig.templates.otp.subject}</title>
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
          max-width: 600px;
          margin: 40px auto;
          background-color: ${theme.cardBackground};
          border: 1px solid ${theme.borderColor};
          border-radius: ${theme.borderRadius};
          padding: 40px;
          box-sizing: border-box;
        }
        .header {
          border-bottom: 1px solid ${theme.borderColor};
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.05em;
          color: ${theme.textColor};
          text-transform: uppercase;
        }
        .title {
          font-size: 24px;
          font-weight: 500;
          margin-top: 0;
          margin-bottom: 16px;
          letter-spacing: -0.02em;
          color: ${theme.textColor};
        }
        .paragraph {
          font-size: 14px;
          line-height: 1.6;
          color: ${theme.mutedTextColor};
          margin-top: 0;
          margin-bottom: 24px;
        }
        .otp-box {
          background-color: ${theme.backgroundColor};
          border: 1px solid ${theme.borderColor};
          border-radius: ${theme.borderRadius};
          padding: 24px;
          text-align: center;
          margin: 30px 0;
        }
        .otp-code {
          font-family: 'JetBrains Mono', Courier, monospace;
          font-size: 36px;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: ${theme.textColor};
          margin: 0;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid ${theme.borderColor};
          font-size: 11px;
          color: ${theme.mutedTextColor};
          line-height: 1.5;
        }
        .footer-link {
          color: ${theme.textColor};
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">${company.name}</div>
        </div>
        <h1 class="title">Security Verification</h1>
        <p class="paragraph">Hello ${recipientName},</p>
        <p class="paragraph">We received a request to access your account. Please use the following one-time verification code to complete your log-in operation. This code will expire in 10 minutes.</p>
        
        <div class="otp-box">
          <div class="otp-code">${otpCode}</div>
        </div>
        
        <p class="paragraph" style="font-size: 12px;">If you did not initiate this request, you can safely ignore this email. Someone may have typed your email address by mistake.</p>
        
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
 * Renders the Upgrade Pending activation Email template.
 * Perfectly integrates the centralized theme variables from src/config.ts.
 * 
 * @param planName Name of the premium plan selected
 * @param amount Price of the premium plan
 * @param recipientName Name of the recipient (optional)
 * @returns Fully compiled HTML string for the email body
 */
export function renderUpgradeEmail(
  planName: string = 'Enterprise Cloud Sandbox',
  amount: string = '$49.00/mo',
  recipientName: string = 'Developer'
): string {
  const { theme, company } = mailConfig;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${mailConfig.templates.upgrade.subject}</title>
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
          max-width: 600px;
          margin: 40px auto;
          background-color: ${theme.cardBackground};
          border: 1px solid ${theme.borderColor};
          border-radius: ${theme.borderRadius};
          padding: 40px;
          box-sizing: border-box;
        }
        .header {
          border-bottom: 1px solid ${theme.borderColor};
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.05em;
          color: ${theme.textColor};
          text-transform: uppercase;
        }
        .title {
          font-size: 24px;
          font-weight: 500;
          margin-top: 0;
          margin-bottom: 16px;
          letter-spacing: -0.02em;
          color: ${theme.textColor};
        }
        .paragraph {
          font-size: 14px;
          line-height: 1.6;
          color: ${theme.mutedTextColor};
          margin-top: 0;
          margin-bottom: 24px;
        }
        .invoice-table {
          width: 100%;
          border-collapse: collapse;
          margin: 30px 0;
        }
        .invoice-th {
          text-align: left;
          padding: 12px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: ${theme.mutedTextColor};
          border-bottom: 1px solid ${theme.borderColor};
        }
        .invoice-td {
          padding: 16px 12px;
          font-size: 14px;
          color: ${theme.textColor};
          border-bottom: 1px solid ${theme.borderColor};
        }
        .button-container {
          text-align: center;
          margin: 30px 0;
        }
        .button {
          display: inline-block;
          background-color: ${theme.textColor};
          color: ${theme.backgroundColor};
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          padding: 14px 32px;
          border-radius: ${theme.borderRadius};
          border: 1px solid ${theme.textColor};
          transition: background-color 0.2s ease;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid ${theme.borderColor};
          font-size: 11px;
          color: ${theme.mutedTextColor};
          line-height: 1.5;
        }
        .footer-link {
          color: ${theme.textColor};
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">${company.name}</div>
        </div>
        <h1 class="title">Upgrade Processing</h1>
        <p class="paragraph">Hello ${recipientName},</p>
        <p class="paragraph">Thank you for upgrading your subscription! Your request is currently pending activation while we register your dedicated server capacity.</p>
        
        <table class="invoice-table">
          <thead>
            <tr>
              <th class="invoice-th">Item Description</th>
              <th class="invoice-th" style="text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="invoice-td" style="font-weight: 500;">${planName}</td>
              <td class="invoice-td" style="text-align: right; font-weight: 500;">${amount}</td>
            </tr>
            <tr>
              <td class="invoice-td" style="color: ${theme.mutedTextColor}; font-size: 12px;">Status: Activation Pending</td>
              <td class="invoice-td" style="text-align: right; color: ${theme.mutedTextColor}; font-size: 12px;">Immediate Bill</td>
            </tr>
          </tbody>
        </table>

        <div class="button-container">
          <a href="${company.website}/dashboard" class="button">Go to Workspace Dashboard</a>
        </div>
        
        <p class="paragraph" style="font-size: 12px; margin-top: 30px;">Once activated, you will receive a secondary confirmation email containing your secure terminal key and server coordinates.</p>
        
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
