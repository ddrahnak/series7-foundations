/* Lesson 2: Risk and return */
Foundations.register({
  id: 'lesson-2', n: 2,

  math: {
    MARKET: 15, COMPANY: 30,
    // Typical yearly swing of a portfolio of n equally weighted stocks, in percent.
    // Market risk is shared by every stock, so it stays. Company risk averages out as n grows.
    swing(n) { return Math.sqrt(15 * 15 + (30 * 30) / n); },
    // What an amount paid in the future buys in today's dollars
    buyingPower(amount, inflationPct, years) { return amount / Math.pow(1 + inflationPct / 100, years); }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 2 of 9 \u00b7 about 15 minutes</p>
  <h1>Risk and return</h1>
  <p class="lede">More risk means a chance of bigger gains and bigger losses. You can shrink part of that risk, but not all of it, by diversifying: not putting everything in one place.</p>
</header>

<section class="block">
  <h2>More upside comes with more downside</h2>
  <p>Each bar shows how far one year&rsquo;s result can swing for that kind of investment. The safest is at the bottom, and each step up widens the bar in both directions.</p>
  <figure class="fig">
    <div class="ladder" id="l2-ladder" role="img" aria-label="Six kinds of investment from Treasury bills at the bottom to options at the top. The range of possible one-year results widens at each step up, on both the loss side and the gain side."></div>
    <figcaption>The risk ladder. You cannot reach for the wide gain side of a bar without accepting its loss side too. Widths are illustrative, not measurements.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Risk has more than one cause</h2>
  <p>The exam expects you to match what went wrong to the name of the risk. Read each card as cause first, then name.</p>
  <ul class="causes" id="l2-causes"></ul>
</section>

<section class="block">
  <h2>What spreading your money does (Diversification)</h2>
  <p>Some risk belongs to one company. Some belongs to the whole market. Drag the slider to hold more stocks and see which kind goes away.</p>
  <div class="lab">
    <div class="slider">
      <label for="l2-n"><span>Number of different stocks held</span><output id="l2-n-out" for="l2-n"></output></label>
      <input type="range" id="l2-n" min="1" max="30" step="1" value="1">
    </div>
    <figure class="fig">
      <div id="l2-chart"></div>
      <ul class="keyline">
        <li><span class="dot m20"></span>Your portfolio</li>
        <li><span class="sw" style="background:var(--accent);opacity:.3"></span>Market risk, which stays</li>
      </ul>
    </figure>
    <div class="sums">
      <div><span>Typical swing in a year</span><b id="l2-total"></b></div>
      <div><span>From the market as a whole<small>the same however many stocks you hold</small></span><b>&plusmn;15.0%</b></div>
      <div class="total"><span>Added by company risk</span><b id="l2-extra"></b></div>
    </div>
    <p class="aha" id="l2-aha"></p>
    <p class="small muted">Illustrative numbers, chosen to show the shape.</p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>Company risk falls fast with the first few stocks, then barely moves.</li>
    <li>Market risk is the floor. Diversifying cannot remove it.</li>
    <li>The exam calls company risk nonsystematic and market risk systematic.</li>
  </ul>
</section>

<section class="block">
  <h2>The quiet risk in a fixed payment (Inflation risk)</h2>
  <p>A bond that pays $50 a year pays exactly $50 every year. Drag the slider to see what that $50 buys later.</p>
  <div class="lab">
    <div class="presets" id="l2-years">
      <button type="button" class="chip" data-years="10">In 10 years</button>
      <button type="button" class="chip" data-years="20">In 20 years</button>
      <button type="button" class="chip" data-years="30">In 30 years</button>
    </div>
    <div class="slider">
      <label for="l2-infl"><span>Inflation each year</span><output id="l2-infl-out" for="l2-infl"></output></label>
      <input type="range" id="l2-infl" min="0" max="8" step="0.5" value="3">
    </div>
    <div class="bars">
      <div>
        <div class="bar-head"><span>The interest check</span><b>$50.00</b></div>
        <div class="meter"><span style="width:100%;background:var(--ink)"></span></div>
      </div>
      <div>
        <div class="bar-head"><span>What it buys, in today&rsquo;s dollars</span><b id="l2-buys"></b></div>
        <div class="meter"><span id="l2-buys-bar"></span></div>
      </div>
    </div>
    <p class="aha" id="l2-infl-aha"></p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>The payment never changed. Prices did. That is inflation risk, also called purchasing power risk.</li>
    <li>It hurts most where payments are fixed for a long time, such as long-term bonds.</li>
    <li>Stocks are the usual defense, because company profits and dividends can grow.</li>
  </ul>
</section>

<section class="block">
  <h2>Matching risk to the client</h2>
  <p>How much risk suits someone depends on when they need the money and how they would cope with a bad year.</p>
  <div class="clients">
    <div class="client"><span class="fit">Low on the ladder</span><b>Needs a down payment in 18 months</b>There is no time to recover from a drop, so safety of principal comes first.</div>
    <div class="client"><span class="fit">Middle of the ladder</span><b>Retired and living on the income</b>Needs steady payments, but twenty or more years of inflation means some growth too.</div>
    <div class="client"><span class="fit">Higher on the ladder</span><b>Age 30, saving for retirement</b>Decades to ride out bad years, so growth matters more than stability.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l2-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l2-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 14 (Investment Risks, Returns and Disclosures) and Chapter 1 (Building an Investor Profile).</p>
    <p class="muted">Tracker topics: Suitability and recommendations; Economics and securities analysis.</p>
    <p><a href="#lesson-3">Next: Lesson 3, Interest rates and bond prices</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), el = F.el;
    const pm = v => '\u00b1' + v.toFixed(1) + '%';

    /* The risk ladder: riskiest at the top */
    const LADDER = [
      ['Options you buy', -100, 150], ['Common stock', -50, 70], ['High-yield bonds', -28, 36],
      ['Investment-grade corporate bonds', -12, 18], ['Treasury bonds', -9, 13], ['Treasury bills', 0, 5]
    ];
    const LO = -100, HI = 150, pos = v => (v - LO) / (HI - LO) * 100;
    const ladder = q('#l2-ladder');
    // Say what the two sides mean before the first bar: loss to the left of the center line, gain to the right
    const top = el('div', 'ladder-head'), loss = el('span', '', 'Loss'), same = el('span', 'mid', 'no change'), gain = el('span', '', 'Gain');
    loss.style.left = pos(0) / 2 + '%'; same.style.left = pos(0) + '%'; gain.style.left = (pos(0) + 100) / 2 + '%';
    top.append(loss, same, gain); ladder.append(top);
    LADDER.forEach(([name, lo, hi], i) => {
      const row = el('div'), head = el('div', 'bar-head'), track = el('div', 'track');
      head.append(el('span', '', name));
      if (i === 0) head.append(el('span', 'group-label', 'Highest risk'));
      if (i === LADDER.length - 1) head.append(el('span', 'group-label', 'Lowest risk'));
      const zero = el('span', 'gridv zero'); zero.style.left = pos(0) + '%'; track.append(zero);
      if (lo < 0) { const b = el('span', 'bar loss'); b.style.left = pos(lo) + '%'; b.style.width = (pos(0) - pos(lo)) + '%'; track.append(b); }
      const g = el('span', 'bar gain'); g.style.left = pos(0) + '%'; g.style.width = (pos(hi) - pos(0)) + '%'; track.append(g);
      row.append(head, track); ladder.append(row);
    });

    /* Causes and their names */
    [
      ['When interest rates rise', 'Interest rate risk', 'Bond prices fall. Long-term bonds fall the most.'],
      ['When the issuer cannot pay', 'Credit risk (default risk)', 'Interest or principal is missed. Highest in low-rated bonds.'],
      ['When prices rise year after year', 'Inflation risk (purchasing power risk)', 'A fixed payment buys less. Worst for long-term bonds.'],
      ['When the whole market drops', 'Market risk (systematic risk)', 'Nearly every stock falls together. Diversifying does not remove it.'],
      ['When one company stumbles', 'Business risk (nonsystematic risk)', 'One stock or industry is hit. Diversifying shrinks it.'],
      ['When you cannot sell quickly', 'Liquidity risk (marketability risk)', 'No buyer at a fair price. Common in thinly traded securities.'],
      ['When rates fall and money comes back', 'Reinvestment risk', 'Interest and maturing principal are reinvested at lower rates.'],
      ['When the issuer repays early', 'Call risk', 'Bonds are usually called after rates fall, so you reinvest for less.']
    ].forEach(([cause, name, hit]) => {
      const li = el('li'); li.append(el('span', 'cause-if', cause), el('span', 'cause-name', name), el('span', 'cause-hit', hit)); q('#l2-causes').append(li);
    });

    /* Diversification */
    const nEl = q('#l2-n'), W = 340, H = 190, X = n => 40 + (n - 1) / 29 * 288, Y = v => 150 - v / 36 * 132;
    function drawDiversify() {
      const n = +nEl.value, total = M.swing(n), extra = total - M.MARKET;
      let pts = ''; for (let i = 1; i <= 30; i++) pts += X(i).toFixed(1) + ',' + Y(M.swing(i)).toFixed(1) + ' ';
      const f = v => v.toFixed(1);
      q('#l2-chart').innerHTML =
        `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Typical yearly swing falls from about 34 percent with one stock toward a floor of 15 percent as more stocks are added. With ${n} stocks it is about ${total.toFixed(1)} percent.">` +
        `<text class="d-s" x="40" y="11">Typical swing in a year</text>` +
        `<rect class="d-band" x="40" y="${f(Y(15))}" width="288" height="${f(150 - Y(15))}"/>` +
        `<line class="d-axis" x1="40" y1="18" x2="40" y2="150"/><line class="d-axis" x1="40" y1="150" x2="330" y2="150"/>` +
        `<line class="d-axis" x1="40" y1="${f(Y(15))}" x2="328" y2="${f(Y(15))}"/>` +
        `<text class="d-s" x="34" y="${f(Y(15) + 4)}" text-anchor="end">15%</text><text class="d-s" x="34" y="${f(Y(30) + 4)}" text-anchor="end">30%</text><text class="d-s" x="34" y="154" text-anchor="end">0</text>` +
        `<text class="d-l" x="322" y="${f(Y(6))}" text-anchor="end">Market risk stays</text>` +
        `<polyline class="d-line" points="${pts.trim()}"/>` +
        `<line class="d-ghost" x1="${f(X(n))}" y1="${f(Y(total) + 8)}" x2="${f(X(n))}" y2="150"/>` +
        `<circle class="d-dot" cx="${f(X(n))}" cy="${f(Y(total))}" r="6.5"/>` +
        [1, 10, 20, 30].map(t => `<text class="d-s" x="${f(X(t))}" y="166" text-anchor="middle">${t}</text>`).join('') +
        `<text class="d-s" x="184" y="184" text-anchor="middle">Number of different stocks held</text></svg>`;
      q('#l2-n-out').textContent = n;
      q('#l2-total').textContent = pm(total);
      q('#l2-extra').textContent = pm(extra);
      q('#l2-aha').textContent =
        n === 1 ? `One stock: a typical year swings about ${pm(total)}. More than half of that comes from the single company.`
        : n < 10 ? `With ${n} stocks, company risk has already dropped to about ${pm(extra)} on top of the market\u2019s \u00b115%.`
        : n < 20 ? `With ${n} stocks, most of the company risk is gone. Only about ${pm(extra)} of it is left.`
        : `With ${n} stocks, adding more barely changes anything. What is left is market risk, and diversifying cannot remove it.`;
    }
    nEl.addEventListener('input', drawDiversify);

    /* Inflation */
    const inflEl = q('#l2-infl'); let years = 20;
    function drawInflation() {
      const i = +inflEl.value, buys = M.buyingPower(50, i, years);
      q('#l2-infl-out').textContent = i.toFixed(1) + '%';
      q('#l2-buys').textContent = '$' + buys.toFixed(2);
      q('#l2-buys-bar').style.width = (buys / 50 * 100) + '%';
      q('#l2-infl-aha').textContent = i === 0
        ? 'With no inflation, the $50 buys the same amount forever.'
        : `At ${i.toFixed(1)}% inflation, the same $50 check buys only what $${buys.toFixed(2)} buys today after ${years} years. It has lost ${Math.round((1 - buys / 50) * 100)}% of its buying power.`;
      root.querySelectorAll('#l2-years .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.years === years));
    }
    inflEl.addEventListener('input', drawInflation);
    q('#l2-years').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { years = +c.dataset.years; drawInflation(); } });

    F.glossary(q('#l2-gloss'), [
      ['Risk', 'The chance that an investment turns out differently from what you expected, including losing money.'],
      ['Return', 'What an investment earns: income such as interest or dividends, plus any change in price.'],
      ['Volatility', 'How widely an investment\u2019s price swings up and down.'],
      ['Diversification', 'Spreading money across many investments so one bad result matters less.'],
      ['Systematic risk', 'Risk that hits the whole market at once. Also called market risk. Diversifying does not remove it.'],
      ['Nonsystematic risk', 'Risk tied to one company or industry. Also called business risk. Diversifying shrinks it.'],
      ['Interest rate risk', 'The risk that rising interest rates push bond prices down.'],
      ['Credit risk', 'The risk that an issuer fails to pay interest or principal. Also called default risk.'],
      ['Inflation risk', 'The risk that rising prices shrink what your money buys. Also called purchasing power risk.'],
      ['Liquidity risk', 'The risk that you cannot sell quickly at a fair price. Also called marketability risk.'],
      ['Reinvestment risk', 'The risk that money coming back to you can only be reinvested at lower rates.'],
      ['Call risk', 'The risk that an issuer repays a bond early, usually after rates have fallen.'],
      ['Risk tolerance', 'How much loss a client can afford and can live with.'],
      ['Time horizon', 'How long until the client needs the money.']
    ]);

    F.quiz(q('#l2-quiz'), [
      { topic: 'diversification and business risk', q: 'A client has all of her savings in one company\u2019s stock. Which risk falls the most if she spreads the money across 20 companies?',
        opts: ['Market risk', 'Business risk', 'Inflation risk', 'Interest rate risk'], a: 1,
        why: 'Business risk, also called nonsystematic risk, belongs to a single company, so owning many companies averages it out.' },
      { topic: 'systematic risk', q: 'Which risk remains even in a portfolio of 500 different stocks?',
        opts: ['Business risk', 'Systematic risk', 'Call risk', 'The credit risk of one issuer'], a: 1,
        why: 'Systematic risk, or market risk, affects all stocks together. Diversifying across stocks cannot remove it.' },
      { topic: 'inflation risk', q: 'A retiree plans to live for 25 years on the fixed interest from long-term bonds. What is the biggest long-run threat to that plan?',
        opts: ['Business risk', 'Liquidity risk', 'Purchasing power risk', 'Call risk'], a: 2,
        why: 'The payments stay the same while prices rise, so each check buys less. That is inflation risk, also called purchasing power risk.' },
      { topic: 'reinvestment risk', q: 'Interest rates have fallen. A client\u2019s bonds mature and she can only buy new ones that pay less. Which risk is this?',
        opts: ['Reinvestment risk', 'Credit risk', 'Market risk', 'Liquidity risk'], a: 0,
        why: 'Her money came back when rates were low, so it earns less when reinvested. That is reinvestment risk.' },
      { topic: 'ranking investments by risk', q: 'Which list runs from lowest risk to highest risk?',
        opts: ['Common stock, corporate bond, Treasury bill', 'Treasury bill, common stock, corporate bond', 'Treasury bill, corporate bond, common stock', 'Corporate bond, Treasury bill, common stock'], a: 2,
        why: 'Treasury bills sit at the bottom of the ladder, corporate bonds in the middle, and common stock above both.' },
      { topic: 'short time horizon', q: 'A client needs her money in 18 months for a house down payment. Which is the most suitable?',
        opts: ['Small-company stocks', 'Call options', 'Treasury bills', 'Long-term high-yield bonds'], a: 2,
        why: 'With a short time horizon there is no time to recover from a drop, so safety of principal matters most.' }
    ]);

    drawDiversify(); drawInflation();
  }
});
