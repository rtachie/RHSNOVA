const assert = require('assert');
(async () => {
  const b = await require('playwright').chromium.launch({
      channel: 'chrome'
    }),
    p = await b.newPage({
      viewport: {
        width: 1440,
        height: 1024
      },
      deviceScaleFactor: 2
    });
  const base = process.env.SEMS_URL || 'http://127.0.0.1:8743/';
  const go = s => p.goto(new URL(s + '.html', base).href),
    fill = (id, v) => p.fill('#' + id, v),
    click = s => p.click(s),
    has = async s => assert((await p.innerText('body')).includes(s), s);
  p.on('pageerror', e => {
    throw e
  });
  const forms = {
    customers: ['Register New Customer', 3, '* Required fields. Customer ID is automatically generated.'],
    installations: ['Register New Installation Project', 4, 'Project status flow: Scheduled → In Progress → Completed.'],
    'energy-records': ['Record Daily Energy Generation', 3, 'Only non-negative energy values are accepted. Duplicate records are not allowed.']
  };
  for (let s of ['index', 'customers', 'installations', 'energy-records']) {
    await go(s);
    if (forms[s]) {
      const [heading, count, help] = forms[s];
      assert.strictEqual(await p.innerText('#title'), heading);
      assert.strictEqual(await p.innerText('#guidance'), help);
      assert.strictEqual(await p.locator('form :required').count(), count);
      assert(await p.locator('form :required').evaluateAll(fields =>
        fields.every(field => field.labels[0].innerText.includes('*'))));
    }
    for (let w of [1024, 1280, 1440]) {
      await p.setViewportSize({
        width: w,
        height: 1024
      });
      assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth))
    }
  }
  await go('customers');
  await has('Next Customer ID (Auto-generated)');
  assert.strictEqual(await p.getAttribute('#query', 'placeholder'), 'Search by customer name or ID');
  await fill('full', 'Demo Test');
  await fill('phone', '000000000');
  await fill('email', 'demo@example.com');
  await click('#save');
  await has('C1006 saved');
  assert(await p.locator('tbody tr').count() === 6);
  console.log('01');
  await fill('query', 'demo test');
  await click('[data-edit="5"]');
  await fill('phone', '000000001');
  await click('#save');
  await fill('query', 'C1006');
  await has('000000001');
  assert(await p.locator('tbody tr').count() === 1);
  console.log('02');
  await go('installations');
  await p.selectOption('#customer', 'C1006');
  await fill('site', 'Lab A');
  await fill('day', '2026-11-12');
  await fill('amount', '9');
  await click('#save');
  await has('P106');
  assert((await p.locator('tbody tr').last().innerText()).includes('Scheduled'));
  await has('Demo Test');
  console.log('05');
  await click('[data-next="5"]');
  await has('P106 to In Progress');
  await click('[data-next="5"]');
  await has('P106 to Completed');
  assert(await p.locator('[data-next="5"]').count() === 0);
  console.log('06');
  await go('energy-records');
  assert.deepStrictEqual(await p.locator('#project option').evaluateAll(rows => rows.map(r => r.value)), ['P101', 'P102', 'P106']);
  async function record(v) {
    await p.selectOption('#project', 'P106');
    await fill('day', '2026-11-13');
    await fill('amount', v);
    await click('#save')
  }
  await record('-1');
  assert(await p.$eval('#amount', e => e.validity.rangeUnderflow));
  await record('12.50');
  await has('Energy record added');
  await record('4');
  await has('already exists');
  assert.strictEqual(await p.innerText('#guidance'), forms['energy-records'][2]);
  console.log('03');
  await p.reload();
  await p.selectOption('#filter', 'P106');
  for (let f of ['from', 'to']) await fill(f, '2026-11-13');
  await has('12.50 kWh');
  assert(await p.locator('tbody tr').count() === 1);
  await click('#reset');
  await has('366.50 kWh');
  console.log('04');
  await b.close()
})().catch(e => {
  console.error(e);
  process.exit(1)
})
