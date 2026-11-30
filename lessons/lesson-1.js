/* Lesson 1: Owning vs. lending */
Foundations.register({
  id: 'lesson-1', n: 1,

  math: {
    // Brightside Coffee, a made-up company: $400,000 of bonds paying 6% a year, and $600,000 of stock
    INTEREST: 24000, DEBT: 400000, EQUITY: 600000,
    // One year: lenders are paid a fixed amount first, owners get the remainder
    year(profit) {
      const left = profit - this.INTEREST;
      return { profit, interest: this.INTEREST, left, lenderReturn: this.INTEREST / this.DEBT, ownerReturn: left / this.EQUITY };
    },
    // Who is owed what when the company is sold off, in the order they are paid
    TIERS: [
      { name: 'Secured bondholders', note: 'Their bonds are backed by specific property, such as the roasting plant.', claim: 200000, kind: 'lender' },
      { name: 'Employees owed wages', note: 'Unpaid payroll.', claim: 25000, kind: 'lender' },
      { name: 'Tax authorities', note: 'Unpaid taxes.', claim: 25000, kind: 'lender' },
      { name: 'Debenture holders and general creditors', note: 'A debenture is a bond backed only by the company\u2019s promise to pay.', claim: 200000, kind: 'lender' },
      { name: 'Subordinated debenture holders', note: 'They agreed to stand behind the other lenders in exchange for a higher interest rate.', claim: 100000, kind: 'lender' },
      { name: 'Preferred stockholders', note: 'Owners who are paid ahead of common stockholders.', claim: 150000, kind: 'owner' },
      { name: 'Common stockholders', note: 'They put in $600,000 and get whatever is left.', claim: null, invested: 600000, kind: 'owner' }
    ],
    // Liquidation: each claim is paid in full before the next one receives anything
    liquidate(cash) {
      let left = cash;
      return this.TIERS.map(t => {
        const paid = t.claim === null ? left : Math.min(left, t.claim);
        left -= paid;
        return { ...t, paid };
      });
    }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 1 of 9 \u00b7 about 15 minutes</p>
  <h1>Owning vs. lending</h1>
  <p class="lede">A company that needs money can borrow it or sell a piece of itself. Almost every investment on the Series 7 is a version of one of those two deals.</p>
</header>

<section class="block" aria-labelledby="l1-two">
  <h2 id="l1-two">Two ways to put money into a company</h2>
  <div class="duo">
    <div class="deal">
      <span class="deal-kicker">Lend to it</span>
      <span class="deal-name">Bond <small>debt</small></span>
      <figure class="fig">
        <svg viewBox="0 0 320 150" role="img" aria-label="You lend the company 1,000 dollars. The company pays you interest twice a year, then returns your 1,000 dollars at maturity.">
          <rect class="d-box" x="6" y="14" width="72" height="124" rx="8"/>
          <text class="d-t" x="42" y="74" text-anchor="middle">You</text>
          <text class="d-s" x="42" y="90" text-anchor="middle">lender</text>
          <rect class="d-box" x="242" y="14" width="72" height="124" rx="8"/>
          <text class="d-t" x="278" y="74" text-anchor="middle">Company</text>
          <text class="d-s" x="278" y="90" text-anchor="middle">borrower</text>
          <text class="d-l" x="160" y="33" text-anchor="middle">You lend $1,000</text>
          <line class="d-line" x1="86" y1="41" x2="226" y2="41"/><polygon class="d-fill" points="236,41 225,35.5 225,46.5"/>
          <text class="d-l" x="160" y="73" text-anchor="middle">Interest, twice a year</text>
          <line class="d-line d-acc" x1="94" y1="81" x2="234" y2="81"/><polygon class="d-acc-fill" points="84,81 95,75.5 95,86.5"/>
          <text class="d-l" x="160" y="113" text-anchor="middle">$1,000 back at maturity</text>
          <line class="d-line" x1="94" y1="121" x2="234" y2="121"/><polygon class="d-fill" points="84,121 95,115.5 95,126.5"/>
        </svg>
        <figcaption>A bond is a loan. Your money goes in, interest comes back on schedule, and the loan is repaid at the end.</figcaption>
      </figure>
      <ul>
        <li>You are a creditor. The company owes you.</li>
        <li>You get interest on a set schedule, and your money back on a set date.</li>
        <li>Your upside is fixed. A great year pays you the same as an average one.</li>
        <li>If the company fails, you are paid before the owners.</li>
      </ul>
      <div class="flow">
        <svg viewBox="0 0 240 48" preserveAspectRatio="none" role="img" aria-label="Six equal interest payments, one each period, then one large payment when the loan is repaid.">
          <line class="base" x1="0" x2="240" y1="47" y2="47"/>
          <rect class="pay" x="8" y="35" width="22" height="12" rx="2"/><rect class="pay" x="42" y="35" width="22" height="12" rx="2"/>
          <rect class="pay" x="76" y="35" width="22" height="12" rx="2"/><rect class="pay" x="110" y="35" width="22" height="12" rx="2"/>
          <rect class="pay" x="144" y="35" width="22" height="12" rx="2"/><rect class="pay" x="178" y="35" width="22" height="12" rx="2"/>
          <rect class="back" x="210" y="4" width="22" height="43" rx="2"/>
        </svg>
        <span class="flow-cap">What you receive: the same interest each period, then your money back.</span>
      </div>
    </div>
    <div class="deal">
      <span class="deal-kicker">Own part of it</span>
      <span class="deal-name">Stock <small>equity</small></span>
      <figure class="fig">
        <svg viewBox="0 0 320 150" role="img" aria-label="You pay the company for shares. The company pays you dividends only if the board declares them, and there is no date when your money comes back.">
          <rect class="d-box" x="6" y="14" width="72" height="124" rx="8"/>
          <text class="d-t" x="42" y="74" text-anchor="middle">You</text>
          <text class="d-s" x="42" y="90" text-anchor="middle">owner</text>
          <rect class="d-box" x="242" y="14" width="72" height="124" rx="8"/>
          <text class="d-t" x="278" y="74" text-anchor="middle">Company</text>
          <text class="d-s" x="278" y="90" text-anchor="middle">part yours</text>
          <text class="d-l" x="160" y="33" text-anchor="middle">You pay for shares</text>
          <line class="d-line" x1="86" y1="41" x2="226" y2="41"/><polygon class="d-fill" points="236,41 225,35.5 225,46.5"/>
          <text class="d-l" x="160" y="73" text-anchor="middle">Dividends, if declared</text>
          <line class="d-line d-acc d-dash" x1="96" y1="81" x2="234" y2="81"/><polygon class="d-acc-fill" points="84,81 95,75.5 95,86.5"/>
          <text class="d-l" x="160" y="111" text-anchor="middle">No money-back date</text>
          <line class="d-ghost" x1="172" y1="125" x2="234" y2="125"/>
          <line class="d-line" x1="154" y1="119.5" x2="165" y2="130.5"/><line class="d-line" x1="154" y1="130.5" x2="165" y2="119.5"/>
        </svg>
        <figcaption>A stock is a share of ownership. The company never owes you your money back. To cash out, you sell your shares to another investor.</figcaption>
      </figure>
      <ul>
        <li>You are an owner. You hold a share of the company.</li>
        <li>Some companies pay out part of their profits as dividends. The board decides each time, and many companies pay none.</li>
        <li>Your upside has no ceiling. If the company grows, so does your share.</li>
        <li>If the company fails, you are paid last.</li>
      </ul>
      <div class="flow">
        <svg viewBox="0 0 240 48" preserveAspectRatio="none" role="img" aria-label="Dividend payments of different sizes, with one period skipped, and no payment of the money back at the end.">
          <line class="base" x1="0" x2="240" y1="47" y2="47"/>
          <rect class="pay" x="8" y="39" width="22" height="8" rx="2"/><rect class="pay" x="42" y="29" width="22" height="18" rx="2"/>
          <rect class="pay" x="110" y="33" width="22" height="14" rx="2"/><rect class="pay" x="144" y="17" width="22" height="30" rx="2"/>
          <rect class="pay" x="178" y="25" width="22" height="22" rx="2"/><rect class="pay" x="210" y="9" width="22" height="38" rx="2"/>
        </svg>
        <span class="flow-cap">What you receive: dividends that rise, fall or get skipped. Nothing is promised back.</span>
      </div>
    </div>
  </div>
  <div class="figs">
    <div>
      <h3>Fixed vs. no ceiling</h3>
      <figure class="fig">
        <svg viewBox="0 0 340 200" role="img" aria-label="As the company does better, the bond investor's payoff rises to a fixed level and stays flat, while the stock investor's payoff starts at nothing and keeps rising with no ceiling.">
          <text class="d-s" x="40" y="13">What the investor ends up with</text>
          <line class="d-axis" x1="40" y1="20" x2="40" y2="160"/><line class="d-axis" x1="40" y1="160" x2="326" y2="160"/>
          <polyline class="d-line" points="40,138 104,92 320,92"/>
          <line class="d-line d-acc" x1="40" y1="160" x2="296" y2="28"/><polygon class="d-acc-fill" points="305,23.4 298.3,32.4 293.7,23.6"/>
          <text class="d-t" x="262" y="31" text-anchor="end">Stock: no ceiling</text>
          <text class="d-t" x="320" y="110" text-anchor="end">Bond: fixed</text>
          <text class="d-s" x="40" y="176">Fails</text>
          <text class="d-s" x="183" y="176" text-anchor="middle">Gets by</text>
          <text class="d-s" x="326" y="176" text-anchor="end">Booms</text>
          <text class="d-s" x="183" y="194" text-anchor="middle">How the company does</text>
        </svg>
        <figcaption>The lender&rsquo;s payoff is capped at what was promised. The owner&rsquo;s payoff keeps rising with the company, and falls to nothing if it fails.</figcaption>
      </figure>
    </div>
    <div>
      <h3>Where the money goes</h3>
      <figure class="fig">
        <svg viewBox="0 0 340 204" role="img" aria-label="In the primary market the investor's money goes to the company in exchange for new shares or bonds. In the secondary market two investors trade with each other and the company gets nothing.">
          <text class="d-t" x="8" y="14">Primary market</text>
          <rect class="d-box" x="8" y="22" width="90" height="40" rx="8"/><text class="d-l" x="53" y="46" text-anchor="middle">Investor</text>
          <rect class="d-box" x="242" y="22" width="90" height="40" rx="8"/><text class="d-l" x="287" y="46" text-anchor="middle">Company</text>
          <text class="d-l" x="170" y="29" text-anchor="middle">money</text>
          <line class="d-line d-acc" x1="106" y1="35" x2="224" y2="35"/><polygon class="d-acc-fill" points="234,35 223,29.5 223,40.5"/>
          <line class="d-line" x1="116" y1="51" x2="234" y2="51"/><polygon class="d-fill" points="106,51 117,45.5 117,56.5"/>
          <text class="d-l" x="170" y="68" text-anchor="middle">new shares or bonds</text>
          <text class="d-t" x="8" y="104">Secondary market</text>
          <rect class="d-box" x="8" y="112" width="90" height="40" rx="8"/><text class="d-l" x="53" y="136" text-anchor="middle">Investor A</text>
          <rect class="d-box" x="242" y="112" width="90" height="40" rx="8"/><text class="d-l" x="287" y="136" text-anchor="middle">Investor B</text>
          <text class="d-l" x="170" y="119" text-anchor="middle">money</text>
          <line class="d-line d-acc" x1="106" y1="125" x2="224" y2="125"/><polygon class="d-acc-fill" points="234,125 223,119.5 223,130.5"/>
          <line class="d-line" x1="116" y1="141" x2="234" y2="141"/><polygon class="d-fill" points="106,141 117,135.5 117,146.5"/>
          <text class="d-l" x="170" y="158" text-anchor="middle">shares or bonds</text>
          <rect class="d-ghost" x="95" y="172" width="150" height="28" rx="8"/><text class="d-s" x="170" y="190" text-anchor="middle">Company gets nothing</text>
        </svg>
        <figcaption>The company receives money only when it first sells a stock or bond. After that, investors trade with each other.</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="block" aria-labelledby="l1-year">
  <h2 id="l1-year">One year at Brightside Coffee</h2>
  <p>Brightside is a made-up company. It raised $1,000,000 to open shops. Drag the slider to change how the year went, and watch who ends up with what.</p>
  <figure class="fig">
    <svg viewBox="0 0 320 186" role="img" aria-label="Each year the company's profit pays lenders their fixed interest first. Owners get whatever is left.">
      <rect class="d-box" x="40" y="6" width="240" height="38" rx="8"/><text class="d-t" x="160" y="30" text-anchor="middle">The year&rsquo;s profit</text>
      <line class="d-line" x1="160" y1="44" x2="160" y2="62"/><polygon class="d-fill" points="160,72 154.5,61 165.5,61"/>
      <text class="d-l" x="174" y="62">lenders first</text>
      <rect class="d-box" x="40" y="74" width="240" height="38" rx="8"/>
      <text class="d-t" x="160" y="90" text-anchor="middle">Lenders</text><text class="d-s" x="160" y="104" text-anchor="middle">a fixed amount of interest</text>
      <line class="d-line" x1="160" y1="112" x2="160" y2="130"/><polygon class="d-fill" points="160,140 154.5,129 165.5,129"/>
      <text class="d-l" x="174" y="130">whatever is left</text>
      <rect class="d-box d-key" x="40" y="142" width="240" height="38" rx="8"/>
      <text class="d-t" x="160" y="158" text-anchor="middle">Owners</text><text class="d-s" x="160" y="172" text-anchor="middle">a lot, nothing or a loss</text>
    </svg>
    <figcaption>Every year works the same way. Lenders are paid their fixed interest first, and owners get what remains.</figcaption>
  </figure>
  <div class="lab">
    <div class="setup">
      <div>Lenders bought bonds <b>$400,000</b>paying 6% a year, which is $24,000</div>
      <div>Owners bought stock <b>$600,000</b>with no promised payment</div>
    </div>
    <div class="presets" id="l1-presets">
      <button type="button" class="chip" data-profit="-40000">Bad year</button>
      <button type="button" class="chip" data-profit="24000">Thin year</button>
      <button type="button" class="chip" data-profit="96000">Good year</button>
      <button type="button" class="chip" data-profit="200000">Great year</button>
    </div>
    <div class="slider">
      <label for="l1-profit"><span>How did the year go?</span></label>
      <input type="range" id="l1-profit" min="-40000" max="200000" step="4000" value="96000">
    </div>
    <div class="sums">
      <div><span>Profit before paying lenders</span><b id="l1-sum-profit"></b></div>
      <div><span>Interest owed to lenders<small>6% of $400,000, the same every year</small></span><b>&minus;$24,000</b></div>
      <div class="total"><span>Left for owners</span><b id="l1-sum-left"></b></div>
    </div>
    <div class="bars">
      <h3>Return on the money each group put in</h3>
      <div class="plot" id="l1-plot">
        <div>
          <div class="bar-head"><span>Lenders (bondholders)</span><b id="l1-ret-lend"></b></div>
          <div class="track"><span class="bar gain" id="l1-bar-lend"></span></div>
        </div>
        <div>
          <div class="bar-head"><span>Owners (stockholders)</span><b id="l1-ret-own"></b></div>
          <div class="track"><span class="bar" id="l1-bar-own"></span></div>
        </div>
        <div class="axis" id="l1-axis"></div>
      </div>
    </div>
    <p class="aha" id="l1-aha-year"></p>
    <p class="small muted">Taxes are left out to keep the picture clear.</p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>Interest is a bill. The company owes it in good years and bad.</li>
    <li>Owners get what is left. That can be a lot, nothing, or a loss.</li>
    <li>This is why bonds are called fixed income, and why stocks carry more risk and more potential reward.</li>
  </ul>
</section>

<section class="block" aria-labelledby="l1-fail">
  <h2 id="l1-fail">If Brightside fails, who gets paid first</h2>
  <p>Years later Brightside has more kinds of investors, and it goes bankrupt. Everything it owns is sold, and the cash is handed out in a strict order. Each group is paid in full before the next group gets a dollar.</p>
  <div class="lab">
    <div class="slider">
      <label for="l1-cash"><span>Everything is sold for</span><output id="l1-cash-out" for="l1-cash"></output></label>
      <input type="range" id="l1-cash" min="0" max="1300000" step="25000" value="500000">
    </div>
    <ol class="tiers" id="l1-tiers"></ol>
    <p class="aha" id="l1-aha-fail"></p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>Creditors come before owners.</li>
    <li>Among bondholders, secured comes before unsecured, and unsecured before subordinated.</li>
    <li>Among owners, preferred comes before common.</li>
    <li>Common stockholders are last in line. That is the price of having no ceiling on the upside.</li>
  </ul>
</section>

<section class="block">
  <h2>Which deal fits the client</h2>
  <p>The choice between lending and owning starts with what the client needs the money to do.</p>
  <div class="clients">
    <div class="client"><span class="fit">Bonds</span><b>Wants set payments and a date for her money back</b>A bond promises both. In exchange she gives up the chance of a bigger gain.</div>
    <div class="client"><span class="fit">Stock</span><b>Wants her money to grow over many years</b>Owners share in the company&rsquo;s growth, with no ceiling. She accepts that nothing is promised.</div>
    <div class="client"><span class="fit">Some of each</span><b>Wants income now and growth later</b>Bonds supply the steady payments, and stock supplies the growth.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l1-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l1-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 4 (Equity Securities), Chapter 5 (Fundamentals of Debt) and Chapter 6 (Corporate Debt). The liquidation order here follows the one in the STC manual.</p>
    <p class="muted">Tracker topics: Equity securities; Corporate debt.</p>
    <p><a href="#lesson-2">Next: Lesson 2, Risk and return</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), el = F.el, usd = F.usd, pct = F.pct;

    /* Lab 1: one year */
    const LO = -15, HI = 35, pos = v => (v - LO) / (HI - LO) * 100;
    const plot = q('#l1-plot'), axis = q('#l1-axis');
    [-10, 0, 10, 20, 30].forEach(v => {
      plot.querySelectorAll('.track').forEach(tr => { const g = el('span', 'gridv' + (v === 0 ? ' zero' : '')); g.style.left = pos(v) + '%'; tr.prepend(g); });
      const t = el('span', '', (v > 0 ? '+' : v < 0 ? '\u2212' : '') + Math.abs(v) + '%'); t.style.left = pos(v) + '%'; axis.append(t);
    });
    function setBar(bar, r) {
      const v = Math.max(LO, Math.min(HI, r * 100));
      bar.className = 'bar ' + (v >= 0 ? 'gain' : 'loss');
      bar.style.left = (v >= 0 ? pos(0) : pos(v)) + '%';
      bar.style.width = Math.abs(v) / (HI - LO) * 100 + '%';
    }
    const profitEl = q('#l1-profit');
    function renderYear() {
      const y = M.year(+profitEl.value), left = q('#l1-sum-left');
      q('#l1-sum-profit').textContent = usd(y.profit);
      left.textContent = usd(y.left);
      left.className = y.left > 0 ? 'pos' : y.left < 0 ? 'neg' : '';
      q('#l1-ret-lend').textContent = pct(y.lenderReturn);
      q('#l1-ret-own').textContent = pct(y.ownerReturn);
      setBar(q('#l1-bar-lend'), y.lenderReturn);
      setBar(q('#l1-bar-own'), y.ownerReturn);
      q('#l1-aha-year').textContent =
        y.profit < 0 ? `The company lost ${usd(-y.profit)} and still owes lenders $24,000. Owners absorb all of it and end the year ${usd(-y.left)} down.`
        : y.left < 0 ? `Profit did not cover the interest. Lenders are still owed $24,000, so owners end the year ${usd(-y.left)} down.`
        : y.left === 0 ? 'Every dollar of profit went to lenders. Owners earned nothing.'
        : `Lenders got their $24,000. Owners keep the remaining ${usd(y.left)}, a ${pct(y.ownerReturn).replace('+', '')} return against the lenders\u2019 6.0%.`;
      root.querySelectorAll('#l1-presets .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.profit === y.profit));
    }
    profitEl.addEventListener('input', renderYear);
    q('#l1-presets').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { profitEl.value = c.dataset.profit; renderYear(); } });

    /* Lab 2: who gets paid first */
    const cashEl = q('#l1-cash'), SCALE = 600000;
    const lower = s => s.charAt(0).toLowerCase() + s.slice(1);
    function renderFail() {
      const cash = +cashEl.value, rows = M.liquidate(cash);
      q('#l1-cash-out').textContent = usd(cash);
      const list = q('#l1-tiers'); list.textContent = '';
      rows.forEach((t, i) => {
        const li = el('li', 'tier' + (t.kind === 'owner' && rows[i - 1].kind === 'lender' ? ' owners-start' : ''));
        li.append(el('span', 'rank', String(i + 1)));
        const main = el('div'), head = el('div', 'tier-head');
        head.append(el('span', 'tier-name', t.name));
        const base = t.claim === null ? t.invested : t.claim, share = t.paid / base;
        const state = t.claim === null ? (t.paid > 0 ? 'part' : 'none') : t.paid === t.claim ? 'full' : t.paid > 0 ? 'part' : 'none';
        const label = t.claim === null ? (t.paid > 0 ? `Gets ${usd(t.paid)}` : '\u2715 Gets nothing')
          : state === 'full' ? '\u2713 Paid in full' : state === 'part' ? `Paid ${Math.round(share * 100)}%` : '\u2715 Gets nothing';
        head.append(el('span', 'pill ' + state, label));
        main.append(head, el('div', 'tier-note', t.note));
        const track = el('div', 'tier-track'); track.style.width = Math.max(3, base / SCALE * 100) + '%';
        const fill = el('span', 'tier-fill'); fill.style.width = Math.min(1, share) * 100 + '%'; track.append(fill);
        main.append(track, el('div', 'tier-amt', t.claim === null ? `${usd(t.paid)} back on $600,000 invested` : `${usd(t.paid)} of ${usd(t.claim)} owed`));
        li.append(main); list.append(li);
      });
      const fixed = rows.slice(0, -1), common = rows[rows.length - 1], k = fixed.findIndex(t => t.paid < t.claim);
      q('#l1-aha-fail').textContent =
        cash === 0 ? 'There is nothing to hand out. Every group gets nothing.'
        : k === -1 ? (common.paid > 0
            ? `Every creditor and the preferred stockholders are paid in full. Common stockholders get the remaining ${usd(common.paid)}, which is ${Math.round(common.paid / common.invested * 100)}% of what they put in.`
            : 'Every creditor and the preferred stockholders are paid in full. Nothing is left for common stockholders.')
        : fixed[k].paid > 0 ? `${k === 0 ? '' : 'Everyone above them is paid in full. '}${fixed[k].name} get ${Math.round(fixed[k].paid / fixed[k].claim * 100)} cents on the dollar. Everyone below gets nothing.`
        : `The cash runs out after ${lower(fixed[k - 1].name)}. ${fixed[k].name} and everyone below get nothing.`;
    }
    cashEl.addEventListener('input', renderFail);

    F.glossary(q('#l1-gloss'), [
      ['Issuer', 'The company or government that sells a security to raise money.'],
      ['Security', 'An investment you can buy and sell, such as a stock or a bond.'],
      ['Bond', 'A loan from an investor to an issuer. The issuer pays interest and returns the loan on a set date.'],
      ['Par value (principal)', 'The amount a bond pays back at the end. For most bonds it is $1,000.'],
      ['Coupon', 'A bond\u2019s stated yearly interest rate. A 6% coupon on a $1,000 bond pays $60 a year.'],
      ['Maturity', 'The date a bond\u2019s principal is paid back.'],
      ['Stock (equity)', 'A share of ownership in a company.'],
      ['Dividend', 'A payment of profits to stockholders. The board of directors decides whether to pay one.'],
      ['Creditor', 'Someone the company owes money to. Bondholders are creditors.'],
      ['Debenture', 'A bond backed only by the issuer\u2019s promise to pay, with no specific property behind it.'],
      ['Preferred stock', 'Stock that pays a fixed dividend and ranks ahead of common stock, usually without a vote.'],
      ['Primary market', 'Where a security is first sold and the issuer receives the money.'],
      ['Secondary market', 'Where investors trade securities with each other.']
    ]);

    F.quiz(q('#l1-quiz'), [
      { topic: 'interest is a debt', q: 'Brightside has a terrible year and earns no profit. Who is it still legally required to pay?',
        opts: ['Common stockholders', 'Preferred stockholders', 'Bondholders', 'No one, because there is no profit'], a: 2,
        why: 'Interest is a debt. The company owes it whether or not it made money. Dividends, common or preferred, are paid only when the board declares them.' },
      { topic: 'what a bond promises', q: 'A client wants a set payment every six months and her money back in ten years. Which fits best?',
        opts: ['Common stock', 'Preferred stock', 'A bond', 'Any of these'], a: 2,
        why: 'Only a bond promises both scheduled interest and the return of principal at maturity. Preferred stock pays a fixed dividend, but it has no maturity date and the dividend is not a debt.' },
      { topic: 'who gains from growth', q: 'Brightside\u2019s profit triples. Which group gains the most?',
        opts: ['Bondholders, because their interest rises with profit', 'Common stockholders, because they own what is left after interest', 'Both groups gain equally', 'Debenture holders'], a: 1,
        why: 'Bond interest is fixed, so the extra profit flows to the owners.' },
      { topic: 'liquidation order', q: 'Brightside is liquidated. Which order of payment is correct?',
        opts: ['Common stock, preferred stock, debentures, secured bonds', 'Secured bonds, debentures, preferred stock, common stock', 'Debentures, secured bonds, common stock, preferred stock', 'Preferred stock, secured bonds, debentures, common stock'], a: 1,
        why: 'Creditors before owners. Secured before unsecured. Preferred before common.' },
      { topic: 'secondary market trades', q: 'A client buys 100 shares of Brightside on the stock exchange from another investor. How much of her money goes to Brightside?',
        opts: ['All of it', 'Half of it', 'None of it', 'Only the commission'], a: 2,
        why: 'This is a secondary market trade between two investors. Brightside received its money when it first sold the shares in the primary market.' },
      { topic: 'bondholders are creditors', q: 'Which statement about a bondholder is true?',
        opts: ['She owns part of the company', 'She is a creditor of the company', 'She votes for the board of directors', 'Her payment depends on the board declaring it'], a: 1,
        why: 'A bondholder has lent money to the company. She is owed interest and principal, and she has no ownership or vote.' }
    ]);

    renderYear(); renderFail();
  }
});
