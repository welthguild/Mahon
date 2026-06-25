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
import { 
  renderOtpEmail, 
  renderUpgradeEmail, 
  renderVipApprovalEmail, 
  renderEventInvitationEmail 
} from './src/templates';
import { renderDashboardHtml } from './src/dashboardHtml';
import { db, collection, addDoc, updateDoc, doc, serverTimestamp } from './src/firebase';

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
  const query = c.req.query();
  const otp = query.otp || Math.floor(100000 + Math.random() * 900000).toString();
  const name = query.name || 'Valued User';
  
  // Render HTML using central theme variables from config
  const compiledHtml = renderOtpEmail(otp, name);
  return c.html(compiledHtml);
});

app.get('/dashboard/preview/upgrade', (c) => {
  const query = c.req.query();
  const plan = query.plan || 'Premium VIP Access';
  const price = query.price || '$49.00/mo';
  const name = query.name || 'Valued User';

  // Render invoice upgrade template using central theme variables and sample details
  const compiledHtml = renderUpgradeEmail(plan, price, name);
  return c.html(compiledHtml);
});

app.get('/dashboard/preview/vip_approval', (c) => {
  const query = c.req.query();
  const name = query.name || 'Valued User';

  const compiledHtml = renderVipApprovalEmail(name);
  return c.html(compiledHtml);
});

app.get('/dashboard/preview/event_invite', (c) => {
  const query = c.req.query();
  const name = query.name || 'Valued User';

  const compiledHtml = renderEventInvitationEmail(name);
  return c.html(compiledHtml);
});

/**
 * 3. BUSINESS DISPATCH GATEWAY (POST /api/send)
 * Handles standard JSON validation, template compilation, and live transmission via Resend.
 */
