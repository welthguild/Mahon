/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createServer as createHttpServer } from 'http';
import { getRequestListener } from '@hono/node-server';
import { Hono } from 'hono';
import { streamText } from 'hono/streaming';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { Resend } from 'resend';

// Load local configuration and render functions
import { mailConfig } from './src/config';
import { renderOtpEmail, renderUpgradeEmail } from './src/templates';
import { renderDashboardHtml } from './src/dashboardHtml';

// Load environment configurations from .env
dotenv.config();

// Create primary Hono app router
const app = new Hono();

/**
 * 1. DEVELOPER DASHBOARD INTERFACE ROUTE (GET /dashboard)
 * Serves the visually polished, responsive developer workspace.
 */
app.get('/dashboard', (c) => {
  // Renders the single source of truth design system
  const html = renderDashboardHtml();
  return c.html(html);
});

/**
 * 2. EMAIL PREVIEW ROUTES (Browser Visual Inspections)
 * Renders the compiled, clean inline HTML string of each email template.
 */
app.get('/dashboard/preview/otp', (c) => {
  // Generate random 6-digit mock OTP verification code
  const mockOtpCode = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Render HTML using central theme variables from config
  const compiledHtml = renderOtpEmail(mockOtpCode, 'Sandbox Developer');
  return c.html(compiledHtml);
});

app.get('/dashboard/preview/upgrade', (c) => {
  // Render invoice upgrade template using central theme variables and sample details
  const compiledHtml = renderUpgradeEmail(
    'Enterprise Cloud Sandbox',
    '$49.00/mo',
    'Sandbox Developer'
  );
  return c.html(compiledHtml);
});

/**
 * 3. REAL-TIME DELIVERY PIPELINE (POST /api/send)
 * Uses HTTP chunked streaming to log server milestones in real-time.
 * Dynamically pushes updates that light up the Stepper statuses on the client UI.
 */
