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
    try {
      // Receive and parse body payload
      const body = await c.req.json();
      const { template, email, recipientName, otpCode, planName, amount } = body;

      await stream.writeln(JSON.stringify({ type: 'log', status: 'sys', message: 'API dispatch invoked. Raw payload package received.' }));
      await stream.sleep(300);

      // STEP 2: Server Payload Validation
      await stream.writeln(JSON.stringify({ type: 'step', step: 2, status: 'processing', message: 'Authenticating payload format & validating email format...' }));
      await stream.sleep(500);

      // Simple regex check for clean email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        await stream.writeln(JSON.stringify({ type: 'step', step: 2, status: 'error', message: 'Failed during payload validation.' }));
        await stream.writeln(JSON.stringify({ type: 'log', status: 'error', message: 'Validation Error: Recipient email is structurally invalid.' }));
        return;
      }

      if (template !== 'otp' && template !== 'upgrade') {
        await stream.writeln(JSON.stringify({ type: 'step', step: 2, status: 'error', message: 'Failed during payload validation.' }));
        await stream.writeln(JSON.stringify({ type: 'log', status: 'error', message: 'Validation Error: Specified template ID is unknown.' }));
        return;
      }

      // If valid, light up Step 2 on client
      await stream.writeln(JSON.stringify({ type: 'step', step: 2, status: 'success', message: 'Form payload package authorized & validated successfully.' }));
      await stream.writeln(JSON.stringify({ type: 'log', status: 'info', message: `Routing Target: to=${email} | TemplateID=${template}` }));
      await stream.sleep(400);

      // STEP 3: Dispatch to Resend SDK
      await stream.writeln(JSON.stringify({ type: 'step', step: 3, status: 'processing', message: 'Formatting template and establishing Resend SDK handshake...' }));
      await stream.sleep(500);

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
        // Fallback: Sandbox / Simulation mode (prevent crashing server due to missing key)
        await stream.writeln(JSON.stringify({ type: 'log', status: 'warn', message: 'RESEND_API_KEY environment variable is not defined.' }));
        await stream.writeln(JSON.stringify({ type: 'log', status: 'sys', message: 'Launching virtual local mock sandboxed mail server...' }));
        await stream.sleep(800);

        await stream.writeln(JSON.stringify({ type: 'step', step: 3, status: 'success', message: 'Payload queued on virtual mock Resend server.' }));
        await stream.writeln(JSON.stringify({ type: 'log', status: 'info', message: 'Handshake completed with virtual Resend API endpoint. Code: 200 OK.' }));
        await stream.sleep(500);

        // STEP 4: Success / Delivered
        const mockId = `mock_re_` + Math.random().toString(36).substring(2, 11) + `_dev`;
        await stream.writeln(JSON.stringify({ type: 'step', step: 4, status: 'success', message: `Mock email dispatched successfully! ID: ${mockId}` }));
        await stream.writeln(JSON.stringify({ type: 'log', status: 'info', message: `Simulated transaction complete. No charges incurred.` }));
      } else {
        // Live Resend API Integration Mode
        await stream.writeln(JSON.stringify({ type: 'log', status: 'info', message: 'Configured RESEND_API_KEY detected. Initializing live client...' }));
        
        try {
          const resend = new Resend(apiKey);
          await stream.writeln(JSON.stringify({ type: 'log', status: 'info', message: 'Transmitting payload package to live Resend edge servers...' }));
          
          const result = await resend.emails.send({
            from: 'Aether Labs <onboarding@resend.dev>', // Resend standard free sandboxed sender
            to: email,
            subject: subject,
            html: finalHtml
          });

          if (result.error) {
            throw new Error(result.error.message);
          }

          const messageId = result.data?.id || 're_unassigned';

          await stream.writeln(JSON.stringify({ type: 'step', step: 3, status: 'success', message: 'Email successfully verified and accepted by Resend.' }));
          await stream.sleep(400);

          // STEP 4: Live Success
          await stream.writeln(JSON.stringify({ type: 'step', step: 4, status: 'success', message: `Delivered successfully! Resend Message ID: ${messageId}` }));
          await stream.writeln(JSON.stringify({ type: 'log', status: 'info', message: `Handover successful. Production transaction finalized.` }));

        } catch (resendError: any) {
          await stream.writeln(JSON.stringify({ type: 'step', step: 3, status: 'error', message: 'Failed during Resend SDK API call dispatch.' }));
          await stream.writeln(JSON.stringify({ type: 'log', status: 'error', message: `Resend SDK Error: ${resendError.message}` }));
        }
      }

    } catch (err: any) {
      await stream.writeln(JSON.stringify({ type: 'log', status: 'error', message: `Unhandled exception in mail stream: ${err.message}` }));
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
