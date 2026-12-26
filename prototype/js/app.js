'use strict';
const $ = id => document.getElementById(id);
const pages = ['index', 'customers', 'installations', 'energy-records'];
const titles = ['Dashboard', 'Customer management', 'Installation management', 'Energy records'];
const page = pages.indexOf(location.pathname.split('/').pop().replace('.html', '') || 'index');
const stages = ['Scheduled', 'In Progress', 'Completed'];
const key = 'rhsnova-demo-v1';
// Saved data is used only when every record has the expected shape and its links exist.
const valid = d => d && [d.customers, d.sites, d.energy].every(Array.isArray) &&
  d.customers.every(c => Array.isArray(c) && c.length === 4) &&
  d.sites.every(s => Array.isArray(s) && s.length === 6 && stages[s[5]] && d.customers.some(c => c[0] === s[1])) &&
  d.energy.every(e => Array.isArray(e) && e.length === 3 && d.sites.some(s => s[0] === e[0]));

function saved() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return valid(data) ? data : null;
  } catch {
    return null;
  }
}
const damaged = localStorage.getItem(key) !== null && !saved();
if (damaged) {
  localStorage.setItem(key + '-damaged', localStorage.getItem(key));
  localStorage.removeItem(key);
}
const db = saved() || {
  customers: ['Lumen Studio', 'Bayu Works', 'Cedar House', 'Olive Market', 'Lakeview Labs'].map((name, i) => ['C' + (1001 + i), name, '000-000-000' + i, name.split(' ')[0].toLowerCase() + '@example.com']),
  sites: [
    ['P101', 'C1001', 'North roof', '12', '2026-10-01', 2],
    ['P102', 'C1002', 'East depot', '18', '2026-10-09', 2],
    ['P103', 'C1003', 'Block B', '8', '2026-11-08', 1],
    ['P104', 'C1004', 'Market hall', '24', '2026-11-25', 0],
    ['P105', 'C1005', 'West lab', '10', '2026-11-28', 0]
  ],
  energy: [32, 47, 28, 51, 39, 55, 42, 60].map((v, i) => [i % 2 ? 'P102' : 'P101', '2026-11-0' + (1 + Math.floor(i / 2)), v * 100])
};
const {
  customers,
  sites,
  energy
} = db;
const safe = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const option = rows => rows.map(r => '<option value="' + r[0] + '">' + r[0] + ' · ' + safe(r[1]) + '</option>').join('');
const completed = () => option(sites.filter(s => s[5] === 2).map(s => [s[0], s[2]]));
const field = (label, id, type = 'text', extra = '') => '<label><span>' + label + '<span aria-hidden="true">*</span></span>' + (type === 'select' ? '<select id="' + id + '" required>' + extra + '</select>' : '<input required id="' + id + '" type="' + type + '" ' + extra + '>') + '</label>';
const dateField = () => field(page === 2 ? 'Scheduled date' : 'Generation date', 'day', 'date');
const amount = (label, min) => field(label, 'amount', 'number', 'step="0.01" min="' + min + '" max="99999999.99" placeholder="0.00"');
let editing = -1;
const forms = ['',
  field('Full name', 'full', 'text', 'maxlength="100" placeholder="Customer name"') + field('Phone number', 'phone', 'tel', 'maxlength="24" placeholder="Contact number"') + field('Email address', 'email', 'email', 'maxlength="254" placeholder="name@example.com"'),
  field('Existing customer', 'customer', 'select', option(customers)) + field('Installation site', 'site', 'text', 'maxlength="160" placeholder="Site name"') + amount('Capacity (kWp)', 0.01) + dateField(),
  field('Completed installation', 'project', 'select', completed()) + dateField() + amount('Energy generated (kWh)', 0)
];
const guidance = [
  '',
  '* Required fields. Customer ID is automatically generated.',
  'Project status flow: Scheduled → In Progress → Completed.',
  'Only non-negative energy values are accepted. Duplicate records are not allowed.'
];
const buttons = ['', 'Add Customer', 'Create Project', 'Add Energy Record'];
const svg = (path, size = 19) => '<svg viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true"><path d="' + path + '"/></svg>';
const navIcons = ['M2 2H8V8H2Z M11 2H17V8H11Z M2 11H8V17H2Z M11 11H17V17H11Z', 'M9.5 2A3.5 3.5 0 1 1 9.49 2Z M2.5 17C3 12.5 6 11 9.5 11S16 12.5 16.5 17', 'M9.5 1.5L17.5 9.5L9.5 17.5L1.5 9.5Z', 'M11 1.5L4 11H9L8 17.5L15 8H10Z'];
const ring = 'M7 1.5A5.5 5.5 0 1 1 6.99 1.5Z';
const stageIcons = [ring, ring + ' M7 4V7L9.2 8.6', ring + ' M4.5 7.2L6.3 9L9.6 5.4'];
const status = n => '<span class="status s' + n + '">' + svg(stageIcons[n], 14) + stages[n] + '</span>';
const nextButton = i => '<button data-next="' + i + '">' + (sites[i][5] ? 'Complete ' : 'Start ') + sites[i][0] + '</button>';
const sidebar = '<aside><strong><b>☀</b> RHSNOVA</strong><small>OPERATIONS</small><nav aria-label="Main">' + pages.map((p, i) => '<a ' + (i === page ? 'class="active" aria-current="page" ' : '') + 'href="' + p + '.html">' + svg(navIcons[i]) + ['Dashboard', 'Customers', 'Installations', 'Energy records'][i] + '</a>').join('') + '</nav><footer>SEMS &nbsp; / &nbsp; Demo<br>Fictional data only</footer></aside>';
// Installations has its own layout: a project list beside a panel for the form or one project.
const installationsShell = () => '<main><div class="list"><div class="heading"><h1>' + titles[2] + '</h1><a class="new" href="#new">New project</a></div>' +
  '<div class="toolbar"><div class="filters" role="group" aria-label="Filter by status"></div><input type="search" id="query" aria-label="Search projects" placeholder="Search project, customer or site"></div>' +
  '<table role="table" aria-label="Installation projects"></table><div id="empty"></div><section class="capacity"><h2>Capacity by status</h2><p id="capacity-total"></p><div class="bar" aria-hidden="true"></div><dl id="capacity"></dl></section></div>' +
  '<div class="side"><div class="panel"><a class="back" href="#">' + svg('M9 2L3 8L9 14', 16) + 'Installations</a><div id="details"></div>' +
  '<div id="create"><h2 id="title">Register New Installation Project</h2><div id="guidance">' + guidance[2] + '</div><form aria-describedby="guidance">' + forms[2] + '<button id="save">' + buttons[2] + '</button><a class="cancel" id="cancel" href="#">Cancel</a></form></div></div><div role="status" id="note"></div></div></main>';