app.post('/api/send', async (c) => {
  return streamText(c, async (stream) => {
    // Utility functions to make streaming lines extremely robust
    const writeStep = async (step: number, status: 'inactive' | 'processing' | 'success' | 'error', message: string) => {
      await stream.writeln(JSON.stringify({ type: 'step', step, status, message }));
      await stream.sleep(100);
    };

    const writeLog = async (status: 'info' | 'warn' | 'error' | 'sys', message: string) => {
      await stream.writeln(JSON.stringify({ type: 'log', status, message }));
      await stream.sleep(100);
    };

    try {
      // Receive and parse body payload safely
      let body: any;
      try {
        body = await c.req.json();
      } catch (jsonErr: any) {
        await writeLog('error', `JSON Parse Error: ${jsonErr.message}`);
        await writeStep(2, 'error', 'Invalid payload format: could not parse JSON.');
        await writeStep(3, 'inactive', 'Halted due to syntax error.');
        await writeStep(4, 'inactive', 'Halted due to syntax error.');
        return;
      }

      const { template, email, recipientName, otpCode, planName, amount } = body;

      await writeLog('sys', 'API dispatch invoked. Raw payload package received.');
      await stream.sleep(200);

      // STEP 2: Server Payload Validation
      await writeStep(2, 'processing', 'Authenticating payload format & validating email format...');
      await stream.sleep(300);

      // Simple regex check for clean email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        await writeStep(2, 'error', 'Validation Failure: Invalid email structure.');
        await writeLog('error', `Validation Error: The recipient email "${email || ''}" is structurally invalid.`);
        await writeStep(3, 'inactive', 'Halted due to validation failure.');
        await writeStep(4, 'inactive', 'Halted due to validation failure.');
        return;
      }

      if (template !== 'otp' && template !== 'upgrade') {
        await writeStep(2, 'error', 'Validation Failure: Invalid template selection.');
        await writeLog('error', `Validation Error: The specified template ID "${template || ''}" is unknown.`);
        await writeStep(3, 'inactive', 'Halted due to validation failure.');
        await writeStep(4, 'inactive', 'Halted due to validation failure.');
        return;
      }

      // If valid, light up Step 2 on client
      await writeStep(2, 'success', 'Form payload package authorized & validated successfully.');
      await writeLog('info', `Routing Target: to=${email} | TemplateID=${template}`);
      await stream.sleep(300);

      // STEP 3: Dispatch to Resend SDK
      await writeStep(3, 'processing', 'Formatting template and establishing Resend SDK handshake...');
      await stream.sleep(400);

      // Compile content
      let finalHtml = '';
      let subject = '';

      if (template === 'otp') {
        const finalOtp = otpCode || Math.floor(100000 + Math.random() * 900000).toString();
        finalHtml = renderOtpEmail(finalOtp, recipientName || 'Valued Developer');
        subject = mailConfig.templates.otp.subject;
      } else {
        finalHtml = renderUpgradeEmail(planName || 'Enterprise Plan', amount || '$49.00/mo', recipientName || 'Valued Developer');
        subject = mailConfig.templates.upgrade.subject;
      }

      const apiKey = process.env.RESEND_API_KEY;

      if (!apiKey) {
        // Fallback: Sandbox / Simulation mode
        await writeLog('warn', 'RESEND_API_KEY environment variable is not defined.');
        await writeLog('sys', 'Launching virtual local mock sandboxed mail server...');
        await stream.sleep(600);

        await writeStep(3, 'success', 'Payload queued on virtual mock Resend server.');
        await writeLog('info', 'Handshake completed with virtual Resend API endpoint. Code: 200 OK.');
        await stream.sleep(300);

        // STEP 4: Success / Delivered
        const mockId = `mock_re_` + Math.random().toString(36).substring(2, 11) + `_dev`;
        await writeStep(4, 'success', `Mock email dispatched successfully! ID: ${mockId}`);
        await writeLog('info', `Simulated transaction complete. No charges incurred.`);
      } else {
        // Live Resend API Integration Mode
        await writeLog('info', 'Configured RESEND_API_KEY detected. Initializing live client...');
        
        try {
          const resend = new Resend(apiKey);
          await writeLog('info', 'Transmitting payload package to live Resend edge servers...');
          
          const result = await resend.emails.send({
            from: mailConfig.company.fromAddress,
            to: email,
            subject: subject,
            html: finalHtml
          });

          if (result.error) {
            throw new Error(result.error.message);
          }

          const messageId = result.data?.id || 're_unassigned';

          await writeStep(3, 'success', 'Email successfully verified and accepted by Resend.');
          await stream.sleep(300);

          // STEP 4: Live Success
          await writeStep(4, 'success', `Delivered successfully! Resend Message ID: ${messageId}`);
          await writeLog('info', `Handover successful. Production transaction finalized.`);

        } catch (resendError: any) {
          const errMsg = resendError.message || 'Unknown error occurred.';
          await writeStep(3, 'error', 'Failed during Resend SDK API call dispatch.');
          await writeLog('error', `Resend SDK Error: ${errMsg}`);
          await writeStep(4, 'error', 'Delivery failed due to upstream handler error.');

          // Smart Diagnostics for common Resend error patterns
          if (errMsg.includes('You can only send testing emails to your own email address')) {
            await writeLog('warn', '💡 DIAGNOSIS: You are using a Resend free/sandbox account which restricts recipients to the account owner (zzam09984@gmail.com). To send to other emails, please register/verify your custom domain at resend.com.');
          } else if (errMsg.includes('domain') || errMsg.includes('from address')) {
            await writeLog('warn', '💡 DIAGNOSIS: The "from" domain (spacexhqvip.com) is not verified in your Resend account. Please configure domain DNS settings in resend.com or use onboarding@resend.dev to test with yourself.');
          } else if (errMsg.includes('Unauthorized') || errMsg.includes('API key')) {
            await writeLog('warn', '💡 DIAGNOSIS: The RESEND_API_KEY secret may be invalid, deactivated, or copy-pasted incorrectly.');
          }
        }
      }

    } catch (err: any) {
      await writeLog('error', `Unhandled exception in mail stream: ${err.message}`);
      await writeStep(2, 'error', 'Stream broke due to unhandled server error.');
      await writeStep(3, 'inactive', 'Halted.');
      await writeStep(4, 'inactive', 'Halted.');
    }
  });
});

// Adapter converting Hono app listener into standard Node req/res callback
const honoListener = getRequestListener(app.fetch);

const PORT = 3000;

// High-performance static files server helper for Production
function serveStaticFile(reqPath: string, res: any) {
  let safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  if (safePath === '/' || safePath === '') {
    safePath = '/index.html';
  }
  let filePath = path.join(process.cwd(), 'dist', safePath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Fallback to Single Page Application root index.html
      filePath = path.join(process.cwd(), 'dist', 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes: Record<string, string> = {
      '.html': 'text/html',
      '.js': 'text/javascript',
      '.css': 'text/css',
      '.json': 'application/json',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.ico': 'image/x-icon',
    };
    
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
}

// System entry point
async function bootstrap() {
  let viteDevServer: any;

  // Configure HMR or standard routing delegation
  if (process.env.NODE_ENV !== 'production') {
    viteDevServer = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
  }

  // Create native Node server container
  const server = createHttpServer((req, res) => {
    const url = req.url || '';

    // Route endpoints belonging to Hono API or preview systems
    if (url.startsWith('/api/') || url.startsWith('/dashboard')) {
      honoListener(req, res);
    } else {
      // Route everything else through Vite DevServer or Prod Static Assets
      if (process.env.NODE_ENV !== 'production') {
        viteDevServer.middlewares(req, res);
      } else {
        serveStaticFile(url, res);
      }
    }
  });

  // Bind to 0.0.0.0 (ingress requirements)
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server launched successfully. Node Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`Dashboard served locally on: http://localhost:${PORT}/dashboard`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to bootstrap server module:', err);
  process.exit(1);
});
