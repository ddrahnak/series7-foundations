// Checks for Series 7 Foundations. No dependencies. Run with: npm test
// 1. The numbers each lesson shows are right (math functions against known values).
// 2. Every lesson has the required parts and is wired into the page and the offline cache.
import { readFile, readdir } from 'node:fs/promises';

const root = new URL('..', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');
let failures = 0, checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { failures++; console.log('FAIL  ' + msg); } };
const near = (a, b, tol = 0.005) => Math.abs(a - b) <= tol;

const html = await read('index.html');
const sw = await read('sw.js');
const css = html.slice(html.indexOf('<style>'), html.indexOf('</style>'));

/* ---------- The shell: shared helpers, the course map and the copied result line ---------- */
const coreSrc = (html.match(/<script id="core">([\s\S]*?)<\/script>/) || [])[1];
ok(!!coreSrc, 'index.html has a <script id="core"> block');
const Core = new Function(coreSrc + ';return Core;')();
ok(Core.LESSONS.length === 9 && Core.LESSONS.every((l, i) => l.n === i + 1 && l.title && l.blurb), 'course map lists nine lessons in order');
ok(!/<article/.test(html), 'index.html holds no lesson: every lesson is a module in lessons/');
ok(Core.usd(1234.4) === '$1,234' && Core.usd(-300) === '−$300' && Core.usd(0) === '$0', 'usd() rounds to whole dollars and marks losses with a minus sign');
ok(Core.pct(0.12) === '+12.0%' && Core.pct(-0.04) === '−4.0%' && Core.pct(0) === '0.0%', 'pct() shows one decimal and a sign');

{
  const qs = [
    { topic: 'current yield', q: 'First question here?', a: 0 }, { topic: 'premium bonds', q: 'Second?', a: 1 },
    { topic: 'rates and prices', q: 'Third?', a: 2 }, { q: 'A client pays $1,100 for a bond, and then what?', a: 3 },
    { topic: 'yield order', q: 'Fifth?', a: 0 }, { topic: 'maturity', q: 'Sixth?', a: 1 }
  ];
  const line = picks => Core.resultLine(3, 'Interest rates and bond prices', qs, picks);
  ok(line([0, 1, 2, 3, 0, 1]) === 'Lesson 3, Interest rates and bond prices: 6 of 6. No misses.', 'result line: a perfect score');
  ok(line([0, 1, 0, 3, 1, 1]) === 'Lesson 3, Interest rates and bond prices: 4 of 6. Missed: Q3 rates and prices, Q5 yield order.', 'result line: four of six, misses named by topic');
  ok(line([1, 1, 2, 0, 0, 1]) === 'Lesson 3, Interest rates and bond prices: 4 of 6. Missed: Q1 current yield, Q4 A client pays $1,100 for.', 'result line: a question with no topic is named by its first words');
  ok(line([0]) === 'Lesson 3, Interest rates and bond prices: 1 of 1 answered so far, out of 6 questions. No misses.', 'result line: one answer so far');
  const some = []; some[1] = 0; some[4] = 0;
  ok(line(some) === 'Lesson 3, Interest rates and bond prices: 1 of 2 answered so far, out of 6 questions. Missed: Q2 premium bonds.', 'result line: answers given out of order');
  ok(line([]) === 'Lesson 3, Interest rates and bond prices: 0 of 0 answered so far, out of 6 questions.', 'result line: nothing answered yet');
  ok(!/[\r\n\t]/.test(line([0, 1, 0, 3, 1, 1])), 'result line: one line of plain text');
}
ok(/navigator\.clipboard\.writeText/.test(html) && !/localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon/.test(html), 'the copy button uses the clipboard only: nothing is stored or sent');

/* ---------- Math checks for lesson modules ----------
   Every lesson that has a math object needs an entry here. Add known values worked out by hand or in a spreadsheet. */
