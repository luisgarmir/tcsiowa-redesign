/**
 * TCS website form handler (Google Apps Script web app).
 *
 * Receives the Request a Quote, Contact and Careers forms from the website,
 * saves any uploaded files to a private Google Drive folder, logs every
 * submission to a Google Sheet, and emails it to the right inbox.
 *
 * Setup: see README.md. In short:
 *   1. Paste this file into a new Apps Script project (script.google.com)
 *      owned by a company Google account.
 *   2. Edit CONFIG below (inboxes).
 *   3. Run setup() once and approve the permissions.
 *   4. Deploy > New deployment > Web app
 *        Execute as: Me    Who has access: Anyone
 *   5. Paste the web app URL into forms.js on the website.
 */

var CONFIG = {
  // Where each form is emailed. Several addresses: separate with commas.
  RECIPIENTS: {
    quote: 'sales@tcsiowa.com',
    contact: 'info@tcsiowa.com',
    careers: 'hr@tcsiowa.com'
  },

  // Uploads. Keep in step with MAX_TOTAL_MB in forms.js.
  MAX_FILES: 5,
  MAX_TOTAL_MB: 15,
  ALLOWED_EXTENSIONS: [
    'pdf', 'dwg', 'dxf', 'step', 'stp', 'igs', 'iges', 'sldprt', 'sldasm',
    'x_t', 'x_b', 'stl', 'jpg', 'jpeg', 'png', 'tif', 'tiff',
    'doc', 'docx', 'xls', 'xlsx', 'csv', 'txt', 'rtf', 'zip'
  ],

  // Spam protection.
  MIN_SECONDS_ON_PAGE: 3,        // bots submit instantly
  MAX_PER_EMAIL_PER_HOUR: 5,     // simple flood limit per sender address

  // Names used by setup() when it creates the folder and the log sheet.
  FOLDER_NAME: 'TCS Website Submissions',
  SHEET_NAME: 'TCS Website Submissions Log'
};

// Fields each form must send, and every field each form may send.
var FORMS = {
  quote: {
    label: 'Quote request',
    required: ['name', 'email'],
    fields: ['name', 'company', 'email', 'phone', 'partName', 'quantity',
             'material', 'requiredDate', 'additionalInfo']
  },
  contact: {
    label: 'Contact message',
    required: ['name', 'email', 'message'],
    fields: ['name', 'company', 'email', 'phone', 'message']
  },
  careers: {
    label: 'Job application',
    required: ['fullName', 'email'],
    fields: ['fullName', 'email', 'phone', 'positionInterest', 'heardAbout']
  }
};

var FIELD_LABELS = {
  name: 'Name', fullName: 'Name', company: 'Company', email: 'Email',
  phone: 'Phone', partName: 'Part / project', quantity: 'Quantity',
  material: 'Material', requiredDate: 'Required date',
  additionalInfo: 'Additional information', message: 'Message',
  positionInterest: 'Position of interest', heardAbout: 'Heard about TCS from'
};

/* ------------------------------------------------------------------ */
/* One-time setup                                                      */
/* ------------------------------------------------------------------ */

/** Run once from the editor. Creates the Drive folder and the log sheet. */
function setup() {
  var props = PropertiesService.getScriptProperties();

  if (!props.getProperty('FOLDER_ID')) {
    var folder = DriveApp.createFolder(CONFIG.FOLDER_NAME);
    props.setProperty('FOLDER_ID', folder.getId());
  }
  if (!props.getProperty('SHEET_ID')) {
    var ss = SpreadsheetApp.create(CONFIG.SHEET_NAME);
    var sheet = ss.getSheets()[0];
    sheet.setName('Submissions');
    sheet.appendRow(['Received', 'Form', 'Name', 'Company', 'Email', 'Phone',
                     'Details', 'Files', 'Emailed to']);
    props.setProperty('SHEET_ID', ss.getId());
  }

  // Make the log easy to read (safe to re-run).
  var log = SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getSheets()[0];
  log.setFrozenRows(1);
  log.getRange('A1:I1').setFontWeight('bold').setBackground('#e8eef4');
  [150, 120, 160, 180, 200, 120, 380, 220, 180].forEach(function (w, i) {
    log.setColumnWidth(i + 1, w);
  });
  log.getRange('A:I').setVerticalAlignment('top');
  log.getRange('G:G').setWrap(true);

  Logger.log('Folder: ' + DriveApp.getFolderById(props.getProperty('FOLDER_ID')).getUrl());
  Logger.log('Log sheet: ' + SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getUrl());
  Logger.log('Daily email quota left: ' + MailApp.getRemainingDailyQuota());
}

/* ------------------------------------------------------------------ */
/* Web app entry points                                                */
/* ------------------------------------------------------------------ */

/** Lets you open the web app URL in a browser to check it is live. */
function doGet() {
  return json_({ ok: true, service: 'TCS website forms' });
}

function doPost(e) {
  try {
    var data = parseBody_(e);
    var result = handleSubmission_(data);
    return json_(result);
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return json_({ ok: false, error: 'server' });
  }
}

/* ------------------------------------------------------------------ */
/* Core                                                                */
/* ------------------------------------------------------------------ */

