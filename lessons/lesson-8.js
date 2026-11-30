/* Lesson 8: The economy */
Foundations.register({
  id: 'lesson-8', n: 8,

  math: {
    // A made-up, smooth business cycle. t runs from 0 (a trough) through 50 (the peak) to 100 (the next trough).
    // Height of the wave, from 0 at a trough to 100 at the peak
    level(t) { return (1 - Math.cos(2 * Math.PI * t / 100)) / 2 * 100; },
    // Which of the four phases the economy is in
    phaseAt(t) {
      if (t <= 5 || t >= 95) return 'trough';
      if (t >= 45 && t <= 55) return 'peak';
      return t < 45 ? 'expansion' : 'contraction';
    },
    // Whether output is growing at this point
    rising(t) { return t > 0 && t < 50; },
    // What a yield is worth after inflation, in percent
    realReturn(yieldPct, inflationPct) { return yieldPct - inflationPct; }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 8 of 9 \u00b7 about 15 minutes</p>
  <h1>The economy</h1>
  <p class="lede">The economy moves in a cycle of growth and slowdown. The Federal Reserve leans against that cycle by pushing interest rates up or down, and those rates, along with inflation, move the price of every investment in this course.</p>
</header>

<section class="block">
  <h2>The business cycle</h2>
  <p>The economy does not grow in a straight line. It speeds up, tops out, shrinks and bottoms out, again and again.</p>
  <figure class="fig">
    <svg viewBox="0 0 320 146" role="img" aria-label="The business cycle drawn as a wave. It starts at a trough, rises through an expansion while output grows, reaches a peak, falls through a contraction while output shrinks, and ends at the next trough.">
      <line class="d-axis" x1="16" y1="108" x2="304" y2="108"/>
      <path class="d-line d-acc" d="M16,104 C88,104 88,24 160,24 S232,104 304,104"/>
      <circle class="d-fill" cx="16" cy="104" r="4"/><circle class="d-fill" cx="160" cy="24" r="4"/><circle class="d-fill" cx="304" cy="104" r="4"/>
      <text class="d-t" x="160" y="14" text-anchor="middle">Peak</text>
      <text class="d-t" x="16" y="124">Trough</text>
      <text class="d-t" x="100" y="124" text-anchor="middle">Expansion</text>
      <text class="d-t" x="220" y="124" text-anchor="middle">Contraction</text>
      <text class="d-t" x="304" y="124" text-anchor="end">Trough</text>
      <text class="d-s" x="100" y="140" text-anchor="middle">output grows</text>
      <text class="d-s" x="220" y="140" text-anchor="middle">output shrinks</text>
    </svg>
    <figcaption>Output is measured by gross domestic product, or GDP: the value of the final goods and services produced in the country. The exam&rsquo;s rule of thumb for a recession is two quarters in a row of falling GDP.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Three kinds of signal</h2>
  <p>Economists watch numbers called indicators. Some change direction before the economy does, some with it, and some after.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 126" role="img" aria-label="Three groups of economic indicators. Leading indicators turn before the economy: stock prices, building permits, new orders and new jobless claims. Coincident indicators turn with the economy: payroll jobs, factory output and personal income. Lagging indicators turn after the economy: the prime rate, time spent unemployed, and inventory compared with sales.">
      <text class="d-s" x="57" y="12" text-anchor="middle">Before the turn</text>
      <text class="d-s" x="170" y="12" text-anchor="middle">At the turn</text>
      <text class="d-s" x="283" y="12" text-anchor="middle">After the turn</text>
      <rect class="d-box d-key" x="4" y="18" width="106" height="104" rx="6"/>
      <text class="d-t" x="57" y="36" text-anchor="middle">Leading</text>
      <text class="d-s" x="57" y="56" text-anchor="middle">Stock prices</text>
      <text class="d-s" x="57" y="74" text-anchor="middle">Building permits</text>
      <text class="d-s" x="57" y="92" text-anchor="middle">New orders</text>
      <text class="d-s" x="57" y="110" text-anchor="middle">New jobless claims</text>
      <rect class="d-box" x="117" y="18" width="106" height="104" rx="6"/>
      <text class="d-t" x="170" y="36" text-anchor="middle">Coincident</text>
      <text class="d-s" x="170" y="56" text-anchor="middle">Payroll jobs</text>
      <text class="d-s" x="170" y="74" text-anchor="middle">Factory output</text>
      <text class="d-s" x="170" y="92" text-anchor="middle">Personal income</text>
      <rect class="d-box" x="230" y="18" width="106" height="104" rx="6"/>
      <text class="d-t" x="283" y="36" text-anchor="middle">Lagging</text>
      <text class="d-s" x="283" y="56" text-anchor="middle">Prime rate</text>
      <text class="d-s" x="283" y="74" text-anchor="middle">Time unemployed</text>
      <text class="d-s" x="283" y="92" text-anchor="middle">Inventory vs. sales</text>
    </svg>
    <figcaption>Leading indicators are about plans and expectations, so they move first. Investors buy and sell on what they expect, which is why stock prices tend to turn before the economy does.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>The Fed&rsquo;s levers</h2>
  <p>The Federal Reserve, or the Fed, is the central bank of the United States. It cools an economy that is running too hot and boosts one that is too slow, mostly by moving interest rates.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 170" role="img" aria-label="What the Fed does. To cool the economy it sells Treasuries, raises the discount rate and raises its federal funds target, which makes money scarcer and pushes rates up. To boost the economy it buys Treasuries, lowers the discount rate and lowers its federal funds target, which makes money plentiful and pushes rates down.">
      <text class="d-t" x="174" y="14" text-anchor="middle">To cool it</text>
      <text class="d-t" x="284" y="14" text-anchor="middle">To boost it</text>

      <text class="d-l" x="4" y="43">Treasuries</text>
      <rect class="d-box" x="122" y="24" width="104" height="30" rx="5"/><text class="d-l" x="174" y="43" text-anchor="middle">Sells</text>
      <rect class="d-box" x="232" y="24" width="104" height="30" rx="5"/><text class="d-l" x="284" y="43" text-anchor="middle">Buys</text>

      <text class="d-l" x="4" y="77">Discount rate</text>
      <rect class="d-box" x="122" y="58" width="104" height="30" rx="5"/><text class="d-l" x="174" y="77" text-anchor="middle">Raises</text>
      <rect class="d-box" x="232" y="58" width="104" height="30" rx="5"/><text class="d-l" x="284" y="77" text-anchor="middle">Lowers</text>

      <text class="d-l" x="4" y="111">Fed funds target</text>
      <rect class="d-box" x="122" y="92" width="104" height="30" rx="5"/><text class="d-l" x="174" y="111" text-anchor="middle">Raises</text>
      <rect class="d-box" x="232" y="92" width="104" height="30" rx="5"/><text class="d-l" x="284" y="111" text-anchor="middle">Lowers</text>

      <text class="d-t" x="4" y="149">The result</text>
      <rect class="d-box d-key" x="122" y="126" width="104" height="40" rx="5"/><text class="d-t" x="174" y="143" text-anchor="middle">Rates up</text><text class="d-s" x="174" y="158" text-anchor="middle">money scarcer</text>
      <rect class="d-box d-key" x="232" y="126" width="104" height="40" rx="5"/><text class="d-t" x="284" y="143" text-anchor="middle">Rates down</text><text class="d-s" x="284" y="158" text-anchor="middle">money plentiful</text>
    </svg>
    <figcaption>Cooling the economy is called tightening, and boosting it is called easing. Buying and selling Treasuries is called open market operations. When the Fed sells, buyers pay with money that leaves the banking system. When it buys, money flows in.</figcaption>
  </figure>
  <h3>Four rates to know</h3>
  <ul class="notice">
    <li>Federal funds rate: what banks charge each other for overnight loans. The Fed sets a target for it, and the banks&rsquo; own lending sets the actual rate.</li>
    <li>Discount rate: what the Fed charges banks that borrow from it. The Fed sets this one itself.</li>
    <li>Prime rate: what banks charge their most creditworthy business customers. Banks set it, and it tends to follow the federal funds rate.</li>
    <li>Broker call rate: what banks charge brokerage firms on the loans behind customers&rsquo; margin accounts.</li>
  </ul>
  <h3>Two more things</h3>
  <ul class="notice">
    <li>The reserve requirement is the share of deposits a bank must keep on hand. Raising it tightens and lowering it eases. The Fed has kept it at zero since March 2020, but it is still taught as a lever.</li>
    <li>What the Fed does is monetary policy. Fiscal policy is taxing and spending, and it belongs to Congress and the President.</li>
  </ul>
</section>

<section class="block">
  <h2>Inflation takes its share</h2>
  <p>Inflation is a general rise in prices. It quietly reduces what every dollar of interest can buy.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 150" role="img" aria-label="A bond yield of 5 percent, minus inflation of 3 percent, leaves a real return of 2 percent.">
      <text class="d-l" x="70" y="14" text-anchor="middle">Bond yield 5%</text>
      <rect class="d-bar ink" x="40" y="22" width="60" height="100" rx="3"/>
      <text class="d-t" x="120" y="82" text-anchor="middle">&minus;</text>
      <text class="d-l" x="170" y="54" text-anchor="middle">Inflation 3%</text>
      <rect class="d-ghost" x="140" y="62" width="60" height="60" rx="3"/>
      <text class="d-t" x="220" y="82" text-anchor="middle">=</text>
      <text class="d-l" x="270" y="74" text-anchor="middle">Real return 2%</text>
      <rect class="d-bar" x="240" y="82" width="60" height="40" rx="3"/>
      <line class="d-axis" x1="24" y1="122" x2="316" y2="122"/>
      <text class="d-s" x="70" y="140" text-anchor="middle">what it pays</text>
      <text class="d-s" x="170" y="140" text-anchor="middle">what prices took</text>
      <text class="d-s" x="270" y="140" text-anchor="middle">what is left</text>
    </svg>
    <figcaption>Real return is the return after inflation. A bond that yields 5% while prices rise 3% leaves its owner only 2% better off. These numbers are made up.</figcaption>
  </figure>
  <ul class="notice">
    <li>The consumer price index, or CPI, is the usual measure of inflation. It tracks the price of a basket of things households buy.</li>
    <li>Inflation hurts most where payments are fixed for a long time, such as long-term bonds.</li>
    <li>Deflation is a general fall in prices. It is rare and tends to come with a deep slump.</li>
    <li>Stagflation is high inflation in a weak economy with high unemployment.</li>
  </ul>
</section>

<section class="block">
  <h2>Walk through the cycle</h2>
  <p>Move through one full cycle and watch how the pieces fit together.</p>
  <div class="lab">
    <div class="presets" id="l8-phases">
      <button type="button" class="chip" data-t="25" data-phase="expansion">Expansion</button>
      <button type="button" class="chip" data-t="50" data-phase="peak">Peak</button>
      <button type="button" class="chip" data-t="75" data-phase="contraction">Contraction</button>
      <button type="button" class="chip" data-t="100" data-phase="trough">Trough</button>
    </div>
    <div class="slider">
      <label for="l8-t"><span>Where the economy is</span><output id="l8-t-out" for="l8-t"></output></label>
      <input type="range" id="l8-t" min="0" max="100" step="1" value="25">
    </div>
    <figure class="fig"><div id="l8-wave"></div></figure>
    <div class="results">
      <div class="result"><span class="result-l">Output</span><span class="result-v" id="l8-out"></span><span class="result-s" id="l8-out-s"></span></div>
      <div class="result"><span class="result-l">Unemployment</span><span class="result-v" id="l8-job"></span><span class="result-s" id="l8-job-s"></span></div>
      <div class="result"><span class="result-l">Inflation</span><span class="result-v" id="l8-inf"></span><span class="result-s" id="l8-inf-s"></span></div>
      <div class="result"><span class="result-l">The Fed</span><span class="result-v" id="l8-fed"></span><span class="result-s" id="l8-fed-s"></span></div>
      <div class="result"><span class="result-l">Existing bond prices</span><span class="result-v" id="l8-bond"></span><span class="result-s" id="l8-bond-s"></span></div>
      <div class="result"><span class="result-l">Stocks that tend to lead</span><span class="result-v" id="l8-stk"></span><span class="result-s" id="l8-stk-s"></span></div>
    </div>
    <p class="aha" id="l8-aha"></p>
    <p class="muted">This is a made-up, tidy cycle that shows the typical pattern. Real cycles are uneven, and no two are alike.</p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>The Fed raises rates to cool inflation and cuts them to fight a slowdown.</li>
    <li>Rising rates push the prices of existing bonds down, and falling rates lift them, as in Lesson 3.</li>
    <li>Stock prices are a leading indicator. The market tends to turn before the economy does.</li>
    <li>Selling Treasuries pulls money out of the banking system. Buying them puts money in.</li>
  </ul>
</section>

<section class="block">
  <h2>Who does well when</h2>
  <p>Companies do not all feel the cycle the same way. It depends on whether people can put off buying what they sell.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 112" role="img" aria-label="Two kinds of stock. Cyclical stocks follow the economy: cars, homebuilding, airlines and machinery. Defensive stocks stay steady in any economy: food, utilities and medicine.">
      <rect class="d-box" x="4" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="85" y="24" text-anchor="middle">Cyclical stocks</text>
      <text class="d-l" x="85" y="48" text-anchor="middle">Follow the economy</text>
      <text class="d-s" x="85" y="70" text-anchor="middle">Cars, homebuilding</text>
      <text class="d-s" x="85" y="90" text-anchor="middle">Airlines, machinery</text>
      <rect class="d-box d-key" x="174" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="255" y="24" text-anchor="middle">Defensive stocks</text>
      <text class="d-l" x="255" y="48" text-anchor="middle">Steady in any economy</text>
      <text class="d-s" x="255" y="70" text-anchor="middle">Food, utilities</text>
      <text class="d-s" x="255" y="90" text-anchor="middle">Medicine</text>
    </svg>
    <figcaption>A family can wait a year to buy a car. It cannot wait a year to buy food or keep the lights on. Cyclical companies swing with the economy, and defensive companies sell about the same in good times and bad.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Matching the outlook to the client</h2>
  <p>What a client expects from the economy changes what suits her.</p>
  <div class="clients">
    <div class="client"><span class="fit">Shorter-term bonds</span><b>Expects rates to keep rising</b>Short bonds lose the least when rates climb, and her money comes back sooner to reinvest at the higher rates.</div>
    <div class="client"><span class="fit">Defensive stocks, high-quality bonds</span><b>Fears a recession</b>She wants holdings that keep their sales, and their payments, when the economy shrinks.</div>
    <div class="client"><span class="fit">Stocks or TIPS</span><b>Worries about inflation over decades</b>A long fixed payment loses buying power every year. Stocks can grow, and TIPS rise with prices.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l8-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l8-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 15 (Portfolio and Market Analysis) and Chapter 16 (Fundamental Analysis).</p>
    <p class="muted">Tracker topics: Economics and securities analysis.</p>
    <p class="muted">Not covered here: financial statements and ratios, reading price charts, the yield curve and exchange rates. Chapters 15 and 16 teach them.</p>
    <p><a href="#lesson-9">Next: Lesson 9, Matching investments to people</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel);
    const tEl = q('#l8-t');
    const X0 = 16, X1 = 304, YB = 104, H = 80;
    const cx = t => X0 + t / 100 * (X1 - X0), cy = t => YB - M.level(t) / 100 * H, f = v => v.toFixed(1);
    let curve = '';
    for (let t = 0; t <= 100; t += 2) curve += f(cx(t)) + ',' + f(cy(t)) + ' ';

    // The typical pattern in each phase: [big word, small words]
    const P = {
      expansion: { name: 'Expansion', out: ['Rising', 'Businesses are growing'], job: ['Falling', 'Firms are hiring'], inf: ['Rising', 'Demand pushes prices up'],
        fed: ['Raises', 'rates, to cool inflation'], bond: ['Falling', 'as rates rise'], stk: ['Cyclical', 'Sales grow with the economy'],
        aha: 'Businesses are hiring and people are spending. Prices start to climb, so the Fed raises rates to keep inflation in check, and that pushes the prices of existing bonds down.' },
      peak: { name: 'Peak', out: ['High', 'Growth is slowing'], job: ['Lowest', 'Nearly everyone is working'], inf: ['Highest', 'The economy is stretched'],
        fed: ['Holds high', 'rates, until inflation cools'], bond: ['Lowest', 'because rates are highest'], stk: ['Defensive', 'They start to take the lead'],
        aha: 'The economy is running as fast as it can. Inflation and interest rates are at their highest, which leaves existing bond prices at their lowest. Growth is about to stall.' },
      contraction: { name: 'Contraction', out: ['Falling', 'Businesses are cutting back'], job: ['Rising', 'Firms are laying off'], inf: ['Easing', 'Demand is weak'],
        fed: ['Cuts', 'rates, to revive spending'], bond: ['Rising', 'as rates fall'], stk: ['Defensive', 'Their sales hold up'],
        aha: 'Spending and hiring are shrinking. Two quarters in a row of falling output is the rule of thumb for a recession. The Fed cuts rates to revive spending, which lifts the prices of existing bonds.' },
      trough: { name: 'Trough', out: ['Low', 'About to turn up'], job: ['Highest', 'Hiring has not restarted'], inf: ['Lowest', 'Little pressure on prices'],
        fed: ['Holds low', 'rates, until growth returns'], bond: ['Highest', 'because rates are lowest'], stk: ['Cyclical', 'They start to take the lead'],
        aha: 'The economy has hit bottom. Rates and inflation are low. Stock prices often start to rise here, before the economy itself turns, which is why they are a leading indicator.' }
    };

    function draw() {
      const t = +tEl.value, phase = M.phaseAt(t), p = P[phase];
      q('#l8-t-out').textContent = p.name;
      q('#l8-wave').innerHTML =
        `<svg viewBox="0 0 320 130" role="img" aria-label="One business cycle drawn as a wave from trough to peak to trough. The marker is in the ${phase} phase, where output is ${M.rising(t) ? 'growing' : phase === 'peak' ? 'at its high' : phase === 'trough' ? 'at its low' : 'shrinking'}.">` +
        `<line class="d-axis" x1="${X0}" y1="108" x2="${X1}" y2="108"/>` +
        `<polyline class="d-line" points="${curve}"/>` +
        `<text class="d-s" x="160" y="14" text-anchor="middle">Peak</text>` +
        `<text class="d-s" x="${X0}" y="124">Trough</text><text class="d-s" x="100" y="124" text-anchor="middle">Expansion</text>` +
        `<text class="d-s" x="220" y="124" text-anchor="middle">Contraction</text><text class="d-s" x="${X1}" y="124" text-anchor="end">Trough</text>` +
        `<circle class="d-dot" cx="${f(cx(t))}" cy="${f(cy(t))}" r="7"/></svg>`;
      q('#l8-out').textContent = p.out[0]; q('#l8-out-s').textContent = p.out[1];
      q('#l8-job').textContent = p.job[0]; q('#l8-job-s').textContent = p.job[1];
      q('#l8-inf').textContent = p.inf[0]; q('#l8-inf-s').textContent = p.inf[1];
      q('#l8-fed').textContent = p.fed[0]; q('#l8-fed-s').textContent = p.fed[1];
      q('#l8-bond').textContent = p.bond[0]; q('#l8-bond-s').textContent = p.bond[1];
      q('#l8-stk').textContent = p.stk[0]; q('#l8-stk-s').textContent = p.stk[1];
      q('#l8-aha').textContent = p.aha;
      root.querySelectorAll('#l8-phases .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.phase === phase));
    }
    tEl.addEventListener('input', draw);
    q('#l8-phases').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { tEl.value = c.dataset.t; draw(); } });

    F.glossary(q('#l8-gloss'), [
      ['Gross domestic product (GDP)', 'The value of the final goods and services produced in a country.'],
      ['Business cycle', 'The repeating pattern of expansion, peak, contraction and trough in the economy.'],
      ['Recession', 'A period when the economy shrinks, by rule of thumb two quarters in a row of falling GDP.'],
      ['Inflation', 'A general rise in prices, which reduces what each dollar buys.'],
      ['Deflation', 'A general fall in prices.'],
      ['Consumer price index (CPI)', 'The usual measure of inflation, based on the price of a basket of things households buy.'],
      ['Real return', 'A return after subtracting inflation.'],
      ['Monetary policy', 'The Fed\u2019s actions to change the supply of money and the level of interest rates.'],
      ['Fiscal policy', 'Taxing and spending decisions made by Congress and the President.'],
      ['Federal funds rate', 'The rate banks charge each other for overnight loans, which the Fed steers with a target.'],
      ['Discount rate', 'The rate the Fed charges banks that borrow from it.'],
      ['Open market operations', 'The Fed\u2019s buying and selling of Treasury securities to add or remove money from the banking system.'],
      ['Leading indicator', 'A measure that tends to change direction before the economy does.'],
      ['Defensive stock', 'Stock in a company whose sales hold steady in good times and bad, such as a food maker or a utility.']
    ]);

    F.quiz(q('#l8-quiz'), [
      { topic: 'Fed tightening', q: 'The Fed wants to slow inflation. Which action fits?',
        opts: ['Buy Treasury securities in the open market', 'Sell Treasury securities in the open market', 'Lower the discount rate', 'Lower its target for the federal funds rate'], a: 1,
        why: 'Selling Treasuries pulls money out of the banking system, which pushes rates up and cools spending. The other three all ease.' },
      { topic: 'leading indicators', q: 'Which of these is a leading indicator?',
        opts: ['The prime rate', 'Payroll jobs', 'Building permits for new homes', 'How long people stay unemployed'], a: 2,
        why: 'A permit is a plan to build, so it moves before the economy does. Payroll jobs move with the economy, and the other two move after it.' },
      { topic: 'fiscal policy', q: 'Which is an example of fiscal policy?',
        opts: ['The Fed raises the discount rate', 'The Fed sells Treasury securities', 'Congress cuts income tax rates', 'Banks raise the prime rate'], a: 2,
        why: 'Fiscal policy is taxing and spending by Congress and the President. What the Fed does is monetary policy.' },
      { topic: 'defensive stocks', q: 'A recession is expected. Which stocks tend to hold up best?',
        opts: ['Carmakers and homebuilders', 'Airlines and hotels', 'Utilities and food companies', 'Makers of heavy machinery'], a: 2,
        why: 'People keep buying food and electricity in any economy, so these defensive companies hold their sales. The others are cyclical.' },
      { topic: 'real return', q: 'A bond yields 5% and inflation is running at 3%. What is the real return?',
        opts: ['2%', '3%', '5%', '8%'], a: 0,
        why: 'Real return is the yield minus inflation: 5% minus 3% is 2%.' },
      { topic: 'discount rate', q: 'Which of these rates does the Federal Reserve set itself?',
        opts: ['The prime rate', 'The discount rate', 'The broker call rate', 'The rate on a 30-year mortgage'], a: 1,
        why: 'The discount rate is what the Fed charges banks that borrow from it. Banks set the prime rate and the broker call rate.' }
    ]);

    draw();
  }
});