const mathChecks = {
  'lesson-1': m => {
    for (let p = -40000; p <= 200000; p += 4000) {
      const y = m.year(p);
      ok(y.left === p - 24000, `L1 year(${p}): owners get profit minus interest`);
      ok(near(y.lenderReturn, 0.06, 1e-12), `L1 year(${p}): lender return is always 6%`);
      ok(near(y.ownerReturn, (p - 24000) / 600000, 1e-12), `L1 year(${p}): owner return`);
    }
    ok(m.year(96000).left === 72000 && Core.pct(m.year(96000).ownerReturn) === '+12.0%', 'L1 good year: owners keep $72,000, a 12.0% return');
    ok(m.year(24000).left === 0, 'L1 thin year: owners get nothing');
    for (let cash = 0; cash <= 1300000; cash += 25000) {
      const rows = m.liquidate(cash);
      ok(rows.reduce((a, t) => a + t.paid, 0) === cash, `L1 liquidate(${cash}): every dollar is handed out once`);
      rows.forEach((t, i) => {
        if (t.claim !== null) ok(t.paid >= 0 && t.paid <= t.claim, `L1 liquidate(${cash}): ${t.name} is not overpaid`);
        if (i > 0 && t.paid > 0) ok(rows[i - 1].claim === null || rows[i - 1].paid === rows[i - 1].claim, `L1 liquidate(${cash}): ${rows[i - 1].name} is paid in full before ${t.name}`);
      });
    }
    ok(JSON.stringify(m.liquidate(500000).map(t => t.paid)) === '[200000,25000,25000,200000,50000,0,0]', 'L1 liquidate(500000) matches the worked example');
    ok(m.TIERS.map(t => t.name).join('|') === 'Secured bondholders|Employees owed wages|Tax authorities|Debenture holders and general creditors|Subordinated debenture holders|Preferred stockholders|Common stockholders', 'L1 liquidation order');
  },
  'lesson-2': m => {
    ok(near(m.swing(1), 33.54), 'L2 swing(1) is about 33.54');
    ok(near(m.swing(30), 15.97), 'L2 swing(30) is about 15.97');
    ok(m.swing(1000) > m.MARKET && m.swing(1000) < m.MARKET + 0.5, 'L2 swing never drops below market risk');
    for (let n = 2; n <= 30; n++) ok(m.swing(n) < m.swing(n - 1), `L2 swing falls from ${n - 1} to ${n} stocks`);
    ok(near(m.buyingPower(50, 3, 20), 27.68), 'L2 $50 after 20 years of 3% inflation buys about $27.68');
    ok(m.buyingPower(50, 0, 30) === 50, 'L2 no inflation, no loss of buying power');
  },
  'lesson-3': m => {
    const p = m.price;
    ok(near(p(5, 5, 20), 1000) && near(p(5, 5, 2), 1000), 'L3 coupon equals market rate: both bonds at par');
    ok(near(p(5, 7, 20), 786.45), 'L3 20-year 5% bond at 7% is $786.45');
    ok(near(p(5, 7, 2), 963.27), 'L3 2-year 5% bond at 7% is $963.27');
    ok(near(p(5, 3, 20), 1299.16), 'L3 20-year 5% bond at 3% is $1,299.16');
    ok(near(p(5, 9, 20), 631.97), 'L3 20-year 5% bond at 9% is $631.97');
    ok(near(m.currentYield(5, 900), 5.5556, 0.0001), 'L3 current yield of a 5% bond at $900 is 5.56%');
    for (let r = 1; r <= 9; r += 0.25) {
      const p20 = p(5, r, 20), p2 = p(5, r, 2), cy = m.currentYield(5, p20);
      ok(p20 >= 600 && p20 <= 1800, `L3 at ${r}% the 20-year price stays on the price line`);
      ok(Math.abs(p20 - 1000) >= Math.abs(p2 - 1000) - 1e-9, `L3 at ${r}% the long bond moves at least as far as the short bond`);
      if (r > 5) ok(5 < cy && cy < r, `L3 at ${r}% discount order: nominal < current < to maturity`);
      if (r < 5) ok(5 > cy && cy > r, `L3 at ${r}% premium order: nominal > current > to maturity`);
    }
  },
  'lesson-4': m => {
    ok(near(m.taxEquivalentYield(3.4, 32), 5, 1e-9), 'L4 a 3.4% muni at a 32% rate equals a 5.0% taxable yield');
    ok(near(m.taxEquivalentYield(3.5, 24), 4.6053, 0.0001), 'L4 a 3.5% muni at a 24% rate equals a 4.61% taxable yield');
    ok(m.taxEquivalentYield(3, 0) === 3, 'L4 with no tax, the tax-equivalent yield is the muni yield');
    ok(near(m.afterTaxYield(5, 32), 3.4, 1e-9), 'L4 a 5.0% taxable yield at a 32% rate leaves 3.4%');
    ok(near(m.afterTaxYield(4.5, 24), 3.42, 1e-9), 'L4 a 4.5% taxable yield at a 24% rate leaves 3.42%');
    ok(near(m.breakEvenBracket(3.5, 5), 30, 1e-9), 'L4 a 3.5% muni and a 5.0% taxable bond break even at a 30% rate');
    ok(near(m.keptPerYear(3.4, 10000), 340, 1e-9), 'L4 3.4% on $10,000 is $340 a year');
    ok(m.BRACKETS.join() === '10,12,22,24,32,35,37', 'L4 uses the seven federal marginal rates for 2026');
    ok(m.CORP === 5 && m.TSY === 4.5, 'L4 illustrative yields are 5.0% and 4.5%');
    for (const b of m.BRACKETS) {
      ok(m.afterTaxYield(m.TSY, b) < m.afterTaxYield(m.CORP, b), `L4 at ${b}% the corporate keeps more than the Treasury before state tax`);
      for (let y = 2; y <= 5.0001; y += 0.1) {
        const tey = m.taxEquivalentYield(y, b);
        ok(near(m.afterTaxYield(tey, b), y, 1e-9), `L4 at ${b}% a ${y.toFixed(1)}% muni: taxing the tax-equivalent yield gives the muni yield back`);
        ok(tey > y && y * 20 <= 100.001, `L4 at ${b}% a ${y.toFixed(1)}% muni: tax-equivalent yield is above the muni yield and the bar fits`);
        ok((y > m.afterTaxYield(m.CORP, b) + 1e-9) === (b > m.breakEvenBracket(y, m.CORP) + 1e-9), `L4 at ${b}% a ${y.toFixed(1)}% muni: the muni wins only above the break-even rate`);
      }
    }
  },
  'lesson-5': m => {
    const annual = m.annualPreferred(m.SHARES, m.PAR, m.RATE);
    ok(annual === 60000, 'L5 10,000 shares of 6% preferred with $100 par are owed $60,000 a year');
    ok(m.annualPreferred(1, 100, 6) === 6, 'L5 one share of 6% preferred with $100 par pays $6 a year');
    ok(m.preferredOwed(60000, 2, true) === 180000, 'L5 cumulative, 2 years skipped: owed $180,000');
    ok(m.preferredOwed(60000, 2, false) === 60000, 'L5 non-cumulative, 2 years skipped: owed $60,000');
    ok(m.preferredOwed(6, 2, true) === 18, 'L5 per share: $6 cumulative preferred with 2 years skipped is owed $18');
    ok(JSON.stringify(m.split(100000, 180000)) === '{"preferred":100000,"common":0,"short":80000}', 'L5 $100,000 against $180,000: all to preferred, $80,000 short');
    ok(JSON.stringify(m.split(250000, 180000)) === '{"preferred":180000,"common":70000,"short":0}', 'L5 $250,000 against $180,000: common gets $70,000');
    ok(m.conversionRatio(100, 25) === 4, 'L5 $100 par at a $25 conversion price converts to 4 shares');
    ok(m.cumulativeVotes(100, 3) === 300, 'L5 100 shares and 3 seats give 300 cumulative votes');
    for (const cumulative of [true, false]) for (let y = 0; y <= 3; y++) {
      const owed = m.preferredOwed(annual, y, cumulative);
      ok(owed <= 400000, `L5 ${cumulative ? 'cumulative' : 'non-cumulative'}, ${y} skipped: the amount owed fits on the lab's scale`);
      for (let cash = 0; cash <= 400000; cash += 10000) {
        const s = m.split(cash, owed), tag = `L5 ${cumulative ? 'cumulative' : 'non-cumulative'}, ${y} skipped, $${cash}`;
        ok(s.preferred + s.common === cash, `${tag}: every dollar is handed out once`);
        ok(s.preferred + s.short === owed, `${tag}: paid plus short equals what preferred is owed`);
        ok(s.common === 0 || s.short === 0, `${tag}: common is paid only after preferred is paid in full`);
        ok(s.preferred >= 0 && s.common >= 0 && s.short >= 0, `${tag}: no negative amounts`);
      }
    }
  },
  'lesson-6': m => {
    ok(m.NAV === 19 && JSON.stringify(m.SCHEDULE) === '[[0,5],[25000,4],[50000,3],[100000,2],[250000,1]]', 'L6 illustrative fund: $19.00 NAV and a five-step schedule');
    ok(m.salesChargePct(5000) === 5 && m.salesChargePct(24999) === 5, 'L6 under $25,000 the sales charge is 5%');
    ok(m.salesChargePct(25000) === 4 && m.salesChargePct(48000) === 4, 'L6 $25,000 and $48,000 pay 4%');
    ok(m.salesChargePct(50000) === 3 && m.salesChargePct(100000) === 2 && m.salesChargePct(300000) === 1, 'L6 $50,000 pays 3%, $100,000 pays 2%, $300,000 pays 1%');
    ok(near(m.offeringPrice(19, 5), 20, 1e-9), 'L6 $19.00 NAV with a 5% charge has a $20.00 offering price');
    ok(near(m.offeringPrice(19, 4), 19.7917, 0.0001), 'L6 $19.00 NAV with a 4% charge has a $19.79 offering price');
    ok(m.offeringPrice(19, 0) === 19, 'L6 with no sales charge the offering price is the NAV');
    ok(near(m.chargeFromPrices(20, 19), 5, 1e-9), 'L6 a $20.00 price over a $19.00 NAV is a 5% sales charge');
    ok(m.chargeDollars(10000, 5) === 500 && m.chargeDollars(48000, 4) === 1920, 'L6 sales charge dollars: $500 on $10,000 at 5%, $1,920 on $48,000 at 4%');
    ok(near(m.sharesBought(10000, 20), 500, 1e-9), 'L6 $10,000 at $20.00 buys 500 shares');
    ok(m.nextBreakpoint(48000) === 50000 && m.nextBreakpoint(50000) === 100000 && m.nextBreakpoint(5000) === 25000, 'L6 next breakpoints above $48,000, $50,000 and $5,000');
    ok(m.nextBreakpoint(250000) === null && m.nextBreakpoint(300000) === null, 'L6 no breakpoint above the top step');
    let prevPct = 99, prevShares = 0;
    for (let amount = 5000; amount <= 300000; amount += 1000) {
      const pct = m.salesChargePct(amount), pop = m.offeringPrice(m.NAV, pct), shares = m.sharesBought(amount, pop);
      ok(pct <= prevPct && pct >= 1 && pct <= 8.5, `L6 at $${amount} the charge never rises with size and stays under the 8.5% ceiling`);
      ok(near(m.chargeFromPrices(pop, m.NAV), pct, 1e-9), `L6 at $${amount} the charge is that percentage of the offering price`);
      ok(near(shares * m.NAV, amount - m.chargeDollars(amount, pct), 1e-6), `L6 at $${amount} the shares are worth the amount minus the sales charge`);
      ok(shares > prevShares, `L6 at $${amount} more money buys more shares`);
      prevPct = pct; prevShares = shares;
    }
  },
  'lesson-7': m => {
    const K = m.STRIKE, P = m.PREMIUM;
    ok(K === 50 && P === 3 && m.SIZE === 100, 'L7 illustrative option: 50 strike, 3 premium, 100 shares');
    ok(m.intrinsic('call', 50, 58) === 8 && m.intrinsic('put', 50, 58) === 0, 'L7 at 58 the 50 call is worth 8 and the 50 put is worth 0');
    ok(m.intrinsic('put', 50, 46) === 4 && m.intrinsic('call', 50, 46) === 0, 'L7 at 46 the 50 put is worth 4 and the 50 call is worth 0');
    ok(m.intrinsic('call', 50, 57) === 7, 'L7 at 57 the 50 call has 7 of intrinsic value');
    ok(m.profit('call', 'buy', 50, 3, 58) === 500, 'L7 buy the 50 call at 3, stock at 58: +$500');
    ok(m.profit('call', 'buy', 50, 3, 45) === -300, 'L7 buy the 50 call at 3, stock at 45: -$300');
    ok(m.profit('put', 'buy', 50, 3, 40) === 700, 'L7 buy the 50 put at 3, stock at 40: +$700');
    ok(m.profit('call', 'sell', 50, 3, 60) === -700, 'L7 sell the 50 call at 3, stock at 60: -$700');
    ok(m.profit('put', 'sell', 50, 3, 55) === 300, 'L7 sell the 50 put at 3, stock at 55: +$300');
    ok(m.breakeven('call', 50, 3) === 53 && m.breakeven('put', 50, 3) === 47, 'L7 breakeven: call 53, put 47');
    ok(m.maxGain('call', 'buy', 50, 3) === Infinity && m.maxLoss('call', 'buy', 50, 3) === 300, 'L7 buy a call: no limit on the gain, $300 at most lost');
    ok(m.maxGain('put', 'buy', 50, 3) === 4700 && m.maxLoss('put', 'buy', 50, 3) === 300, 'L7 buy a put: $4,700 at most made, $300 at most lost');
    ok(m.maxGain('call', 'sell', 50, 3) === 300 && m.maxLoss('call', 'sell', 50, 3) === Infinity, 'L7 sell a call: $300 at most made, no limit on the loss');
    ok(m.maxGain('put', 'sell', 50, 3) === 300 && m.maxLoss('put', 'sell', 50, 3) === 4700, 'L7 sell a put: $300 at most made, $4,700 at most lost');
    for (const type of ['call', 'put']) {
      ok(m.profit(type, 'buy', K, P, m.breakeven(type, K, P)) === 0, `L7 ${type}: profit is zero at the breakeven price`);
      ok(m.profit(type, 'buy', K, P, 0) === (type === 'put' ? m.maxGain('put', 'buy', K, P) : -300), `L7 ${type}: result with the stock at zero`);
      for (let price = 30; price <= 70; price++) {
        const buy = m.profit(type, 'buy', K, P, price), sell = m.profit(type, 'sell', K, P, price);
        ok(buy + sell === 0, `L7 ${type} at ${price}: buyer and seller add to zero`);
        ok(buy >= -m.maxLoss(type, 'buy', K, P) && buy <= m.maxGain(type, 'buy', K, P), `L7 ${type} at ${price}: the buyer stays inside her limits`);
        ok(sell <= m.maxGain(type, 'sell', K, P) && sell >= -m.maxLoss(type, 'sell', K, P), `L7 ${type} at ${price}: the seller stays inside her limits`);
        ok(Math.abs(buy) <= 2000, `L7 ${type} at ${price}: the result fits on the chart`);
        ok(m.intrinsic(type, K, price) >= 0, `L7 ${type} at ${price}: intrinsic value is never negative`);
      }
    }
  },
  'lesson-8': m => {
    ok(near(m.level(0), 0, 1e-9) && near(m.level(100), 0, 1e-9), 'L8 the wave is at its low at both troughs');
    ok(near(m.level(50), 100, 1e-9), 'L8 the wave is at its high at the peak');
    ok(near(m.level(25), 50, 1e-9) && near(m.level(75), 50, 1e-9), 'L8 the wave is halfway up in mid-expansion and mid-contraction');
    ok(m.phaseAt(20) === 'expansion' && m.phaseAt(50) === 'peak' && m.phaseAt(75) === 'contraction' && m.phaseAt(100) === 'trough' && m.phaseAt(0) === 'trough', 'L8 phases at 0, 20, 50, 75 and 100');
    ok(m.phaseAt(25) === 'expansion' && m.phaseAt(5) === 'trough' && m.phaseAt(6) === 'expansion' && m.phaseAt(45) === 'peak' && m.phaseAt(56) === 'contraction' && m.phaseAt(95) === 'trough', 'L8 phase boundaries');
    ok(m.realReturn(5, 3) === 2 && m.realReturn(3, 5) === -2 && m.realReturn(4, 0) === 4, 'L8 real return is yield minus inflation');
    const seen = new Set();
    for (let t = 0; t <= 100; t++) {
      const lv = m.level(t), phase = m.phaseAt(t);
      seen.add(phase);
      ok(lv >= -1e-9 && lv <= 100 + 1e-9, `L8 at ${t} the wave stays on the chart`);
      ok(near(m.level(100 - t), lv, 1e-9), `L8 at ${t} the way down mirrors the way up`);
      if (t > 0) ok(m.rising(t) === (m.level(t) > m.level(t - 1) + 1e-12 && t < 50), `L8 at ${t} rising() agrees with the wave`);
      if (phase === 'expansion') ok(m.rising(t), `L8 at ${t} output grows in an expansion`);
      if (phase === 'contraction') ok(!m.rising(t), `L8 at ${t} output shrinks in a contraction`);
      if (phase === 'peak') ok(lv > 97, `L8 at ${t} the peak phase sits at the top of the wave`);
      if (phase === 'trough') ok(lv < 3, `L8 at ${t} the trough phase sits at the bottom of the wave`);
    }
    ok(seen.size === 4, 'L8 the slider reaches all four phases');
  },
  'lesson-9': m => {
    ok(JSON.stringify(m.CAPS) === '{"low":30,"medium":60,"high":90}', 'L9 illustrative comfort limits: 30%, 60% and 90% in stocks');
    ok(m.timeCap(1) === 0 && m.timeCap(2) === 0 && m.timeCap(4) === 16 && m.timeCap(10) === 64 && m.timeCap(30) === 100, 'L9 the time limit at 1, 2, 4, 10 and 30 years');
    ok(JSON.stringify(m.mix(1, 'high')) === '{"stocks":0,"bonds":40,"cash":60}', 'L9 one year, high tolerance: no stocks');
    ok(JSON.stringify(m.mix(4, 'high')) === '{"stocks":16,"bonds":64,"cash":20}', 'L9 four years, high tolerance: 16% stocks');
    ok(JSON.stringify(m.mix(10, 'medium')) === '{"stocks":60,"bonds":35,"cash":5}', 'L9 ten years, medium tolerance: 60% stocks');
    ok(JSON.stringify(m.mix(30, 'low')) === '{"stocks":30,"bonds":65,"cash":5}', 'L9 thirty years, low tolerance: 30% stocks');
    ok(JSON.stringify(m.mix(30, 'high')) === '{"stocks":90,"bonds":5,"cash":5}', 'L9 thirty years, high tolerance: 90% stocks');
    ok(m.limitedBy(4, 'high') === 'time' && m.limitedBy(30, 'low') === 'tolerance', 'L9 which limit wins: time at 4 years, comfort at 30');
    ok(m.gainType(14) === 'long' && m.gainType(12) === 'short' && m.gainType(13) === 'long' && m.gainType(6) === 'short', 'L9 a gain is long-term only when held more than 12 months');
    for (const tol of ['low', 'medium', 'high']) {
      let prev = -1;
      for (let years = 1; years <= 30; years++) {
        const x = m.mix(years, tol), tag = `L9 ${tol} tolerance, ${years} years`;
        ok(x.stocks + x.bonds + x.cash === 100, `${tag}: the mix adds to 100%`);
        ok(x.stocks >= 0 && x.bonds >= 0 && x.cash >= 0, `${tag}: no part is negative`);
        ok(x.stocks === Math.min(m.CAPS[tol], m.timeCap(years)), `${tag}: stocks are the lower of the two limits`);
        ok(x.stocks >= prev, `${tag}: more time never means less stock`);
        ok(x.stocks <= m.mix(years, 'high').stocks && x.stocks >= m.mix(years, 'low').stocks, `${tag}: more tolerance never means less stock`);
        const why = m.limitedBy(years, tol);
        ok(why === 'time' ? m.timeCap(years) < m.CAPS[tol] : why === 'tolerance' ? m.CAPS[tol] < m.timeCap(years) : m.CAPS[tol] === m.timeCap(years), `${tag}: limitedBy() names the lower limit`);
        prev = x.stocks;
      }
    }
  }
};

