/* Lesson 9: Matching investments to people */
Foundations.register({
  id: 'lesson-9', n: 9,

  math: {
    // A made-up rule for the lab. The most stock each comfort level accepts, in percent.
    CAPS: { low: 30, medium: 60, high: 90 },
    // The most stock the time left allows, in percent: none within 2 years, then 8 points for each year after
    timeCap(years) { return Math.max(0, Math.min(100, (years - 2) * 8)); },
    // The mix for money needed in this many years, at this comfort level. The three parts add to 100.
    mix(years, tolerance) {
      const stocks = Math.min(this.CAPS[tolerance], this.timeCap(years));
      const cash = years <= 2 ? 60 : years <= 5 ? 20 : 5;
      return { stocks, bonds: 100 - stocks - cash, cash };
    },
    // Which of the two sets the limit on stock: 'time', 'tolerance' or 'both'
    limitedBy(years, tolerance) {
      const t = this.timeCap(years), c = this.CAPS[tolerance];
      return t < c ? 'time' : c < t ? 'tolerance' : 'both';
    },
    // A gain on something held more than 12 months is long-term
    gainType(monthsHeld) { return monthsHeld > 12 ? 'long' : 'short'; }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 9 of 9 \u00b7 about 15 minutes</p>
  <h1>Matching investments to people</h1>
  <p class="lede">A recommendation starts with the person, not the product. Her goal, her time, her comfort with risk and her taxes narrow the choices, and everything in the first eight lessons is the menu she chooses from.</p>
</header>

<section class="block">
  <h2>Know the customer first</h2>
  <p>Before recommending anything, a representative has to learn who the customer is. These nine facts make up her investment profile.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 112" role="img" aria-label="The nine facts in a customer's investment profile: age, other investments, financial situation, tax status, investment objectives, investment experience, time horizon, liquidity needs and risk tolerance.">
      <rect class="d-box" x="4" y="4" width="108" height="30" rx="5"/><text class="d-l" x="58" y="23" text-anchor="middle">Age</text>
      <rect class="d-box" x="116" y="4" width="108" height="30" rx="5"/><text class="d-l" x="170" y="23" text-anchor="middle">Other investments</text>
      <rect class="d-box" x="228" y="4" width="108" height="30" rx="5"/><text class="d-l" x="282" y="23" text-anchor="middle">Financial situation</text>
      <rect class="d-box d-key" x="4" y="40" width="108" height="30" rx="5"/><text class="d-t" x="58" y="59" text-anchor="middle">Tax status</text>
      <rect class="d-box d-key" x="116" y="40" width="108" height="30" rx="5"/><text class="d-t" x="170" y="59" text-anchor="middle">Objectives</text>
      <rect class="d-box" x="228" y="40" width="108" height="30" rx="5"/><text class="d-l" x="282" y="59" text-anchor="middle">Experience</text>
      <rect class="d-box d-key" x="4" y="76" width="108" height="30" rx="5"/><text class="d-t" x="58" y="95" text-anchor="middle">Time horizon</text>
      <rect class="d-box" x="116" y="76" width="108" height="30" rx="5"/><text class="d-l" x="170" y="95" text-anchor="middle">Liquidity needs</text>
      <rect class="d-box d-key" x="228" y="76" width="108" height="30" rx="5"/><text class="d-t" x="282" y="95" text-anchor="middle">Risk tolerance</text>
    </svg>
    <figcaption>This lesson spends most of its time on the four in bold: what she wants the money to do, when she needs it, how much risk she can live with and how she is taxed. Liquidity needs means how quickly she may need cash.</figcaption>
  </figure>
  <ul class="notice">
    <li>A firm must make a real effort to learn the essential facts about every customer. This is the know-your-customer rule.</li>
    <li>If a customer will not answer a question, the representative may not guess the answer. She has to decide whether she knows enough to recommend anything.</li>
  </ul>
</section>

<section class="block">
  <h2>What is the money for?</h2>
  <p>An investment objective is the job the money has to do. Each step up this ladder accepts more risk for the chance of a higher return.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 212" role="img" aria-label="A ladder of five investment objectives, from least risk to most. Preservation of capital: Treasury bills and insured deposits. Income: bonds and preferred stock. Growth and income: dividend-paying stocks. Growth: common stock and stock funds. Speculation: options and high-yield bonds.">
      <text class="d-t" x="4" y="13">Preservation of capital</text>
      <rect class="d-bar" x="4" y="18" width="60" height="8" rx="2"/>
      <text class="d-s" x="4" y="39">Treasury bills, insured deposits</text>
      <text class="d-t" x="4" y="55">Income</text>
      <rect class="d-bar" x="4" y="60" width="120" height="8" rx="2"/>
      <text class="d-s" x="4" y="81">Bonds, preferred stock</text>
      <text class="d-t" x="4" y="97">Growth and income</text>
      <rect class="d-bar" x="4" y="102" width="180" height="8" rx="2"/>
      <text class="d-s" x="4" y="123">Dividend-paying stocks</text>
      <text class="d-t" x="4" y="139">Growth</text>
      <rect class="d-bar" x="4" y="144" width="240" height="8" rx="2"/>
      <text class="d-s" x="4" y="165">Common stock, stock funds</text>
      <text class="d-t" x="4" y="181">Speculation</text>
      <rect class="d-bar ink" x="4" y="186" width="300" height="8" rx="2"/>
      <text class="d-s" x="4" y="207">Options, high-yield bonds</text>
    </svg>
    <figcaption>A longer bar means more risk. Preservation of capital means not losing what she has. Growth means a rising price, also called capital appreciation. Speculation means taking a large risk for a large possible gain.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>When does she need it?</h2>
  <p>Time horizon is how long until the money is needed. The shorter it is, the less risk the money can take, because there is no time to wait out a fall.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 104" role="img" aria-label="What suits each time horizon. Under 3 years: cash, Treasury bills and short-term bonds, to keep the money safe. 3 to 10 years: bonds with some stock, a mix. Over 10 years: mostly stocks, because there is time to recover from a fall.">
      <rect class="d-box" x="4" y="4" width="106" height="96" rx="6"/>
      <text class="d-t" x="57" y="24" text-anchor="middle">Under 3 years</text>
      <text class="d-s" x="57" y="46" text-anchor="middle">Cash, T-bills,</text>
      <text class="d-s" x="57" y="62" text-anchor="middle">short-term bonds</text>
      <text class="d-l" x="57" y="86" text-anchor="middle">Keep it safe</text>
      <rect class="d-box" x="117" y="4" width="106" height="96" rx="6"/>
      <text class="d-t" x="170" y="24" text-anchor="middle">3 to 10 years</text>
      <text class="d-s" x="170" y="46" text-anchor="middle">Bonds, with</text>
      <text class="d-s" x="170" y="62" text-anchor="middle">some stock</text>
      <text class="d-l" x="170" y="86" text-anchor="middle">A mix</text>
      <rect class="d-box d-key" x="230" y="4" width="106" height="96" rx="6"/>
      <text class="d-t" x="283" y="24" text-anchor="middle">Over 10 years</text>
      <text class="d-s" x="283" y="46" text-anchor="middle">Mostly stocks</text>
      <text class="d-s" x="283" y="62" text-anchor="middle">and stock funds</text>
      <text class="d-l" x="283" y="86" text-anchor="middle">Time to recover</text>
    </svg>
    <figcaption>These year marks are a rough guide, not a rule. The idea is what matters: money needed soon belongs in things that hold their value.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Time and comfort, together</h2>
  <p>Two things limit how much stock a client should hold: the time she has, and the risk she can live with. Set both and see which one is the limit.</p>
  <div class="lab">
    <div>
      <p class="group-label">Her risk tolerance</p>
      <div class="presets" id="l9-tol">
        <button type="button" class="chip" data-tol="low">Low</button>
        <button type="button" class="chip" data-tol="medium">Medium</button>
        <button type="button" class="chip" data-tol="high">High</button>
      </div>
    </div>
    <div class="slider">
      <label for="l9-years"><span>Years until she needs the money</span><output id="l9-years-out" for="l9-years"></output></label>
      <input type="range" id="l9-years" min="1" max="30" step="1" value="4">
    </div>
    <div class="bars">
      <h3>A mix that fits</h3>
      <div><div class="bar-head"><span>Stocks</span><b id="l9-stk"></b></div><div class="track"><span class="bar plain" id="l9-stk-bar" style="left:0"></span></div></div>
      <div><div class="bar-head"><span>Bonds</span><b id="l9-bnd"></b></div><div class="track"><span class="bar ink" id="l9-bnd-bar" style="left:0"></span></div></div>
      <div><div class="bar-head"><span>Cash and Treasury bills</span><b id="l9-csh"></b></div><div class="track"><span class="bar ink" id="l9-csh-bar" style="left:0"></span></div></div>
    </div>
    <div class="results">
      <div class="result"><span class="result-l">Time allows</span><span class="result-v" id="l9-tcap"></span><span class="result-s">in stocks, at most</span></div>
      <div class="result"><span class="result-l">Comfort allows</span><span class="result-v" id="l9-ccap"></span><span class="result-s">in stocks, at most</span></div>
    </div>
    <p class="aha" id="l9-aha"></p>
    <p class="muted">The rule behind this mix is made up to show the idea. Firms use their own methods, and the exam does not test a formula.</p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>The lower of the two limits wins. A bold client with one year gets a safe mix. A cautious client with thirty years still gets a cautious one.</li>
    <li>What she says she can stomach and what she can afford to lose are different things. A recommendation has to respect both.</li>
    <li>Spreading money across stocks, bonds and cash is called asset allocation.</li>
    <li>On the exam, read the client&rsquo;s facts first. The right answer is the one that fits her, not the one with the highest return.</li>
  </ul>
</section>

<section class="block">
  <h2>What taxes do to the choice</h2>
  <p>Two investments with the same return can leave different amounts after tax. It depends on what kind of return it is and how long she held the investment.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 172" role="img" aria-label="How investment returns are taxed by the federal government. Bond and bank interest: ordinary income rates. Municipal bond interest: no federal tax. Qualified dividends: lower rates. A gain on something held over one year: lower rates. A gain on something held one year or less: ordinary income rates.">
      <text class="d-l" x="4" y="23">Bond and bank interest</text>
      <rect class="d-ghost" x="170" y="4" width="166" height="30" rx="5"/><text class="d-l" x="253" y="23" text-anchor="middle">Ordinary income rates</text>
      <text class="d-l" x="4" y="57">Municipal bond interest</text>
      <rect class="d-box d-key" x="170" y="38" width="166" height="30" rx="5"/><text class="d-t" x="253" y="57" text-anchor="middle">No federal tax</text>
      <text class="d-l" x="4" y="91">Qualified dividends</text>
      <rect class="d-box d-key" x="170" y="72" width="166" height="30" rx="5"/><text class="d-t" x="253" y="91" text-anchor="middle">Lower rates</text>
      <text class="d-l" x="4" y="125">Gain, held over 1 year</text>
      <rect class="d-box d-key" x="170" y="106" width="166" height="30" rx="5"/><text class="d-t" x="253" y="125" text-anchor="middle">Lower rates</text>
      <text class="d-l" x="4" y="159">Gain, held 1 year or less</text>
      <rect class="d-ghost" x="170" y="140" width="166" height="30" rx="5"/><text class="d-l" x="253" y="159" text-anchor="middle">Ordinary income rates</text>
    </svg>
    <figcaption>A capital gain is the profit from selling something for more than it cost. Held for more than one year, the gain is long-term and taxed at lower rates. Held one year or less, it is short-term and taxed like her pay.</figcaption>
  </figure>
  <ul class="notice">
    <li>Losses offset gains. If losses are bigger, up to $3,000 of the extra can reduce her other income each year, and the rest carries forward.</li>
    <li>In a traditional IRA, contributions may be deductible and tax waits until money comes out. In a Roth IRA there is no deduction, but qualified withdrawals are tax-free.</li>
    <li>Tax-free investments such as municipal bonds belong in a taxable account. Inside an IRA their tax break is wasted.</li>
    <li>A higher tax rate makes tax-free and tax-deferred choices more valuable.</li>
  </ul>
</section>

<section class="block">
  <h2>Her interest comes first</h2>
  <p>When a representative recommends something to an ordinary investor, a federal rule called Regulation Best Interest applies. The recommendation must be in her best interest, and the firm may not put its own interest ahead of hers.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 112" role="img" aria-label="The four duties under Regulation Best Interest. Disclosure: tell her the costs and conflicts. Care: know the product and the client. Conflict of interest: find and manage conflicts. Compliance: keep written firm procedures.">
      <rect class="d-box" x="4" y="4" width="162" height="50" rx="6"/>
      <text class="d-t" x="85" y="24" text-anchor="middle">Disclosure</text>
      <text class="d-s" x="85" y="42" text-anchor="middle">Tell her costs and conflicts</text>
      <rect class="d-box d-key" x="174" y="4" width="162" height="50" rx="6"/>
      <text class="d-t" x="255" y="24" text-anchor="middle">Care</text>
      <text class="d-s" x="255" y="42" text-anchor="middle">Know the product and client</text>
      <rect class="d-box" x="4" y="58" width="162" height="50" rx="6"/>
      <text class="d-t" x="85" y="78" text-anchor="middle">Conflict of interest</text>
      <text class="d-s" x="85" y="96" text-anchor="middle">Find and manage conflicts</text>
      <rect class="d-box" x="174" y="58" width="162" height="50" rx="6"/>
      <text class="d-t" x="255" y="78" text-anchor="middle">Compliance</text>
      <text class="d-s" x="255" y="96" text-anchor="middle">Written firm procedures</text>
    </svg>
    <figcaption>The care duty is the heart of this lesson: understand the investment, understand the customer, and have a sound reason to believe the one fits the other. A conflict of interest is anything that could tempt the firm to favor itself, such as a higher sales charge.</figcaption>
  </figure>
  <ul class="notice">
    <li>Best interest does not mean the cheapest product or the highest return. It means the recommendation fits her and is not made for the firm&rsquo;s benefit.</li>
    <li>For customers the regulation does not cover, such as large institutions, FINRA&rsquo;s suitability rule applies instead. It asks three things: does the investment suit anyone, does it suit this customer, and is the amount of trading reasonable.</li>
    <li>Trading a customer&rsquo;s account too often to earn commissions is called churning, and it is a violation.</li>
  </ul>
</section>

<section class="block">
  <h2>Three people, three answers</h2>
  <p>The same menu gives a different answer for each person.</p>
  <div class="clients">
    <div class="client"><span class="fit">Treasuries and high-grade bonds</span><b>Retired, needs income, cannot afford losses</b>Her objective is income with safety. Steady interest from strong borrowers fits, and speculation does not.</div>
    <div class="client"><span class="fit">Stock funds</span><b>Thirty years from retirement, comfortable with swings</b>Her objective is growth. She has the time to ride out bad years, so most of her money can be in stocks.</div>
    <div class="client"><span class="fit">Treasury bills or short-term bonds</span><b>Needs the money in 18 months for a home</b>Time is the limit. Whatever her comfort with risk, this money has to be there when she needs it.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l9-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l9-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 1 (Building an Investor Profile), Chapter 2 (Customer Accounts) and Chapter 14 (Investment Risks, Returns and Disclosures).</p>
    <p class="muted">Tracker topics: Suitability and recommendations; Taxation.</p>
    <p class="muted">Not covered here: the kinds of customer account, retirement plan rules and limits, education accounts, and the wash sale rule. Chapters 1 and 2 teach them.</p>
    <p class="muted">This is the last lesson in the course.</p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel);
    const yearsEl = q('#l9-years');
    let tol = 'high';
    const yrs = n => n === 1 ? '1 year' : n + ' years';

    function draw() {
      const years = +yearsEl.value, mix = M.mix(years, tol), tCap = M.timeCap(years), cCap = M.CAPS[tol], why = M.limitedBy(years, tol);
      q('#l9-years-out').textContent = yrs(years);
      q('#l9-stk').textContent = mix.stocks + '%'; q('#l9-stk-bar').style.width = mix.stocks + '%';
      q('#l9-bnd').textContent = mix.bonds + '%'; q('#l9-bnd-bar').style.width = mix.bonds + '%';
      q('#l9-csh').textContent = mix.cash + '%'; q('#l9-csh-bar').style.width = mix.cash + '%';
      q('#l9-tcap').textContent = tCap + '%';
      q('#l9-ccap').textContent = cCap + '%';
      q('#l9-aha').textContent =
        why === 'time' ? (mix.stocks === 0
            ? `With only ${yrs(years)}, time is the limit. Her ${tol} tolerance would accept ${cCap}% in stocks, but there is no time to recover from a fall, so none of this money goes into stocks.`
            : `With ${yrs(years)}, time is the limit. Her ${tol} tolerance would accept ${cCap}% in stocks, but there is not enough time to recover from a bad market, so stocks stay at ${mix.stocks}%.`)
        : why === 'tolerance' ? `She has ${yrs(years)}, enough time for ${tCap}% in stocks. Her ${tol} tolerance is the limit, so stocks stay at ${mix.stocks}%.`
        : `Time and comfort agree here. Both allow ${mix.stocks}% in stocks.`;
      root.querySelectorAll('#l9-tol .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.tol === tol));
    }
    yearsEl.addEventListener('input', draw);
    q('#l9-tol').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { tol = c.dataset.tol; draw(); } });

    F.glossary(q('#l9-gloss'), [
      ['Customer profile', 'The facts a firm must learn about a customer, such as her age, finances, objectives, time horizon and risk tolerance.'],
      ['Investment objective', 'The job the customer wants her money to do.'],
      ['Preservation of capital', 'The objective of not losing the money she already has.'],
      ['Current income', 'The objective of receiving regular payments, such as interest or dividends.'],
      ['Growth', 'The objective of a rising price over time, also called capital appreciation.'],
      ['Speculation', 'The objective of a large gain, accepting a high chance of loss.'],
      ['Time horizon', 'How long until the customer needs the money.'],
      ['Liquidity', 'How quickly an investment can be turned into cash at a fair price.'],
      ['Risk tolerance', 'How much loss a customer is willing and able to accept.'],
      ['Asset allocation', 'How a customer\u2019s money is divided among stocks, bonds and cash.'],
      ['Regulation Best Interest', 'The federal rule that a recommendation to a retail customer must be in her best interest, not the firm\u2019s.'],
      ['Suitability', 'The requirement that a recommendation fit the customer it is made to.'],
      ['Long-term capital gain', 'A profit on something held more than one year, which is taxed at lower rates.'],
      ['Tax-deferred', 'Not taxed until the money is taken out, as in a traditional IRA or an annuity.']
    ]);

    F.quiz(q('#l9-quiz'), [
      { topic: 'income with safety', q: 'A 68-year-old retiree needs steady income and cannot afford to lose her savings. Which recommendation fits best?',
        opts: ['Growth stocks of small companies', 'Treasury notes and high-grade corporate bonds', 'Buying call options', 'High-yield bonds'], a: 1,
        why: 'Her objective is income with safety. Strong borrowers paying steady interest fit. The other three risk the savings she cannot afford to lose.' },
      { topic: 'short time horizon', q: 'A client says she is comfortable with a lot of risk. She needs this money in one year to pay tuition. Which fits best?',
        opts: ['Stock funds, because she accepts risk', 'Treasury bills, because the time is short', 'Long-term bonds, for the higher yield', 'Call options, for a quick gain'], a: 1,
        why: 'The lower limit wins. With one year there is no time to recover from a fall, whatever her comfort with risk.' },
      { topic: 'long-term capital gains', q: 'A client sells stock at a profit after holding it for 14 months. How is the profit taxed?',
        opts: ['As a short-term gain, at ordinary income rates', 'As a long-term gain, at lower rates', 'It is not taxed', 'At ordinary income rates plus a 10% penalty'], a: 1,
        why: 'She held it for more than one year, so the gain is long-term and taxed at the lower capital gains rates.' },
      { topic: 'Regulation Best Interest', q: 'Under Regulation Best Interest, a recommendation to a retail customer must be:',
        opts: ['The lowest-cost product available', 'In her best interest, without putting the firm\u2019s interest ahead of hers', 'Approved by her in writing beforehand', 'The one with the highest expected return'], a: 1,
        why: 'The rule is about whose interest comes first. It does not require the cheapest product or the highest return.' },
      { topic: 'preservation of capital', q: 'A client\u2019s objective is preservation of capital. Which investment fits?',
        opts: ['Treasury bills', 'Common stock', 'High-yield bonds', 'Call options'], a: 0,
        why: 'Preservation of capital means not losing what she has. Treasury bills are short and backed by the US government.' },
      { topic: 'liquidity needs', q: 'A client may need her money on short notice. Which is the least suitable?',
        opts: ['Treasury bills', 'A variable annuity', 'A short-term bond fund', 'An ETF that follows a broad index'], a: 1,
        why: 'A variable annuity is built for the long term. Leaving early can mean a surrender charge, and before age 59\u00bd a tax penalty too.' }
    ]);

    draw();
  }
});