document.body.className = pages[page];
document.body.innerHTML = sidebar + (page === 2 ? installationsShell() : '<main><header>Solar Energy Management System <em>● &nbsp; Local workspace</em></header><h1>' + titles[page] + '</h1><div id="metrics"></div>' +
  (page ? '<section><h2 id="title"></h2><form aria-describedby="guidance">' + forms[page] + '<button id="save">' + buttons[page] + '</button>' + (page === 1 ? '<button type="button" class="light" id="cancel" hidden>Cancel</button>' : '') + '</form><div id="guidance">' + guidance[page] + '</div><div role="status" id="note"></div></section>' : '<div role="status" id="note"></div>') +
  '<section><div class="toolbar"><h2>' + ['Installation overview', 'Customer directory', '', 'Generation history'][page] + '</h2>' +
  (page === 1 ? '<input type="search" id="query" aria-label="Search customers" placeholder="Search by customer name or ID">' : page === 3 ? '<label>Installation<select id="filter"><option value="">All installations</option>' + completed() + '</select></label><label>From<input id="from" type="date"></label><label>Through<input id="to" type="date"></label><button class="light" id="reset">Clear</button>' : '') + '</div><div id="summary"></div><table></table></section></main>');
const total = rows => (rows.reduce((a, r) => a + r[2], 0) / 100).toFixed(2);

let shown = '';

