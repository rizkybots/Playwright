const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');
require('dotenv').config();

// =====================
// PATH CONFIG
// =====================
const reportDir = path.join(process.cwd(), 'playwright-report');
const zipFile = path.join(process.cwd(), 'playwright-report.zip');

// =====================
// ZIP REPORT
// =====================
function zipReport() {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(reportDir)) {
      return reject(new Error('Playwright report tidak ditemukan'));
    }

    const output = fs.createWriteStream(zipFile);
    const archive = archiver('zip', { zlib: { level: 5 } });

    output.on('close', () => resolve(zipFile));
    archive.on('error', reject);

    archive.pipe(output);
    archive.directory(reportDir, false);
    archive.finalize();
  });
}

// =====================
// SEND EMAIL
// =====================
async function sendEmail(filePath) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  return transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.REPORT_TO || process.env.GMAIL_USER,
    subject: 'Playwright Automation Report',
    html: `
      <h3>Playwright Test Report</h3>
      <p>Automation test sudah selesai dijalankan.</p>
      <p>Report ZIP terlampir.</p>
    `,
    attachments: [
      {
        filename: 'playwright-report.zip',
        path: filePath,
      },
    ],
  });
}

// =====================
// SAFE DELETE FILE
// =====================
function safeDelete(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('Cleanup success:', path.basename(filePath));
    }
  } catch (err) {
    console.log('Cleanup failed:', err.message);
  }
}

// =====================
// GLOBAL TEARDOWN
// =====================
module.exports = async () => {
  console.log('=== GLOBAL TEARDOWN START ===');

  // 🔥 CONTROL FLAGS
  const sendReport = process.env.SEND_REPORT === 'true';
  const sendEmailFlag = process.env.EMAIL === 'true';

  const shouldSendEmail = sendReport && sendEmailFlag;

  if (!shouldSendEmail) {
    console.log('Email report DISABLED (safe mode)');
    console.log('SEND_REPORT:', sendReport);
    console.log('EMAIL:', sendEmailFlag);
    return;
  }

  let zipPath;

  try {
    console.log('Creating zip report...');
    zipPath = await zipReport();

    console.log('Sending email...');
    await sendEmail(zipPath);

    console.log('Email sent successfully');
  } catch (err) {
    console.error('Error while sending report:', err.message);
  } finally {
    // 🔥 always cleanup
    if (zipPath) {
      safeDelete(zipPath);
    }
  }

  console.log('=== GLOBAL TEARDOWN END ===');
};