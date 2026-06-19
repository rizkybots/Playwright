const fs = require('fs');
const path = require('path');

// =====================
// CONFIG SAFE PATH (AUTO DETECT)
// =====================
function getJsonPath() {
  const candidates = [
    path.join(process.cwd(), 'test-results.json'),
    path.join(process.cwd(), 'test-results', 'results.json'),
  ];

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }

  return null;
}

// =====================
// READ PLAYWRIGHT JSON (SAFE)
// =====================
function readResults() {
  const filePath = getJsonPath();

  if (!filePath) {
    throw new Error(
      `❌ JSON report tidak ditemukan. Pastikan Playwright JSON reporter aktif.`
    );
  }

  const raw = fs.readFileSync(filePath, 'utf-8');

  if (!raw || !raw.trim()) {
    throw new Error('❌ test-results.json kosong');
  }

  return JSON.parse(raw);
}

// =====================
// TRANSFORM (FULL PLAYWRIGHT DATA)
// =====================
function transform(results) {
  const tests = [];

  const summary = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    duration: 0,
  };

  const suites = results.suites || [];

  function walkSuite(suite, suiteName = '') {
    if (!suite) return;

    const currentSuite = suite.title || suiteName;

    // CASE 1: specs structure
    if (Array.isArray(suite.specs)) {
      suite.specs.forEach(spec => {
        (spec.tests || []).forEach(test => {
          pushTest(test, spec.file, currentSuite);
        });
      });
    }

    // CASE 2: direct tests structure
    if (Array.isArray(suite.tests)) {
      suite.tests.forEach(test => {
        pushTest(test, suite.file || '', currentSuite);
      });
    }

    // recursive suites
    if (Array.isArray(suite.suites)) {
      suite.suites.forEach(s => walkSuite(s, currentSuite));
    }
  }

  function pushTest(test, file, suite) {
    summary.total++;

    const result =
      test.results?.find(r => r.status) ||
      test.results?.[0] ||
      {};

    const status = result.status || 'unknown';

    if (status === 'passed') summary.passed++;
    else if (status === 'failed') summary.failed++;
    else if (status === 'skipped') summary.skipped++;

    summary.duration += result.duration || 0;

    tests.push({
      title: test.title || 'Untitled test',
      suite: suite || '',
      file: file || '',
      status,
      duration: result.duration || 0,
      error: result.error?.message || null,
      steps: result.steps || [],
      attachments: result.attachments || [],
    });
  }

  suites.forEach(s => walkSuite(s));

  return { summary, tests };
}

// =====================
// ESCAPE HTML SAFE
// =====================
function escapeHtml(str) {
  if (!str) return '';
  return str
    .toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// =====================
// BUILD HTML (FULL PLAYWRIGHT DATA)
// =====================
function buildHTML({ summary, tests }) {
  const rows = tests
    .map(t => {
      const color =
        t.status === 'passed'
          ? 'green'
          : t.status === 'failed'
          ? 'red'
          : 'orange';

      return `
        <tr>
          <td>
            <b>${escapeHtml(t.title)}</b><br/>
            <small style="color:gray">${escapeHtml(t.suite)}</small><br/>
            <small>${escapeHtml(t.file)}</small>
          </td>

          <td style="color:${color};font-weight:bold">
            ${t.status}
          </td>

          <td>${t.duration} ms</td>

          <td>
            ${
              t.error
                ? `<pre style="color:red;white-space:pre-wrap">${escapeHtml(
                    t.error
                  )}</pre>`
                : '-'
            }
          </td>
        </tr>
      `;
    })
    .join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Playwright Report</title>
  <style>
    body { font-family: Arial; padding: 20px; background:#fafafa; }

    .summary {
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 10px;
      margin-bottom: 20px;
      background: white;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background: white;
    }

    th, td {
      border: 1px solid #ddd;
      padding: 10px;
      font-size: 13px;
      vertical-align: top;
    }

    th { background: #f4f4f4; }

    small { font-size: 11px; }
  </style>
</head>

<body>

<h2>🧪 Playwright Full Custom Report</h2>

<div class="summary">
  <p><b>Total:</b> ${summary.total}</p>
  <p><b style="color:green">Passed:</b> ${summary.passed}</p>
  <p><b style="color:red">Failed:</b> ${summary.failed}</p>
  <p><b>Skipped:</b> ${summary.skipped}</p>
  <p><b>Duration:</b> ${summary.duration} ms</p>
</div>

<table>
  <thead>
    <tr>
      <th>Test Info</th>
      <th>Status</th>
      <th>Duration</th>
      <th>Error</th>
    </tr>
  </thead>

  <tbody>
    ${rows}
  </tbody>
</table>

</body>
</html>
  `;
}

// =====================
// MAIN
// =====================
function generateReport() {
  const results = readResults();
  const data = transform(results);
  const html = buildHTML(data);

  const outputPath = path.join(process.cwd(), 'playwright-report.html');
  fs.writeFileSync(outputPath, html, 'utf-8');

  return outputPath;
}

module.exports = generateReport;