app.post('/api/send', async (c) => {
  let logDocRef: any = null;
  let parsedEmail = '';
  let parsedName = '';
  let parsedTemplate = '';
  let parsedSubject = '';

  try {
    // 1. Safely receive and parse JSON payload
    let body: any;
    try {
      body = await c.req.json();
    } catch (jsonErr: any) {
      return c.json({
        success: false,
        error: 'Invalid request format. Could not parse JSON body.',
        code: 'INVALID_JSON'
      }, 400);
    }

    const { template, email, recipientName, otpCode, planName, amount } = body;
    parsedEmail = email || '';
    parsedName = recipientName ? recipientName.trim() : 'Valued User';
    parsedTemplate = template || '';

    // 2. Client Input Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      // Create a log entry as failed validation
      try {
        await addDoc(collection(db, 'email_logs'), {
          recipient: parsedEmail || 'unknown',
          recipientName: parsedName,
          template: parsedTemplate || 'unknown',
          subject: 'Validation Failed',
          status: 'failed',
          messageId: '',
          error: 'Invalid recipient email structure.',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (logErr: any) {
        console.error('Failed to log validation error:', logErr.message);
      }

      return c.json({
        success: false,
        error: 'Invalid recipient email structure.',
        details: `The email address "${email || ''}" is not formatted correctly.`,
        code: 'VALIDATION_FAILED'
      }, 400);
    }

    const validTemplates = ['otp', 'upgrade', 'vip_approval', 'event_invite'];
    if (!validTemplates.includes(template)) {
      // Create a log entry as failed template validation
      try {
        await addDoc(collection(db, 'email_logs'), {
          recipient: parsedEmail,
          recipientName: parsedName,
          template: parsedTemplate || 'unknown',
          subject: 'Validation Failed',
          status: 'failed',
          messageId: '',
          error: 'Unsupported email template selection.',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (logErr: any) {
        console.error('Failed to log template validation error:', logErr.message);
      }

      return c.json({
        success: false,
        error: 'Unsupported email template selection.',
        details: `The template ID "${template || ''}" is not recognized.`,
        code: 'VALIDATION_FAILED'
      }, 400);
    }

    // 3. Template Compilation
    let finalHtml = '';
    let subject = '';
    const cleanName = parsedName;

    if (template === 'otp') {
      const finalOtp = otpCode || Math.floor(100000 + Math.random() * 900000).toString();
      finalHtml = renderOtpEmail(finalOtp, cleanName);
      subject = mailConfig.templates.otp.subject;
    } else if (template === 'upgrade') {
      const finalPlan = planName || 'Premium VIP Access';
      const finalPrice = amount || '$49.00/mo';
      finalHtml = renderUpgradeEmail(finalPlan, finalPrice, cleanName);
      subject = mailConfig.templates.upgrade.subject;
    } else if (template === 'vip_approval') {
      finalHtml = renderVipApprovalEmail(cleanName);
      subject = mailConfig.templates.vip_approval.subject;
    } else if (template === 'event_invite') {
      finalHtml = renderEventInvitationEmail(cleanName);
      subject = mailConfig.templates.event_invite.subject;
    }
    parsedSubject = subject;

    // Create central log document with 'pending' status
    try {
      logDocRef = await addDoc(collection(db, 'email_logs'), {
        recipient: parsedEmail,
        recipientName: parsedName,
        template: parsedTemplate,
        subject: parsedSubject,
        status: 'pending',
        messageId: '',
        error: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } catch (dbErr: any) {
      console.error('Failed to create pending log in Firestore:', dbErr.message);
    }

    const apiKey = process.env.RESEND_API_KEY;

    // 4. Transmission
    if (!apiKey) {
      // Elegant Sandbox Simulation Fallback when API key is not supplied
      const mockId = `mock_re_` + Math.random().toString(36).substring(2, 11) + `_sandbox`;
      
      if (logDocRef) {
        try {
          await updateDoc(doc(db, 'email_logs', logDocRef.id), {
            status: 'sent',
            messageId: mockId,
            updatedAt: serverTimestamp()
          });
        } catch (dbErr: any) {
          console.error('Failed to update Firestore log with simulation success:', dbErr.message);
        }
      }

      return c.json({
        success: true,
        mode: 'simulation',
        messageId: mockId,
        message: 'Email successfully processed and delivered in sandbox simulation mode.',
        warning: 'RESEND_API_KEY is not defined in your environment secrets. The email was simulated locally instead of live dispatch.'
      });
    }

    // Live Resend Transmission
    const resend = new Resend(apiKey);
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

    if (logDocRef) {
      try {
        await updateDoc(doc(db, 'email_logs', logDocRef.id), {
          status: 'sent',
          messageId: messageId,
          updatedAt: serverTimestamp()
        });
      } catch (dbErr: any) {
        console.error('Failed to update Firestore log with sent status:', dbErr.message);
      }
    }

    return c.json({
      success: true,
      mode: 'live',
      messageId: messageId,
      message: 'Email was successfully verified and accepted by the Resend delivery server.'
    });

  } catch (err: any) {
    const errMsg = err.message || 'An unknown transaction error occurred.';
    
    if (logDocRef) {
      try {
        await updateDoc(doc(db, 'email_logs', logDocRef.id), {
          status: 'failed',
          error: errMsg,
          updatedAt: serverTimestamp()
        });
      } catch (dbErr: any) {
        console.error('Failed to update Firestore log with failed status:', dbErr.message);
      }
    } else if (parsedEmail) {
      // If logDocRef was never created but we failed later, create a failed log entry now
      try {
        await addDoc(collection(db, 'email_logs'), {
          recipient: parsedEmail,
          recipientName: parsedName,
          template: parsedTemplate || 'unknown',
          subject: parsedSubject || 'Transmission Error',
          status: 'failed',
          messageId: '',
          error: errMsg,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (logErr: any) {
        console.error('Failed to create fallback failed log:', logErr.message);
      }
    }

    // Custom smart diagnostic insights for common Resend restrictions
    let diagnosis = 'Please verify that your Resend API credentials are valid and active.';
    
    if (errMsg.includes('You can only send testing emails to your own email address')) {
      diagnosis = 'Your Resend account is currently in sandbox mode, restricting delivery solely to your registered owner email (zzam09984@gmail.com). To send to other recipients, please verify a custom domain under your Resend account dashboard.';
    } else if (errMsg.includes('domain') || errMsg.includes('from address')) {
      diagnosis = `The verified domain for the sender address (${mailConfig.company.fromAddress}) does not match your Resend account domains list. Please verify 'spacexhqvip.com' in your Resend account.`;
    } else if (errMsg.includes('Unauthorized') || errMsg.includes('API key')) {
      diagnosis = 'The configured RESEND_API_KEY secret may be invalid, deactivated, or copied incorrectly.';
    }

    return c.json({
      success: false,
      error: 'Upstream Email Dispatch Failed',
      details: errMsg,
      diagnosis: diagnosis,
      code: 'DELIVERY_FAILED'
    }, 500);
  }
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