function handleSubmission_(data) {
  var formType = String(data.formType || '');
  var form = FORMS[formType];
  if (!form) return { ok: false, error: 'unknown_form' };

  // Spam checks. A filled honeypot or an instant submit gets a quiet "ok",
  // so bots learn nothing, but nothing is saved or sent.
  if (data.website_url) return { ok: true };
  var seconds = Number(data.elapsedMs || 0) / 1000;
  if (seconds < CONFIG.MIN_SECONDS_ON_PAGE) return { ok: true };

  var fields = cleanFields_(data.fields || {}, form.fields);

  for (var i = 0; i < form.required.length; i++) {
    if (!fields[form.required[i]]) return { ok: false, error: 'missing_' + form.required[i] };
  }
  if (!isEmail_(fields.email)) return { ok: false, error: 'bad_email' };
  if (!underRateLimit_(fields.email)) return { ok: false, error: 'rate_limited' };

  var files = checkFiles_(data.files || []);
  if (files.error) return { ok: false, error: files.error };

  var who = fields.name || fields.fullName;
  var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HHmm');

  // Save files to Drive: one subfolder per submission.
  var saved = [];
  var folderUrl = '';
  if (files.list.length) {
    var root = DriveApp.getFolderById(prop_('FOLDER_ID'));
    var sub = root.createFolder(stamp + ' ' + form.label + ' - ' + safeName_(who));
    folderUrl = sub.getUrl();
    files.list.forEach(function (f) {
      var file = sub.createFile(f.blob);
      saved.push({ name: file.getName(), url: file.getUrl(), blob: f.blob });
    });
  }

  // Email.
  var to = CONFIG.RECIPIENTS[formType];
  var subject = form.label + ' from ' + who + (fields.company ? ' (' + fields.company + ')' : '');
  if (formType === 'quote' && fields.partName) subject += ': ' + fields.partName;

  MailApp.sendEmail({
    to: to,
    replyTo: fields.email,
    name: 'TCS Website',
    subject: subject,
    htmlBody: emailHtml_(form, fields, saved, folderUrl),
    attachments: saved.map(function (s) { return s.blob; })
  });

  // Log (a backup record even if an email goes astray).
  var details = form.fields
    .filter(function (k) { return ['name', 'fullName', 'company', 'email', 'phone'].indexOf(k) < 0 && fields[k]; })
    .map(function (k) { return FIELD_LABELS[k] + ': ' + fields[k]; })
    .join('\n');
  SpreadsheetApp.openById(prop_('SHEET_ID')).getSheets()[0].appendRow([
    new Date(), form.label, who, fields.company || '', fields.email, fields.phone || '',
    details, folderUrl, to
  ]);

  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) throw new Error('empty body');
  return JSON.parse(e.postData.contents);
}

function cleanFields_(raw, allowed) {
  var out = {};
  allowed.forEach(function (k) {
    var v = raw[k] == null ? '' : String(raw[k]);
    var max = (k === 'message' || k === 'additionalInfo') ? 5000 : 200;
    v = v.replace(/\u0000/g, '').trim().slice(0, max);
    // Stop a spreadsheet from treating a value as a formula.
    if (/^[=+\-@]/.test(v)) v = "'" + v;
    out[k] = v;
  });
  return out;
}

function checkFiles_(list) {
  if (!Array.isArray(list)) return { error: 'bad_files' };
  if (list.length > CONFIG.MAX_FILES) return { error: 'too_many_files' };
  var total = 0;
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var f = list[i] || {};
    var name = safeName_(f.name || ('file-' + (i + 1)));
    var ext = (name.split('.').pop() || '').toLowerCase();
    if (CONFIG.ALLOWED_EXTENSIONS.indexOf(ext) < 0) return { error: 'file_type' };
    var bytes = Utilities.base64Decode(String(f.data || ''));
    total += bytes.length;
    if (total > CONFIG.MAX_TOTAL_MB * 1024 * 1024) return { error: 'files_too_large' };
    out.push({ blob: Utilities.newBlob(bytes, f.type || 'application/octet-stream', name) });
  }
  return { list: out };
}

function underRateLimit_(email) {
  var cache = CacheService.getScriptCache();
  var key = 'rl_' + Utilities.base64EncodeWebSafe(email.toLowerCase()).slice(0, 200);
  var n = Number(cache.get(key) || 0);
  if (n >= CONFIG.MAX_PER_EMAIL_PER_HOUR) return false;
  cache.put(key, String(n + 1), 3600);
  return true;
}

function emailHtml_(form, fields, saved, folderUrl) {
  var rows = form.fields
    .filter(function (k) { return fields[k]; })
    .map(function (k) {
      return '<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top;white-space:nowrap">' +
        esc_(FIELD_LABELS[k]) + '</td><td style="padding:4px 0;white-space:pre-wrap">' +
        esc_(fields[k].replace(/^'/, '')) + '</td></tr>';
    }).join('');
  var filesHtml = saved.length
    ? '<p><b>Files</b> (attached, and saved in <a href="' + folderUrl + '">this Drive folder</a>):</p><ul>' +
      saved.map(function (s) { return '<li><a href="' + s.url + '">' + esc_(s.name) + '</a></li>'; }).join('') + '</ul>'
    : '';
  return '<div style="font-family:Arial,sans-serif;font-size:14px">' +
    '<p>New ' + esc_(form.label.toLowerCase()) + ' from the website. Reply to this email to answer the sender.</p>' +
    '<table>' + rows + '</table>' + filesHtml + '</div>';
}

function isEmail_(s) {
  return /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(s || '');
}

function safeName_(s) {
  return String(s).replace(/[\\\/:*?"<>|\u0000-\u001f]/g, '_').slice(0, 120) || 'unnamed';
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function prop_(k) {
  var v = PropertiesService.getScriptProperties().getProperty(k);
  if (!v) throw new Error('Run setup() first: missing ' + k);
  return v;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
