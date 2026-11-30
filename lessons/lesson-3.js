/* Lesson 3: Interest rates and bond prices */
Foundations.register({
  id: 'lesson-3', n: 3,

  math: {
    // Price of a bond that pays interest twice a year, given the market rate for bonds like it
    price(couponPct, marketPct, years, par) {
      par = par || 1000;
      const c = par * couponPct / 100 / 2, i = marketPct / 100 / 2, n = years * 2;
      if (i === 0) return c * n + par;
      const d = Math.pow(1 + i, -n);
      return c * (1 - d) / i + par * d;
    },
    // Annual interest divided by what the bond costs today
    currentYield(couponPct, price, par) { return (par || 1000) * couponPct / 100 / price * 100; }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 3 of 9 \u00b7 about 15 minutes</p>
  <h1>Interest rates and bond prices</h1>
  <p class="lede">When interest rates rise, the prices of existing bonds fall. When rates fall, those prices rise. Almost everything about bond pricing follows from that one seesaw.</p>
</header>

<section class="block">
  <h2>Why an old bond&rsquo;s price has to move</h2>
  <p>A bond&rsquo;s interest payment is fixed on the day it is issued. Rates in the market keep changing, so the price is the only thing left that can adjust.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 150" role="img" aria-label="An old bond with a 5 percent coupon pays 50 dollars a year. A new bond with a 7 percent coupon pays 70 dollars a year. Both have a face value of 1,000 dollars.">
      <text class="d-t" x="85" y="16" text-anchor="middle">Old bond, 5% coupon</text>
      <text class="d-l" x="85" y="62" text-anchor="middle">$50 a year</text>
      <rect class="d-bar ink" x="60" y="70" width="50" height="50" rx="3"/>
      <line class="d-axis" x1="20" y1="120" x2="150" y2="120"/>
      <text class="d-s" x="85" y="138" text-anchor="middle">Face value $1,000</text>
      <text class="d-t" x="255" y="16" text-anchor="middle">New bond, 7% coupon</text>
      <text class="d-l" x="255" y="42" text-anchor="middle">$70 a year</text>
      <rect class="d-bar" x="230" y="50" width="50" height="70" rx="3"/>
      <line class="d-axis" x1="190" y1="120" x2="320" y2="120"/>
      <text class="d-s" x="255" y="138" text-anchor="middle">Face value $1,000</text>
    </svg>
    <figcaption>Rates rose from 5% to 7%. Nobody will pay $1,000 for $50 a year when $1,000 now buys $70 a year, so the old bond&rsquo;s price drops until its return matches the new one.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Move the rate, watch the price</h2>
  <p>Here are two bonds that are identical except for how long they last. Drag the market rate and compare them.</p>
  <div class="lab">
    <div class="setup">
      <div>Both bonds pay <b>5% coupon</b>$50 a year, in two payments</div>
      <div>Both repay <b>$1,000 par</b>at maturity</div>
    </div>
    <div class="presets" id="l3-presets">
      <button type="button" class="chip" data-rate="3">Fall to 3%</button>
      <button type="button" class="chip" data-rate="5">Level at 5%</button>
      <button type="button" class="chip" data-rate="7">Rise to 7%</button>
    </div>
    <div class="slider">
      <label for="l3-rate"><span>Market interest rate</span><output id="l3-rate-out" for="l3-rate"></output></label>
      <input type="range" id="l3-rate" min="1" max="9" step="0.25" value="7">
    </div>
    <figure class="fig"><div id="l3-seesaw"></div></figure>
    <div class="results">
      <div class="result"><span class="result-l">2-year bond</span><span class="result-v" id="l3-p2"></span><span class="pill part" id="l3-s2"></span><span class="result-s" id="l3-d2"></span></div>
      <div class="result"><span class="result-l">20-year bond</span><span class="result-v" id="l3-p20"></span><span class="pill part" id="l3-s20"></span><span class="result-s" id="l3-d20"></span></div>
    </div>
    <div>
      <div class="priceline" id="l3-line" role="img" aria-label="Price line from discount on the left through par at 1,000 dollars to premium on the right, with a marker for each bond."></div>
      <ul class="keyline"><li><span class="dot m2"></span>2-year bond</li><li><span class="dot m20"></span>20-year bond</li></ul>
    </div>
    <div class="bars">
      <h3>Three yields on the 20-year bond</h3>
      <div><div class="bar-head"><span>Nominal yield (the coupon)</span><b>5.00%</b></div><div class="track"><span class="bar ink" style="left:0;width:50%"></span></div></div>
      <div><div class="bar-head"><span>Current yield</span><b id="l3-cy"></b></div><div class="track"><span class="bar plain" id="l3-cy-bar" style="left:0"></span></div></div>
      <div><div class="bar-head"><span>Yield to maturity</span><b id="l3-ytm"></b></div><div class="track"><span class="bar plain" id="l3-ytm-bar" style="left:0"></span></div></div>
    </div>
    <p class="aha" id="l3-aha"></p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>Rates and prices move in opposite directions. The exam calls this an inverse relationship.</li>
    <li>The longer the maturity, the bigger the price swing.</li>
    <li>Bonds with low coupons swing more than bonds with high coupons.</li>
    <li>Price swings only matter if she sells. Held to maturity, the bond still repays $1,000.</li>
  </ul>
</section>

<section class="block">
  <h2>Which yield is biggest</h2>
  <p>Once a bond&rsquo;s price leaves $1,000, its yields separate, and they always line up in the same order.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 170" role="img" aria-label="For a discount bond the yields rise in this order: nominal yield, current yield, yield to maturity, yield to call. For a premium bond the order is reversed.">
      <text class="d-t" x="87" y="16" text-anchor="middle">Discount bond</text>
      <rect class="d-bar ink" x="22" y="100" width="26" height="40" rx="3"/><rect class="d-bar" x="56" y="80" width="26" height="60" rx="3"/><rect class="d-bar" x="90" y="60" width="26" height="80" rx="3"/><rect class="d-bar" x="124" y="40" width="26" height="100" rx="3"/>
      <line class="d-axis" x1="14" y1="140" x2="158" y2="140"/>
      <text class="d-s" x="35" y="156" text-anchor="middle">NY</text><text class="d-s" x="69" y="156" text-anchor="middle">CY</text><text class="d-s" x="103" y="156" text-anchor="middle">YTM</text><text class="d-s" x="137" y="156" text-anchor="middle">YTC</text>
      <text class="d-t" x="255" y="16" text-anchor="middle">Premium bond</text>
      <rect class="d-bar ink" x="190" y="40" width="26" height="100" rx="3"/><rect class="d-bar" x="224" y="60" width="26" height="80" rx="3"/><rect class="d-bar" x="258" y="80" width="26" height="60" rx="3"/><rect class="d-bar" x="292" y="100" width="26" height="40" rx="3"/>
      <line class="d-axis" x1="182" y1="140" x2="326" y2="140"/>
      <text class="d-s" x="203" y="156" text-anchor="middle">NY</text><text class="d-s" x="237" y="156" text-anchor="middle">CY</text><text class="d-s" x="271" y="156" text-anchor="middle">YTM</text><text class="d-s" x="305" y="156" text-anchor="middle">YTC</text>
    </svg>
    <figcaption>NY is nominal yield, CY is current yield, YTM is yield to maturity and YTC is yield to call. Bought at a discount, the yields climb in that order. Bought at a premium, they fall. At par, all of them are equal.</figcaption>
  </figure>
  <ul class="notice">
    <li>Nominal yield is the coupon. It never changes.</li>
    <li>Current yield is the yearly interest divided by today&rsquo;s price.</li>
    <li>Yield to maturity also counts the gain or loss when the bond returns to $1,000 at the end.</li>
    <li>Yield to call does the same, measured to the date the issuer can first repay it early.</li>
  </ul>
</section>

<section class="block">
  <h2>Matching maturity to the client</h2>
  <p>The same seesaw leads to different choices for different people.</p>
  <div class="clients">
    <div class="client"><span class="fit">Shorter maturities</span><b>May need to sell before maturity</b>Short bonds move little when rates change, so an early sale costs less.</div>
    <div class="client"><span class="fit">Longer maturities</span><b>Expects rates to fall</b>Long bonds gain the most when rates drop, and they lock in today&rsquo;s higher income.</div>
    <div class="client"><span class="fit">Either, by need</span><b>Will hold to maturity</b>Price swings along the way do not change what she is paid, as long as the issuer pays.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l3-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l3-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 5 (Fundamentals of Debt), Chapter 6 (Corporate Debt) and Chapter 8 (U.S. Treasury and Government Agency Debt).</p>
    <p class="muted">Tracker topics: Corporate debt; US government and agency debt.</p>
    <p><a href="#lesson-4">Next: Lesson 4, The bond families</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), el = F.el, usd = F.usd;
    const rateEl = q('#l3-rate');

    /* Price line: discount on the left, par at $1,000, premium on the right */
    const P_LO = 600, P_HI = 1800, ppos = p => (Math.max(P_LO, Math.min(P_HI, p)) - P_LO) / (P_HI - P_LO) * 100;
    const line = q('#l3-line');
    const rail = el('span', 'rail'), par = el('span', 'par'), m2 = el('span', 'mark m2'), m20 = el('span', 'mark m20');
    const zl = el('span', 'zone', 'Discount'), zr = el('span', 'zone', 'Premium'), pl = el('span', 'plab', 'Par $1,000');
    par.style.left = ppos(1000) + '%'; pl.style.left = ppos(1000) + '%'; zl.style.left = '0'; zr.style.right = '0';
    line.append(rail, par, zl, zr, pl, m2, m20);

    function seesaw(r) {
      const a = (r - 5) * 4.5 * Math.PI / 180, cx = 160, cy = 76, L = 118;
      const dx = Math.cos(a) * L, dy = Math.sin(a) * L, f = v => v.toFixed(1);
      const lx = cx - dx, ly = cy - dy, rx = cx + dx, ry = cy + dy;
      const word = r > 5 ? ['Rates up', 'Prices down'] : r < 5 ? ['Rates down', 'Prices up'] : ['Rates', 'Prices'];
      return `<svg viewBox="0 0 320 130" role="img" aria-label="A seesaw with interest rates on the left and bond prices on the right. ${r > 5 ? 'Rates are up, so prices are down.' : r < 5 ? 'Rates are down, so prices are up.' : 'It is level, because the market rate equals the coupon.'}">` +
        `<line class="d-axis" x1="60" y1="121" x2="260" y2="121"/>` +
        `<polygon class="d-fill" points="${cx - 16},121 ${cx + 16},121 ${cx},${cy + 4}"/>` +
        `<line class="d-plank" x1="${f(lx)}" y1="${f(ly)}" x2="${f(rx)}" y2="${f(ry)}"/>` +
        `<circle class="d-fill" cx="${f(lx)}" cy="${f(ly)}" r="8"/><circle class="d-acc-fill" cx="${f(rx)}" cy="${f(ry)}" r="8"/>` +
        `<text class="d-t" x="${f(lx + 6)}" y="${f(ly - 16)}" text-anchor="middle">${word[0]}</text>` +
        `<text class="d-t" x="${f(rx - 6)}" y="${f(ry - 16)}" text-anchor="middle">${word[1]}</text></svg>`;
    }

    function status(p) { return Math.abs(p - 1000) < 0.005 ? 'At par' : p < 1000 ? 'Discount' : 'Premium'; }
    function diff(p) { const d = p - 1000; return Math.abs(d) < 0.5 ? 'No change from par' : (d > 0 ? usd(d) + ' above par' : usd(-d) + ' below par'); }

    function draw() {
      const r = +rateEl.value, p2 = M.price(5, r, 2), p20 = M.price(5, r, 20), cy = M.currentYield(5, p20);
      q('#l3-rate-out').textContent = r.toFixed(2) + '%';
      q('#l3-seesaw').innerHTML = seesaw(r);
      q('#l3-p2').textContent = usd(p2); q('#l3-p20').textContent = usd(p20);
      q('#l3-s2').textContent = status(p2); q('#l3-s20').textContent = status(p20);
      q('#l3-d2').textContent = diff(p2); q('#l3-d20').textContent = diff(p20);
      m2.style.left = ppos(p2) + '%'; m20.style.left = ppos(p20) + '%';
      q('#l3-cy').textContent = cy.toFixed(2) + '%'; q('#l3-cy-bar').style.width = cy * 10 + '%';
      q('#l3-ytm').textContent = r.toFixed(2) + '%'; q('#l3-ytm-bar').style.width = r * 10 + '%';
      q('#l3-aha').textContent =
        r === 5 ? 'The market rate equals the coupon, so both bonds trade at par. All three yields are 5%.'
        : r > 5 ? `Rates are above the 5% coupon, so both bonds trade at a discount. The 20-year bond is down ${usd(1000 - p20)} and the 2-year bond only ${usd(1000 - p2)}. The yields climb: nominal, current, to maturity.`
        : `Rates are below the 5% coupon, so both bonds trade at a premium. The 20-year bond is up ${usd(p20 - 1000)} and the 2-year bond only ${usd(p2 - 1000)}. The yields fall: nominal, current, to maturity.`;
      root.querySelectorAll('#l3-presets .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.rate === r));
    }
    rateEl.addEventListener('input', draw);
    q('#l3-presets').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { rateEl.value = c.dataset.rate; draw(); } });

    F.glossary(q('#l3-gloss'), [
      ['Par value', 'The face amount a bond repays at maturity, usually $1,000.'],
      ['Coupon (nominal yield)', 'The fixed yearly interest rate set when the bond is issued, as a percentage of par.'],
      ['Market rate', 'What new bonds of similar quality and length are paying right now.'],
      ['Discount', 'A bond priced below par.'],
      ['Premium', 'A bond priced above par.'],
      ['Current yield', 'Yearly interest divided by the bond\u2019s market price.'],
      ['Yield to maturity (YTM)', 'The yearly return from buying at today\u2019s price and holding to maturity, counting the gain or loss back to par.'],
      ['Yield to call (YTC)', 'The same measure, taken to the date the issuer can first repay the bond early.'],
      ['Basis point', 'One hundredth of one percent. Fifty basis points is 0.50%.'],
      ['Point', 'One percent of par, which is $10 on a $1,000 bond.'],
      ['Interest rate risk', 'The risk that rising rates push a bond\u2019s price down.'],
      ['Inverse relationship', 'When one thing goes up, the other goes down, like rates and bond prices.']
    ]);

    F.quiz(q('#l3-quiz'), [
      { topic: 'rates up, prices down', q: 'Market interest rates rise. What happens to the prices of bonds that were already issued?',
        opts: ['They rise', 'They fall', 'They stay at par', 'Only their coupons change'], a: 1,
        why: 'New bonds now pay more, so older bonds with lower coupons must get cheaper to compete.' },
      { topic: 'current yield', q: 'A bond with a 5% coupon and a $1,000 par value is trading at $900. What is its current yield?',
        opts: ['4.50%', '5.00%', '5.56%', '9.00%'], a: 2,
        why: 'Current yield is yearly interest divided by price: $50 divided by $900 is 5.56%.' },
      { topic: 'yield order at a premium', q: 'A bond is trading at a premium. Which list runs from lowest to highest?',
        opts: ['Nominal yield, current yield, yield to maturity', 'Yield to maturity, current yield, nominal yield', 'Current yield, nominal yield, yield to maturity', 'All three are equal'], a: 1,
        why: 'Above par, the same interest is a smaller share of the price, so current yield is below the coupon. Yield to maturity is lower still because the premium is lost by maturity.' },
      { topic: 'maturity and price swings', q: 'Rates fall by one percentage point. Which bond gains the most in price?',
        opts: ['A 2-year bond with a 5% coupon', 'A 20-year bond with a 5% coupon', 'Both gain the same amount', 'Neither changes'], a: 1,
        why: 'The longer the maturity, the more a rate change moves the price.' },
      { topic: 'coupon interest in dollars', q: 'A client pays $1,100 for a bond with a 6% coupon and a $1,000 par value. How much interest does she receive each year?',
        opts: ['$55', '$60', '$66', '$110'], a: 1,
        why: 'Interest is the coupon times par, whatever she paid: 6% of $1,000 is $60.' },
      { topic: 'premium bonds', q: 'New bonds like it are paying 4%. A bond with a 6% coupon most likely trades:',
        opts: ['At a discount', 'At par', 'At a premium', 'It cannot be sold'], a: 2,
        why: 'Its coupon is higher than the market rate, so buyers pay more than par to get it.' }
    ]);

    draw();
  }
});