/* ---------- Structure checks for every lesson module ---------- */
// A stand-in for the page, so a lesson's init() can run without a browser.
const absorb = new Proxy(function () {}, {
  get: (t, key) => key === Symbol.toPrimitive ? () => 0 : key === 'then' ? undefined : absorb,
  apply: () => absorb,
  set: () => true
});

const files = (await readdir(new URL('lessons/', root))).filter(f => f.endsWith('.js')).sort();
ok(files.length === 9, 'lessons/ holds all nine lesson modules');
for (const file of files) {
  const tag = file.replace('.js', '');
  ok(/^lesson-\d+\.js$/.test(file), `${file}: name follows lesson-N.js`);
  const src = await read('lessons/' + file);
  ok(!/[^\x00-\x7F]/.test(src), `${file}: ASCII only (write other characters as \\uXXXX or HTML entities)`);
  ok(html.includes(`<script src="lessons/${file}"></script>`), `${file}: has a script tag in index.html`);
  ok(sw.includes(`'lessons/${file}'`), `${file}: is listed in SHELL in sw.js`);

  const registered = [];
  new Function('Foundations', 'window', src)({ register: l => registered.push(l) }, {});
  ok(registered.length === 1, `${file}: registers exactly one lesson`);
  const lesson = registered[0];
  if (!lesson) continue;
  const n = Number(file.match(/\d+/)[0]);
  ok(lesson.id === tag && lesson.n === n, `${file}: id and n match the file name`);
  ok(Core.LESSONS[n - 1] && lesson.html.includes(`<h1>`), `${file}: has a title and a place in the course map`);
  ok(lesson.html.includes(`Lesson ${n} of 9`), `${file}: eyebrow says "Lesson ${n} of 9"`);

  const ids = [...lesson.html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  ok(new Set(ids).size === ids.length, `${file}: no duplicate ids`);
  ok(ids.every(id => id.startsWith(`l${n}-`)), `${file}: every id starts with l${n}-`);
  const used = [...src.matchAll(/q\('#([\w-]+)/g)].map(m => m[1]);
  used.forEach(id => ok(ids.includes(id), `${file}: #${id} is used in init() and exists in the html`));
  const classes = new Set([...lesson.html.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)));
  [...classes].filter(Boolean).forEach(c => ok(new RegExp('\\.' + c + '(?![\\w-])').test(css), `${file}: class .${c} has a style in index.html`));
  ok(/role="img"/.test(lesson.html) && [...lesson.html.matchAll(/<svg[^>]*>/g)].every(m => /aria-label="[^"]{20,}"/.test(m[0])), `${file}: every diagram has a text description`);

  const got = {};
  const kit = { el: () => absorb, usd: x => '$' + Math.round(x), pct: x => x + '%', lessons: {}, quiz: (box, qs) => { got.quiz = qs; }, glossary: (box, terms) => { got.gloss = terms; } };
  const fakeRoot = { querySelector: () => absorb, querySelectorAll: () => [] };
  try { lesson.init(fakeRoot, kit); } catch (err) { ok(false, `${file}: init() threw: ${err.message}`); }
  ok(Array.isArray(got.quiz) && got.quiz.length === 6, `${file}: has six questions`);
  (got.quiz || []).forEach((q, i) => ok(q.q && Array.isArray(q.opts) && q.opts.length === 4 && Number.isInteger(q.a) && q.a >= 0 && q.a < 4 && q.why && new Set(q.opts).size === 4, `${file}: question ${i + 1} has four distinct options, one answer and an explanation`));
  (got.quiz || []).forEach((q, i) => ok(typeof q.topic === 'string' && /^\S+( \S+){1,4}$/.test(q.topic), `${file}: question ${i + 1} has a topic of two to five words, to name it in the copied result`));
  ok(lesson.html.includes('class="clients"') && (lesson.html.match(/class="client"/g) || []).length === 3, `${file}: has three client cards`);
  ok(Array.isArray(got.gloss) && got.gloss.length >= 8 && got.gloss.every(t => t.length === 2 && t[0] && t[1]), `${file}: glossary has at least eight terms`);
  ok(/In your STC course/.test(lesson.html) && /Tracker topics:/.test(lesson.html), `${file}: ends with course chapters and tracker topics`);

  if (lesson.math) {
    ok(typeof mathChecks[tag] === 'function', `${file}: has math, so tests/check.mjs needs a mathChecks entry for ${tag}`);
    if (mathChecks[tag]) mathChecks[tag](lesson.math);
  }
}

/* ---------- Plain-text copies of the lessons, for readers that cannot run the page ---------- */
const { buildText } = await import('../tools/build-text.mjs');
const textFiles = await buildText();
ok(Object.keys(textFiles).sort().join() === ['text/all.txt', 'text/index.txt', ...files.map(f => 'text/' + f.replace('.js', '.txt'))].sort().join(), 'text/ has a guide, one copy per lesson and an all-in-one file');
for (const [path, body] of Object.entries(textFiles)) {
  const onDisk = await read(path).then(t => t.replace(/\r\n/g, '\n'), () => null);
  ok(onDisk === body, `${path} is up to date with the lessons (run npm run build:text)`);
  ok(!/[^\x00-\x7F]/.test(body), `${path} is plain ASCII`);
  ok(!/<\/?[a-z][^>]*>|&[a-z0-9]+;|\bundefined\b|\bNaN\b|\[object/.test(body), `${path} has no leftover markup or broken values`);
}
for (const file of files) {
  const n = Number(file.match(/\d+/)[0]), body = textFiles[`text/lesson-${n}.txt`] || '';
  ok(body.startsWith(`SERIES 7 FOUNDATIONS - LESSON ${n} OF 9: `) && body.includes(`#lesson-${n}\n`), `text/lesson-${n}.txt names its lesson and links to it`);
  ok((body.match(/^Q\d\. /gm) || []).length === 6 && (body.match(/^Answer: [ABCD]\. /gm) || []).length === 6 && (body.match(/^Why: /gm) || []).length === 6, `text/lesson-${n}.txt has all six questions with answers and explanations`);
  ok((body.match(/^\[Picture: .{20,}\]$/gm) || []).length >= 1 && body.includes('## Words to own (glossary)') && /^Setting: /m.test(body) && /^- In words: /m.test(body), `text/lesson-${n}.txt describes the pictures, the glossary and worked examples from the lab`);
  ok(/^- Client: .+ What fits: .+ Why: .+$/m.test(body) && body.includes('Tracker topics:'), `text/lesson-${n}.txt has the client cards and the endcard`);
}
ok(Core.LESSONS.every(l => textFiles['text/index.txt'].includes(`Lesson ${l.n} - `) && textFiles['text/index.txt'].includes(`text/lesson-${l.n}.txt`)), 'text/index.txt lists every lesson with both of its addresses');

/* ---------- Site wiring ---------- */
ok(!/https?:\/\//.test(html), 'index.html loads nothing from another website');
for (const dir of ['fonts', 'icons']) {
  for (const f of await readdir(new URL(dir + '/', root))) {
    if (f.endsWith('.txt')) continue;
    ok(sw.includes(`'${dir}/${f}'`), `${dir}/${f} is listed in SHELL in sw.js`);
  }
}
for (const path of [...sw.matchAll(/'((?:lessons|fonts|icons)\/[^']+|index\.html|manifest\.webmanifest)'/g)].map(m => m[1])) {
  ok(await readFile(new URL(path, root)).then(() => true, () => false), `sw.js lists ${path}, which exists`);
}
const manifest = JSON.parse(await read('manifest.webmanifest'));
ok(manifest.start_url === './' && manifest.display === 'standalone' && manifest.icons.length >= 2, 'manifest is installable and uses relative paths');
const ready = files.map(f => Number(f.match(/\d+/)[0]));
ok(ready.every((n, i) => n === i + 1), 'lessons are numbered without gaps');

console.log(failures ? `\n${failures} of ${checks} checks failed` : `All ${checks} checks passed`);
process.exit(failures ? 1 : 0);
