/* Lesson 6: Packaged products */
Foundations.register({
  id: 'lesson-6', n: 6,

  math: {
    // The made-up Class A fund in the lab: net asset value per share, in dollars
    NAV: 19,
    // Its made-up breakpoint schedule: [smallest amount for the step, sales charge in percent]
    SCHEDULE: [[0, 5], [25000, 4], [50000, 3], [100000, 2], [250000, 1]],
    // Sales charge for a purchase of this size, in percent
    salesChargePct(amount) {
      let pct = this.SCHEDULE[0][1];
      for (const [min, p] of this.SCHEDULE) if (amount >= min) pct = p;
      return pct;
    },
    // Public offering price: what a buyer pays per share
    offeringPrice(nav, chargePct) { return nav / (1 - chargePct / 100); },
    // The sales charge as a percentage of the offering price
    chargeFromPrices(offeringPrice, nav) { return (offeringPrice - nav) / offeringPrice * 100; },
    // Dollars of a purchase that go to the sales charge
    chargeDollars(amount, chargePct) { return amount * chargePct / 100; },
    // Shares a purchase buys
    sharesBought(amount, offeringPrice) { return amount / offeringPrice; },
    // The next breakpoint above this amount, or null at the top of the schedule
    nextBreakpoint(amount) {
      for (const [min] of this.SCHEDULE) if (min > amount) return min;
      return null;
    }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 6 of 9 \u00b7 about 15 minutes</p>
  <h1>Packaged products</h1>
  <p class="lede">A packaged product pools many investors&rsquo; money into one portfolio that a professional runs. Mutual funds, exchange-traded funds and variable annuities differ in how you buy them, what they cost and how they are taxed, and every cost comes straight out of the return.</p>
</header>

<section class="block">
  <h2>What a fund is</h2>
  <p>One investor with a small amount cannot buy hundreds of stocks. A fund lets many investors do it together.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 116" role="img" aria-label="Three investors each put money into one fund. The fund is one shared pool, and it holds many different stocks and bonds.">
      <rect class="d-box" x="4" y="10" width="70" height="24" rx="5"/><text class="d-l" x="39" y="26" text-anchor="middle">Investor</text>
      <rect class="d-box" x="4" y="44" width="70" height="24" rx="5"/><text class="d-l" x="39" y="60" text-anchor="middle">Investor</text>
      <rect class="d-box" x="4" y="78" width="70" height="24" rx="5"/><text class="d-l" x="39" y="94" text-anchor="middle">Investor</text>
      <line class="d-line" x1="78" y1="22" x2="112" y2="46"/><line class="d-line" x1="78" y1="56" x2="112" y2="56"/><line class="d-line" x1="78" y1="90" x2="112" y2="66"/>
      <rect class="d-box d-key" x="116" y="24" width="104" height="64" rx="6"/>
      <text class="d-t" x="168" y="52" text-anchor="middle">The fund</text>
      <text class="d-s" x="168" y="68" text-anchor="middle">one shared pool</text>
      <line class="d-line" x1="224" y1="56" x2="254" y2="56"/>
      <rect class="d-bar" x="260" y="20" width="18" height="18" rx="3"/><rect class="d-bar ink" x="284" y="20" width="18" height="18" rx="3"/><rect class="d-bar" x="308" y="20" width="18" height="18" rx="3"/>
      <rect class="d-bar ink" x="260" y="44" width="18" height="18" rx="3"/><rect class="d-bar" x="284" y="44" width="18" height="18" rx="3"/><rect class="d-bar ink" x="308" y="44" width="18" height="18" rx="3"/>
      <rect class="d-bar" x="260" y="68" width="18" height="18" rx="3"/><rect class="d-bar ink" x="284" y="68" width="18" height="18" rx="3"/><rect class="d-bar" x="308" y="68" width="18" height="18" rx="3"/>
      <text class="d-s" x="293" y="104" text-anchor="middle">Many holdings</text>
    </svg>
    <figcaption>Each investor owns shares of the pool, not the stocks and bonds inside it. Net asset value, or NAV, is what one share of the pool is worth: everything the fund holds, minus what it owes, divided by the number of shares.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Three ways a fund trades</h2>
  <p>Funds look alike on the inside. The difference is who you buy from and what price you get.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 152" role="img" aria-label="A table of three kinds of fund. A mutual fund, also called an open-end fund, is bought from the fund itself at net asset value plus any sales charge, and is priced once a day. A closed-end fund is bought on an exchange at a market price that can move away from net asset value, and is priced all day. An exchange-traded fund is bought on an exchange at a market price close to net asset value, and is priced all day.">
      <text class="d-s" x="135" y="14" text-anchor="middle">Buy from</text>
      <text class="d-s" x="217" y="14" text-anchor="middle">Price</text>
      <text class="d-s" x="299" y="14" text-anchor="middle">Priced</text>

      <text class="d-t" x="4" y="40">Mutual fund</text><text class="d-s" x="4" y="54">open-end</text>
      <rect class="d-box d-key" x="96" y="24" width="78" height="36" rx="5"/><text class="d-l" x="135" y="46" text-anchor="middle">The fund</text>
      <rect class="d-box d-key" x="178" y="24" width="78" height="36" rx="5"/><text class="d-l" x="217" y="39" text-anchor="middle">NAV</text><text class="d-s" x="217" y="53" text-anchor="middle">plus charge</text>
      <rect class="d-box d-key" x="260" y="24" width="78" height="36" rx="5"/><text class="d-l" x="299" y="46" text-anchor="middle">Once a day</text>

      <text class="d-t" x="4" y="82">Closed-end</text><text class="d-s" x="4" y="96">fund</text>
      <rect class="d-box" x="96" y="66" width="78" height="36" rx="5"/><text class="d-l" x="135" y="88" text-anchor="middle">Exchange</text>
      <rect class="d-box" x="178" y="66" width="78" height="36" rx="5"/><text class="d-l" x="217" y="81" text-anchor="middle">Market</text><text class="d-s" x="217" y="95" text-anchor="middle">can leave NAV</text>
      <rect class="d-box" x="260" y="66" width="78" height="36" rx="5"/><text class="d-l" x="299" y="88" text-anchor="middle">All day</text>

      <text class="d-t" x="4" y="131">ETF</text>
      <rect class="d-box" x="96" y="108" width="78" height="36" rx="5"/><text class="d-l" x="135" y="130" text-anchor="middle">Exchange</text>
      <rect class="d-box" x="178" y="108" width="78" height="36" rx="5"/><text class="d-l" x="217" y="123" text-anchor="middle">Market</text><text class="d-s" x="217" y="137" text-anchor="middle">close to NAV</text>
      <rect class="d-box" x="260" y="108" width="78" height="36" rx="5"/><text class="d-l" x="299" y="130" text-anchor="middle">All day</text>
    </svg>
    <figcaption>ETF stands for exchange-traded fund. On an exchange she buys from another investor at whatever price the market sets. A closed-end fund&rsquo;s price can sit well above or below its NAV.</figcaption>
  </figure>
  <ul class="notice">
    <li>A mutual fund makes new shares when she buys and takes them back when she sells. Taking them back is called redeeming.</li>
    <li>Her mutual fund order gets the next NAV worked out after it arrives, which happens after the market closes. This is forward pricing. Nobody can buy at an earlier price.</li>
    <li>A closed-end fund sells a set number of shares once. After that, the shares trade between investors.</li>
    <li>Most ETFs follow an index and have low yearly fees. An ETF can be bought on margin and sold short. A mutual fund cannot.</li>
    <li>A unit investment trust, or UIT, buys a fixed set of holdings and keeps it until a set end date.</li>
  </ul>
</section>

<section class="block">
  <h2>When you pay</h2>
  <p>A mutual fund can charge in three places: when she buys, every year she holds, and when she sells. Share classes mix those differently.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 204" role="img" aria-label="Three mutual fund share classes over time. Class A has a sales charge up front and then low yearly fees. Class B has no charge up front, higher yearly fees, and a charge for selling early that shrinks to zero. Class C has no charge up front and higher yearly fees for as long as she holds.">
      <text class="d-t" x="4" y="13">Class A</text>
      <rect class="d-bar ink" x="4" y="20" width="22" height="24" rx="3"/>
      <text class="d-s" x="32" y="33">sales charge</text>
      <rect class="d-bar" x="28" y="38" width="308" height="6" rx="2"/>
      <text class="d-s" x="336" y="33" text-anchor="end">yearly fees</text>
      <text class="d-s" x="4" y="59">A charge up front, then low yearly fees</text>

      <text class="d-t" x="4" y="81">Class B</text>
      <polygon class="d-ghost" points="4,88 4,104 190,104"/>
      <text class="d-s" x="110" y="94">charge for selling early</text>
      <rect class="d-bar" x="4" y="104" width="332" height="12" rx="2"/>
      <text class="d-s" x="4" y="131">Nothing up front. Higher yearly fees, and a charge</text>
      <text class="d-s" x="4" y="145">for selling early that shrinks to zero.</text>

      <text class="d-t" x="4" y="167">Class C</text>
      <rect class="d-bar" x="4" y="174" width="332" height="12" rx="2"/>
      <text class="d-s" x="4" y="201">Nothing up front. Higher yearly fees for as long as she holds.</text>
    </svg>
    <figcaption>Time runs left to right, and a thicker band means higher yearly fees. Class A tends to suit a large amount held for many years. Class C tends to suit a short stay.</figcaption>
  </figure>
  <ul class="notice">
    <li>The expense ratio is the fund&rsquo;s yearly costs as a percentage of its assets. It is taken out of the fund before she sees her return.</li>
    <li>A 12b-1 fee is the part of the expense ratio that pays for selling the fund. It is capped at 0.75% a year, plus up to 0.25% for service.</li>
    <li>The most a fund may take as a sales charge is 8.5% of the price paid.</li>
    <li>A fund can call itself no-load only if it has no sales charge and its 12b-1 and service fees total 0.25% or less.</li>
  </ul>
</section>

<section class="block">
  <h2>The sales charge and the breakpoint</h2>
  <p>A client is buying Class A shares. The more she invests, the lower the sales charge. Each step down is called a breakpoint.</p>
  <div class="lab">
    <div class="setup">
      <div>Fund NAV <b>$19.00</b>per share</div>
      <div>Sales charge <b>5% to 1%</b>by size of purchase</div>
    </div>
    <p class="muted">This fund and its breakpoint schedule are made up for the example. Every fund sets its own.</p>
    <div class="presets" id="l6-presets">
      <button type="button" class="chip" data-amt="10000">$10,000</button>
      <button type="button" class="chip" data-amt="48000">$48,000</button>
      <button type="button" class="chip" data-amt="50000">$50,000</button>
      <button type="button" class="chip" data-amt="250000">$250,000</button>
    </div>
    <div class="slider">
      <label for="l6-amount"><span>Amount she invests</span><output id="l6-amount-out" for="l6-amount"></output></label>
      <input type="range" id="l6-amount" min="5000" max="300000" step="1000" value="48000">
    </div>
    <div class="bars" id="l6-tiers">
      <h3>The fund&rsquo;s breakpoint schedule</h3>
      <div><div class="bar-head"><span>Under $25,000</span><b></b></div><div class="track"><span class="bar ink" style="left:0;width:100%"></span></div></div>
      <div><div class="bar-head"><span>$25,000 or more</span><b></b></div><div class="track"><span class="bar ink" style="left:0;width:80%"></span></div></div>
      <div><div class="bar-head"><span>$50,000 or more</span><b></b></div><div class="track"><span class="bar ink" style="left:0;width:60%"></span></div></div>
      <div><div class="bar-head"><span>$100,000 or more</span><b></b></div><div class="track"><span class="bar ink" style="left:0;width:40%"></span></div></div>
      <div><div class="bar-head"><span>$250,000 or more</span><b></b></div><div class="track"><span class="bar ink" style="left:0;width:20%"></span></div></div>
    </div>
    <div class="results">
      <div class="result"><span class="result-l">Sales charge</span><span class="result-v" id="l6-pct"></span><span class="result-s" id="l6-pct-s"></span></div>
      <div class="result"><span class="result-l">Price per share</span><span class="result-v" id="l6-pop"></span><span class="result-s">NAV of $19.00 plus the sales charge</span></div>
      <div class="result"><span class="result-l">Put to work</span><span class="result-v" id="l6-work"></span><span class="result-s">What is left to buy shares</span></div>
      <div class="result"><span class="result-l">Shares bought</span><span class="result-v" id="l6-shares"></span><span class="result-s">Amount divided by price</span></div>
    </div>
    <p class="aha" id="l6-aha"></p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>The sales charge is a percentage of the price she pays, not of the NAV. The price she pays is called the public offering price, or POP.</li>
    <li>A bigger purchase earns a lower sales charge, and the client must be told about it.</li>
    <li>A letter of intent lets her reach a breakpoint with purchases spread over 13 months.</li>
    <li>Selling an amount just under a breakpoint to earn the bigger sales charge is a violation called a breakpoint sale.</li>
  </ul>
</section>

<section class="block">
  <h2>A variable annuity has two phases</h2>
  <p>An annuity is a contract with an insurance company. She pays in now, and it pays her an income later, often for the rest of her life.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 160" role="img" aria-label="An annuity has two phases. In the accumulation phase, during the working years, she pays in and the money grows tax-deferred. In the payout phase, in retirement, it pays her income for life. Below, two kinds are compared. With a fixed annuity the insurer takes the investment risk, the rate is guaranteed and the money sits in the insurer's general account. With a variable annuity the investor takes the risk, the value moves with markets and the money sits in a separate account.">
      <text class="d-s" x="4" y="12">Working years</text>
      <text class="d-s" x="200" y="12">Retirement</text>
      <rect class="d-box" x="4" y="18" width="190" height="42" rx="6"/>
      <text class="d-t" x="14" y="36">Accumulation phase</text>
      <text class="d-s" x="14" y="51">Pay in. Grows tax-deferred.</text>
      <rect class="d-box d-key" x="198" y="18" width="138" height="42" rx="6"/>
      <text class="d-t" x="208" y="36">Payout phase</text>
      <text class="d-s" x="208" y="51">Income for life</text>

      <rect class="d-box" x="4" y="72" width="162" height="84" rx="6"/>
      <text class="d-t" x="85" y="90" text-anchor="middle">Fixed annuity</text>
      <text class="d-l" x="85" y="110" text-anchor="middle">Insurer takes the risk</text>
      <text class="d-s" x="85" y="128" text-anchor="middle">Guaranteed rate</text>
      <text class="d-s" x="85" y="144" text-anchor="middle">General account</text>
      <rect class="d-box" x="174" y="72" width="162" height="84" rx="6"/>
      <text class="d-t" x="255" y="90" text-anchor="middle">Variable annuity</text>
      <text class="d-l" x="255" y="110" text-anchor="middle">Investor takes the risk</text>
      <text class="d-s" x="255" y="128" text-anchor="middle">Value moves with markets</text>
      <text class="d-s" x="255" y="144" text-anchor="middle">Separate account</text>
    </svg>
    <figcaption>Tax-deferred means no tax is due on the growth until money comes out. In a variable annuity her money goes into fund-like choices held in a separate account, apart from the insurance company&rsquo;s own money.</figcaption>
  </figure>
  <ul class="notice">
    <li>Because the investor takes the risk, a variable annuity is a security as well as an insurance product. It is sold with a prospectus, by someone licensed for both.</li>
    <li>When earnings come out, they are taxed as ordinary income, not at the lower capital gains rates.</li>
    <li>Earnings taken out before age 59&frac12; usually also owe a 10% federal tax penalty.</li>
    <li>Leaving in the early years usually costs a surrender charge, which typically fades away over six to eight years.</li>
    <li>An IRA is already tax-deferred, so a variable annuity inside one adds no tax benefit.</li>
  </ul>
</section>

<section class="block">
  <h2>Matching the package to the client</h2>
  <p>The right package depends on how long she will hold it, how much cost matters and what she needs it to do.</p>
  <div class="clients">
    <div class="client"><span class="fit">Mutual fund, Class A</span><b>Invests for many years</b>She wants a diversified, managed portfolio. A long holding period spreads the up-front charge thin, and larger amounts earn breakpoints.</div>
    <div class="client"><span class="fit">ETF</span><b>Watches every cost</b>She wants low yearly fees and the freedom to buy or sell at any time during the day.</div>
    <div class="client"><span class="fit">Variable annuity</span><b>Has filled her retirement plans</b>She has many years before she needs the money and wants income for life. It does not fit someone who may need the money soon.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l6-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l6-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 9 (Investment Companies) and Chapter 10 (Variable Products).</p>
    <p class="muted">Tracker topics: Mutual funds, ETFs and other investment companies; Variable annuities and insurance products.</p>
    <p class="muted">Not covered here: the assumed interest rate, the ways an annuity can pay out, and variable life insurance. Chapter 10 teaches them.</p>
    <p><a href="#lesson-7">Next: Lesson 7, Options</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), usd = F.usd;
    const amtEl = q('#l6-amount');
    const cents = v => '$' + v.toFixed(2), whole = v => Math.round(v).toLocaleString('en-US');

    function draw() {
      const amount = +amtEl.value, pct = M.salesChargePct(amount), pop = M.offeringPrice(M.NAV, pct);
      const charge = M.chargeDollars(amount, pct), shares = M.sharesBought(amount, pop), next = M.nextBreakpoint(amount);
      q('#l6-amount-out').textContent = usd(amount);
      q('#l6-pct').textContent = pct + '%';
      q('#l6-pct-s').textContent = `${usd(charge)} of her ${usd(amount)}`;
      q('#l6-pop').textContent = cents(pop);
      q('#l6-work').textContent = usd(amount - charge);
      q('#l6-shares').textContent = whole(shares);

      const bars = root.querySelectorAll('#l6-tiers .bar'), labels = root.querySelectorAll('#l6-tiers b');
      M.SCHEDULE.forEach(([, p], i) => {
        const here = p === pct;
        if (bars[i]) bars[i].className = 'bar ' + (here ? 'plain' : 'ink');
        if (labels[i]) labels[i].textContent = p + '%' + (here ? ' (her rate)' : '');
      });

      if (next === null) {
        q('#l6-aha').textContent = `At ${usd(amount)} she pays ${pct}%, the lowest rate on this schedule. Of her money, ${usd(charge)} goes to the sales charge and the rest buys ${whole(shares)} shares.`;
      } else {
        const nPct = M.salesChargePct(next), nShares = M.sharesBought(next, M.offeringPrice(M.NAV, nPct)), gap = next - amount;
        q('#l6-aha').textContent = gap <= next * 0.1
          ? `At ${usd(amount)} she pays ${pct}% and gets ${whole(shares)} shares. Just ${usd(gap)} more reaches the ${usd(next)} breakpoint, where the charge drops to ${nPct}% and she would get ${whole(nShares)} shares. She must be told.`
          : `At ${usd(amount)} she pays ${pct}%: ${usd(charge)} goes to the sales charge and the rest buys ${whole(shares)} shares. The next breakpoint is ${usd(next)}, where the charge drops to ${nPct}%.`;
      }
      root.querySelectorAll('#l6-presets .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.amt === amount));
    }
    amtEl.addEventListener('input', draw);
    q('#l6-presets').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { amtEl.value = c.dataset.amt; draw(); } });

    F.glossary(q('#l6-gloss'), [
      ['Net asset value (NAV)', 'What one share of a fund is worth: its holdings minus what it owes, divided by its shares.'],
      ['Public offering price (POP)', 'What a buyer pays for a mutual fund share: the NAV plus any sales charge.'],
      ['Sales charge', 'A fee for buying or selling a fund, also called a load, that pays the firm and person who sold it.'],
      ['Breakpoint', 'A purchase size at which a fund\u2019s sales charge steps down.'],
      ['Letter of intent', 'A promise to invest enough over 13 months to reach a breakpoint, which earns the lower charge from the first purchase.'],
      ['Expense ratio', 'A fund\u2019s yearly costs as a percentage of its assets.'],
      ['12b-1 fee', 'A yearly fee inside the expense ratio that pays for selling and marketing the fund.'],
      ['Forward pricing', 'The rule that a mutual fund order gets the next NAV calculated after the order arrives.'],
      ['Closed-end fund', 'A fund that sells a set number of shares once, which then trade on an exchange at a market price.'],
      ['Exchange-traded fund (ETF)', 'A fund whose shares trade on an exchange all day, usually built to follow an index.'],
      ['Variable annuity', 'An insurance contract whose value and payments rise and fall with investments the owner chooses.'],
      ['Separate account', 'The pool that holds variable annuity investments apart from the insurance company\u2019s own money.'],
      ['Accumulation phase', 'The years when the owner pays into an annuity and it grows tax-deferred.'],
      ['Surrender charge', 'A fee for taking money out of an annuity in its early years.']
    ]);

    F.quiz(q('#l6-quiz'), [
      { topic: 'public offering price', q: 'A mutual fund has a NAV of $19.00 and a sales charge of 5%. What is its public offering price?',
        opts: ['$18.05', '$19.95', '$20.00', '$20.95'], a: 2,
        why: 'Divide the NAV by 100% minus the sales charge: $19.00 divided by 0.95 is $20.00. The $1.00 charge is 5% of the $20.00 price.' },
      { topic: 'forward pricing', q: 'A client enters an order to buy a mutual fund at 11 a.m. What price does she pay?',
        opts: ['The NAV from the previous close', 'The fund\u2019s market price at 11 a.m.', 'The next NAV calculated after her order, plus any sales charge', 'The lowest NAV of that day'], a: 2,
        why: 'This is forward pricing. A mutual fund works out its NAV once a day after the market closes, and every order that day gets that price.' },
      { topic: 'closed-end funds', q: 'Which of these can trade at a price well below its net asset value?',
        opts: ['A mutual fund bought from the fund', 'A closed-end fund', 'A mutual fund redeemed with the fund', 'A fixed annuity'], a: 1,
        why: 'A closed-end fund trades between investors on an exchange, so its price is whatever buyers will pay. Mutual fund shares are bought and redeemed at NAV.' },
      { topic: 'breakpoint sales', q: 'A client wants to put $48,000 into a fund that has a breakpoint at $50,000. What should her representative do?',
        opts: ['Enter the order for $48,000 without comment', 'Tell her about the breakpoint and the letter of intent', 'Split the money between two fund companies', 'Suggest she invest a little less'], a: 1,
        why: 'She is close to a lower sales charge and must be told. Keeping quiet to earn the bigger charge is a breakpoint sale, which is a violation.' },
      { topic: 'variable annuity risk', q: 'In a variable annuity, who bears the investment risk?',
        opts: ['The insurance company', 'The investor', 'The fund manager', 'The federal government'], a: 1,
        why: 'Her money sits in a separate account and its value moves with the investments she picked. In a fixed annuity, the insurance company takes the risk.' },
      { topic: 'annuity withdrawal taxes', q: 'A 50-year-old takes earnings out of a variable annuity she bought with after-tax money. How are those earnings taxed?',
        opts: ['They are tax-free, because she paid in after-tax money', 'As a capital gain', 'As ordinary income, plus a 10% penalty', 'As ordinary income, with no penalty'], a: 2,
        why: 'Annuity earnings are taxed as ordinary income when they come out, and before age 59\u00bd they usually owe a 10% federal penalty as well.' }
    ]);

    draw();
  }
});