function renderInstallations() {
  const q = $('query').value.toLowerCase().trim();
  const name = s => customers.find(c => c[0] === s[1])[1];
  const selected = sites.findIndex(s => '#' + s[0] === location.hash);
  const rows = sites.flatMap((s, i) => (shown === '' || s[5] === shown) && [s[0], name(s), s[2]].some(x => x.toLowerCase().includes(q)) ? [i] : []);
  document.querySelector('.filters').innerHTML = [['All', '', sites.length], ...stages.map((s, i) => [s, i, sites.filter(x => x[5] === i).length])]
    .map(([label, value, n]) => '<button data-status="' + value + '" aria-pressed="' + (shown === value) + '">' + label + ' <span>' + n + '</span></button>').join('');
  document.querySelector('table').hidden = !rows.length;
  document.querySelector('table').innerHTML = '<thead role="rowgroup"><tr role="row">' + ['Project', 'Customer', 'Site', 'kWp', 'Scheduled', 'Status', 'Next step'].map(h => '<th role="columnheader">' + h + '</th>').join('') + '</tr></thead><tbody role="rowgroup">' + rows.map(i => {
    const [p, , site, k, d, n] = sites[i];
    return '<tr role="row" data-row="' + i + '" tabindex="-1"' + (i === selected ? ' class="selected"' : '') + '>' + ['<a href="#' + p + '">' + p + '</a>', safe(name(sites[i])), safe(site), k, d, status(n), n === 2 ? 'Closed' : nextButton(i)].map(v => '<td role="cell">' + v + '</td>').join('') + '</tr>';
  }).join('') + '</tbody>';
  $('empty').innerHTML = rows.length ? '' : '<h2>' + (q ? 'No projects match “' + safe($('query').value.trim()) + '”' : 'No ' + stages[shown] + ' projects') + '</h2><p>' + (q ? 'Check the spelling, or search by project ID, customer or site.' : 'Projects appear here when they reach this status.') + '</p><button id="clear">Show all projects</button>';
  const kwp = stages.map((_, i) => sites.reduce((sum, x) => x[5] === i ? sum + Math.round(x[3] * 100) : sum, 0) / 100);
  const share = i => stages[i] + ': ' + kwp[i] + ' kWp';
  $('capacity-total').textContent = Math.round(kwp.reduce((a, b) => a + b, 0) * 100) / 100 + ' kWp across all ' + sites.length + ' projects';
  document.querySelector('.bar').innerHTML = kwp.map((v, i) => v ? '<span class="c' + i + '" style="flex-grow:' + v + '" title="' + share(i) + '"></span>' : '').join('');
  $('capacity').innerHTML = stages.map((stage, i) => '<div><dt><span class="c' + i + '"></span>' + stage + '</dt><dd>' + kwp[i] + ' kWp</dd></div>').join('');
  $('create').hidden = selected >= 0;
  $('details').hidden = selected < 0;
  // Narrow screens show the list or the panel, not both.
  document.body.classList.toggle('open', selected >= 0 || location.hash === '#new');
  if (selected < 0) return;
  const [p, c, site, k, d, n] = sites[selected];
  const notes = ['Planned for ' + d, n === 1 ? 'Current step' : n ? 'Finished' : 'Next step', n === 2 ? 'Energy records are open for this site' : 'Opens this site for energy records'];
  $('details').innerHTML = '<a class="close" href="#" aria-label="Close ' + p + ' details">' + svg('M3 3L13 13 M13 3L3 13', 16) + '</a><h2 tabindex="-1">' + p + '</h2><p>' + safe(name(sites[selected])) + ', ' + safe(site) + '</p>' +
    '<dl>' + [['Customer ID', c], ['Capacity', k + ' kWp'], ['Scheduled date', d]].map(([a, b]) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>').join('') + '</dl>' +
    '<h3>Progress</h3><ol>' + stages.map((s, i) => '<li' + (i === n ? ' aria-current="step"' : '') + '>' + '<span class="s' + (i < n || n === 2 ? 2 : i === n ? 1 : 0) + '">' + svg(stageIcons[i < n || n === 2 ? 2 : i === n ? 1 : 0], 14) + '</span><div>' + s + '<p>' + notes[i] + '</p></div></li>').join('') + '</ol>' + (n < 2 ? nextButton(selected) : '');
}

function render() {
  if (page === 2) return renderInstallations();
  const count = n => sites.filter(s => s[5] === n).length;
  const metrics = [
    [
      ['Customers', customers.length],
      ['Completed projects', count(2)],
      ['Recorded energy', total(energy) + ' kWh']
    ],
    [
      ['Customers', customers.length],
      ['Linked customers', new Set(sites.map(s => s[1])).size],
      ['Next Customer ID (Auto-generated)', 'C' + (1001 + customers.length)]
    ], [], [
      ['Recorded energy', total(energy) + ' kWh'],
      ['Daily records', energy.length],
      ['Completed sites', count(2)]
    ]
  ][page];
  $('metrics').innerHTML = metrics.map(([k, v]) => '<article>' + k + '<strong>' + v + '</strong></article>').join('');
  if (page) $('title').textContent = editing >= 0 ? 'Edit ' + customers[editing][0] : ['', 'Register New Customer', '', 'Record Daily Energy Generation'][page];
  let heads, rows;
  if (page === 1) {
    heads = ['Customer ID', 'Name', 'Phone', 'Email', 'Action'];
    const q = $('query').value.toLowerCase().trim();
    rows = customers.flatMap((r, i) => r.slice(0, 2).some(x => x.toLowerCase().includes(q)) ? [
      [...r.map(safe), '<button class="light" data-edit="' + i + '">Edit</button>']
    ] : []);
  } else if (page === 3) {
    const f = $('filter').value,
      a = $('from').value,
      b = $('to').value;
    const selection = energy.filter(([p, d]) => (!f || p === f) && (!a || d >= a) && (!b || d <= b)).sort((a, b) => b[1].localeCompare(a[1]));
    $('summary').textContent = a && b && a > b ? 'Start date must precede or equal the end date.' : 'Filtered total   ·   ' + total(selection) + ' kWh';
    heads = ['Installation', 'Site', 'Generation date', 'Energy (kWh)'];
    rows = selection.map(([p, d, v]) => [p, safe(sites.find(s => s[0] === p)[2]), d, (v / 100).toFixed(2)]);
  } else {
    heads = ['Project', 'Customer', 'Site', 'kWp', 'Scheduled', 'Status', 'Next step'];
    rows = sites.map(([p, c, s, k, d, n]) => [p, safe(customers.find(r => r[0] === c)[1]), safe(s), k, d, '<mark class="s' + n + '">' + stages[n] + '</mark>', '<a href="installations.html#' + p + '" aria-label="View ' + p + '">View</a>']);
  }
  document.querySelector('table').innerHTML = '<thead><tr>' + heads.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</tbody>';
  if (!rows.length) document.querySelector('tbody').innerHTML = '<tr><td colspan="5">No matching records</td></tr>';
}

function notice(msg, error = false) {
  $('note').textContent = msg;
  $('note').className = error ? 'error' : ''
}

// Another tab may have saved since this page loaded, so take the latest records before each change.
function sync() {
  const latest = saved();
  if (latest) Object.keys(db).forEach(k => db[k].splice(0, db[k].length, ...latest[k]));
}

function refresh() {
  [
    ['customer', () => option(customers)],
    ['project', completed],
    ['filter', () => '<option value="">All installations</option>' + completed()]
  ].forEach(([id, options]) => {
    if (!$(id)) return;
    const value = $(id).value;
    $(id).innerHTML = options();
    $(id).value = value;
  });
  render();
}

function stopEditing() {
  editing = -1;
  $('save').textContent = buttons[1];
  $('cancel').hidden = true;
}
window.addEventListener('storage', e => {
  if (e.key === key) {
    sync();
    refresh();
  }
});
// The Back button can show a page kept in memory with old records.
window.addEventListener('pageshow', e => {
  if (e.persisted) {
    sync();
    refresh();
  }
});

function persist(msg) {
  localStorage.setItem(key, JSON.stringify(db));
  refresh();
  notice(msg)
}
document.addEventListener('click', e => {
  const {
    edit,
    next,
    status: filter
  } = e.target.dataset;
  if (edit !== undefined) {
    editing = Number(edit);
    ['full', 'phone', 'email'].forEach((id, i) => $(id).value = customers[editing][i + 1]);
    $('save').textContent = 'Save changes';
    $('cancel').hidden = false;
    render();
    $('full').focus();
    notice('Editing ' + customers[editing][0]);
  }
  // detail > 1 is the second click of a double-click, which could land on the next step's button.
  if (next !== undefined && e.detail < 2 && sites[next][5] < 2) {
    const inPanel = e.target.closest('#details');
    sync();
    if (sites[next][5] === 2) return refresh();
    sites[next][5]++;
    persist('Updated ' + sites[next][0] + ' to ' + stages[sites[next][5]]);
    // render() replaced the button, so return focus to the next one, or to the project when it is closed.
    const place = inPanel ? '#details' : '[data-row="' + next + '"]';
    (document.querySelector(place + ' [data-next]') || document.querySelector(inPanel ? '#details h2' : place) || document.querySelector('[aria-pressed=true]')).focus();
  }
  if (filter !== undefined || e.target.id === 'clear') {
    shown = filter ? Number(filter) : '';
    if (e.target.id === 'clear') $('query').value = '';
    render();
    document.querySelector('[aria-pressed=true]').focus();
  }
  if (e.target.id === 'cancel') {
    document.querySelector('form').reset();
    if (page === 1) {
      const row = editing;
      stopEditing();
      render();
      notice('Edit cancelled.');
      (document.querySelector('[data-edit="' + row + '"]') || $('query')).focus();
    }
  }
  if (e.target.hash === '#new') $('customer').focus();
  if (e.target.id === 'reset') {
    ['filter', 'from', 'to'].forEach(id => $(id).value = '');
    render()
  }
});
// Holding Enter must not run through several status steps.
document.addEventListener('keydown', e => {
  if (e.repeat && e.target.dataset.next !== undefined) e.preventDefault();
});
document.querySelector('.toolbar').oninput = render;
if (page === 2) window.addEventListener('hashchange', e => {
  notice('');
  render();
  const from = document.querySelector('td a[href="' + new URL(e.oldURL).hash + '"]');
  if (location.hash === '#new') $('customer').focus();
  else if (!$('details').hidden) document.querySelector('#details h2').focus();
  else if (from) from.focus();
});
if (page) document.querySelector('form').onsubmit = e => {
  e.preventDefault();
  const val = id => $(id).value.trim();
  let msg;
  sync();
  if (page === 1) {
    if (!val('full') || !/^\+?[\d ()-]+$/.test(val('phone')) || val('phone').replace(/\D/g, '').length < 7) return notice('Enter a name and at least seven phone digits.', true);
    const id = editing < 0 ? 'C' + (1001 + customers.length) : customers[editing][0];
    customers[editing < 0 ? customers.length : editing] = [id, val('full'), val('phone'), val('email')];
    stopEditing();
    $('query').value = '';
    msg = 'Customer ' + id + ' saved.';
  } else if (page === 2) {
    if (!val('site') || !customers.some(c => c[0] === val('customer'))) return notice('Choose a customer and enter a site.', true);
    sites.push(['P' + (101 + sites.length), val('customer'), val('site'), val('amount'), val('day'), 0]);
    msg = 'Project ' + sites.at(-1)[0] + ' scheduled.';
    // A filter or search could hide the new project.
    shown = '';
    $('query').value = '';
    // Show the new project; pushState keeps the message that a hash change would clear.
    history.pushState(null, '', '#' + sites.at(-1)[0]);
  } else {
    const p = val('project'),
      d = val('day'),
      v = Number(val('amount'));
    if (!sites.some(s => s[0] === p && s[5] === 2) || v < 0) return notice('Select a completed project and enter non-negative energy.', true);
    const today = new Date().toLocaleDateString('en-CA');
    const planned = sites.find(s => s[0] === p)[4];
    // A project finished before its planned date can record energy from today.
    const first = planned < today ? planned : today;
    if (d < first || d > today) return notice('Choose a generation date from ' + first + ' to ' + today + '.', true);
    if (energy.some(r => r[0] === p && r[1] === d)) return notice('A record already exists for this installation and date.', true);
    energy.push([p, d, Math.round(v * 100)]);
    msg = 'Energy record added.';
  }
  e.target.reset();
  persist(msg);
  if (page === 2) document.querySelector('#details h2').focus();
};
render();
if (damaged) notice('Saved data could not be read, so the demo data was restored.', true);
