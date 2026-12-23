'use strict';
const $ = id => document.getElementById(id);
const pages = ['index', 'customers', 'installations', 'energy-records'];
const titles = ['Dashboard', 'Customer management', 'Installation management', 'Energy records'];
const page = pages.indexOf(location.pathname.split('/').pop().replace('.html', '') || 'index');
const stages = ['Scheduled', 'In Progress', 'Completed'];
const key = 'rhsnova-demo-v1';
const db = JSON.parse(localStorage.getItem(key)) || {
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
document.body.innerHTML = '<aside><strong><b>☀</b> RHSNOVA</strong><small>OPERATIONS</small>' + pages.map((p, i) => '<a class="' + (page === i ? 'active' : '') + '" href="' + p + '.html"><span>' + ['▦', '◎', '◇', 'ϟ'][i] + '</span>' + ['Dashboard', 'Customers', 'Installations', 'Energy records'][i] + '</a>').join('') + '<footer>SEMS &nbsp; / &nbsp; Demo<br>Fictional data only</footer></aside><main><header>Solar Energy Management System <em>● &nbsp; Local workspace</em></header><h1>' + titles[page] + '</h1><div id="metrics"></div>' +
  (page ? '<section><h2 id="title"></h2><form aria-describedby="guidance">' + forms[page] + '<button id="save">' + buttons[page] + '</button></form><div id="guidance">' + guidance[page] + '</div><div role="status" id="note"></div></section>' : '') +
  '<section><div class="toolbar"><h2>' + ['Installation overview', 'Customer directory', 'Installation projects', 'Generation history'][page] + '</h2>' +
  (page === 1 ? '<input type="search" id="query" aria-label="Search customers" placeholder="Search by customer name or ID">' : page === 3 ? '<label>Installation<select id="filter"><option value="">All installations</option>' + completed() + '</select></label><label>From<input id="from" type="date"></label><label>Through<input id="to" type="date"></label><button class="light" id="reset">Clear</button>' : '') + '</div><div id="summary"></div><table></table></section></main>';
const total = rows => (rows.reduce((a, r) => a + r[2], 0) / 100).toFixed(2);

function render() {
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
    ], stages.map((s, i) => [s, count(i)]), [
      ['Recorded energy', total(energy) + ' kWh'],
      ['Daily records', energy.length],
      ['Completed sites', count(2)]
    ]
  ][page];
  $('metrics').innerHTML = metrics.map(([k, v]) => '<article>' + k + '<strong>' + v + '</strong></article>').join('');
  if (page) $('title').textContent = editing >= 0 ? 'Edit ' + customers[editing][0] : ['', 'Register New Customer', 'Register New Installation Project', 'Record Daily Energy Generation'][page];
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
    rows = sites.map(([p, c, s, k, d, n], i) => [p, safe(customers.find(r => r[0] === c)[1]), safe(s), k, d, '<mark class="s' + n + '">' + stages[n] + '</mark>', page === 0 ? '<a href="installations.html">View</a>' : n === 2 ? 'Closed' : '<button class="light" data-next="' + i + '">' + (n ? 'Complete' : 'Start') + '</button>']);
  }
  document.querySelector('table').innerHTML = '<thead><tr>' + heads.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</tbody>';
  if (!rows.length) document.querySelector('tbody').innerHTML = '<tr><td colspan="5">No matching records</td></tr>';
}

function notice(msg, error = false) {
  $('note').textContent = msg;
  $('note').className = error ? 'error' : ''
}

function persist(msg) {
  localStorage.setItem(key, JSON.stringify(db));
  render();
  notice(msg)
}
document.addEventListener('click', e => {
  const {
    edit,
    next
  } = e.target.dataset;
  if (edit !== undefined) {
    editing = Number(edit);
    ['full', 'phone', 'email'].forEach((id, i) => $(id).value = customers[editing][i + 1]);
    $('save').textContent = 'Save changes';
    render();
    $('full').focus();
    notice('Editing ' + customers[editing][0]);
  }
  if (next !== undefined && sites[next][5] < 2) {
    sites[next][5]++;
    persist('Updated ' + sites[next][0] + ' to ' + stages[sites[next][5]])
  }
  if (e.target.id === 'reset') {
    ['filter', 'from', 'to'].forEach(id => $(id).value = '');
    render()
  }
});
document.querySelector('.toolbar').oninput = render;
if (page) document.querySelector('form').onsubmit = e => {
  e.preventDefault();
  const val = id => $(id).value.trim();
  let msg;
  if (page === 1) {
    if (!val('full') || !/^\+?[\d ()-]+$/.test(val('phone')) || val('phone').replace(/\D/g, '').length < 7) return notice('Enter a name and at least seven phone digits.', true);
    const id = editing < 0 ? 'C' + (1001 + customers.length) : customers[editing][0];
    customers[editing < 0 ? customers.length : editing] = [id, val('full'), val('phone'), val('email')];
    editing = -1;
    $('save').textContent = buttons[1];
    $('query').value = '';
    msg = 'Customer ' + id + ' saved.';
  } else if (page === 2) {
    if (!val('site') || !customers.some(c => c[0] === val('customer'))) return notice('Choose a customer and enter a site.', true);
    sites.push(['P' + (101 + sites.length), val('customer'), val('site'), val('amount'), val('day'), 0]);
    msg = 'Project scheduled.';
  } else {
    const p = val('project'),
      d = val('day'),
      v = Number(val('amount'));
    if (!sites.some(s => s[0] === p && s[5] === 2) || v < 0) return notice('Select a completed project and enter non-negative energy.', true);
    if (energy.some(r => r[0] === p && r[1] === d)) return notice('A record already exists for this installation and date.', true);
    energy.push([p, d, Math.round(v * 100)]);
    msg = 'Energy record added.';
  }
  e.target.reset();
  persist(msg);
};
render();
