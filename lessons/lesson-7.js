/* Lesson 7: Options */
Foundations.register({
  id: 'lesson-7', n: 7,

  math: {
    // The made-up option in the lab: strike price and premium in dollars per share, and shares per contract
    STRIKE: 50, PREMIUM: 3, SIZE: 100,
    // What an option is worth per share if it is used right now. type is 'call' or 'put'.
    intrinsic(type, strike, price) { return Math.max(0, type === 'call' ? price - strike : strike - price); },
    // Profit or loss on one contract at expiration, in dollars. side is 'buy' or 'sell'.
    profit(type, side, strike, premium, price) {
      const perShare = this.intrinsic(type, strike, price) - premium;
      return (side === 'buy' ? perShare : -perShare) * this.SIZE;
    },
    // The stock price at which neither side makes or loses money
    breakeven(type, strike, premium) { return type === 'call' ? strike + premium : strike - premium; },
    // The most one contract can make, in dollars. Infinity means there is no limit.
    maxGain(type, side, strike, premium) {
      if (side === 'sell') return premium * this.SIZE;
      return type === 'call' ? Infinity : (strike - premium) * this.SIZE;
    },
    // The most one contract can lose, in dollars. Infinity means there is no limit.
    maxLoss(type, side, strike, premium) {
      if (side === 'buy') return premium * this.SIZE;
      return type === 'call' ? Infinity : (strike - premium) * this.SIZE;
    }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 7 of 9 \u00b7 about 15 minutes</p>
  <h1>Options</h1>
  <p class="lede">An option is a contract about a stock, not the stock itself. The buyer pays a price, called the premium, for a right and can lose only that. The seller is paid the premium and takes on an obligation, and that is where the large losses are.</p>
</header>

<section class="block">
  <h2>The four corners</h2>
  <p>There are two kinds of option, a call and a put, and each one has a buyer and a seller. Everything else in options is built from these four positions.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 172" role="img" aria-label="Four option positions. Buy a call: the right to buy, wants the stock up, pays the premium. Buy a put: the right to sell, wants the stock down, pays the premium. Sell a call: must sell if assigned, wants the stock flat or down, keeps the premium. Sell a put: must buy if assigned, wants the stock flat or up, keeps the premium.">
      <rect class="d-box d-key" x="4" y="4" width="162" height="78" rx="6"/>
      <text class="d-t" x="85" y="22" text-anchor="middle">Buy a call</text>
      <text class="d-l" x="85" y="40" text-anchor="middle">Right to buy</text>
      <text class="d-s" x="85" y="56" text-anchor="middle">Wants the stock up</text>
      <text class="d-s" x="85" y="72" text-anchor="middle">Pays the premium</text>
      <rect class="d-box d-key" x="174" y="4" width="162" height="78" rx="6"/>
      <text class="d-t" x="255" y="22" text-anchor="middle">Buy a put</text>
      <text class="d-l" x="255" y="40" text-anchor="middle">Right to sell</text>
      <text class="d-s" x="255" y="56" text-anchor="middle">Wants the stock down</text>
      <text class="d-s" x="255" y="72" text-anchor="middle">Pays the premium</text>
      <rect class="d-box" x="4" y="90" width="162" height="78" rx="6"/>
      <text class="d-t" x="85" y="108" text-anchor="middle">Sell a call</text>
      <text class="d-l" x="85" y="126" text-anchor="middle">Must sell if assigned</text>
      <text class="d-s" x="85" y="142" text-anchor="middle">Wants it flat or down</text>
      <text class="d-s" x="85" y="158" text-anchor="middle">Keeps the premium</text>
      <rect class="d-box" x="174" y="90" width="162" height="78" rx="6"/>
      <text class="d-t" x="255" y="108" text-anchor="middle">Sell a put</text>
      <text class="d-l" x="255" y="126" text-anchor="middle">Must buy if assigned</text>
      <text class="d-s" x="255" y="142" text-anchor="middle">Wants it flat or up</text>
      <text class="d-s" x="255" y="158" text-anchor="middle">Keeps the premium</text>
    </svg>
    <figcaption>The top row holds the buyers, who have rights. The bottom row holds the sellers, who have obligations. A buyer is also called a holder, and a seller is also called a writer. Being assigned means a buyer has used the option and the seller must now do her part.</figcaption>
  </figure>
  <p class="note"><b>Think of it like a ticket.</b> The buyer holds a ticket she can use or throw away. The seller has made a promise and must keep it if the buyer shows up. <b>Where it stops:</b> selling a ticket costs the seller nothing more. The seller of an option can end up owing far more than she was paid.</p>
</section>

<section class="block">
  <h2>Reading a contract</h2>
  <p>An option is written as one short line. Each piece answers a question.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 88" role="img" aria-label="The option 1 ABC Jan 50 call at 3, read piece by piece. 1 means one contract, which covers 100 shares. ABC is the stock. Jan means it expires in January. 50 is the strike price. Call means the right to buy. At 3 means the premium is 3 dollars a share.">
      <rect class="d-box" x="9" y="8" width="46" height="26" rx="5"/><text class="d-t" x="32" y="25" text-anchor="middle">1</text>
      <rect class="d-box" x="65" y="8" width="46" height="26" rx="5"/><text class="d-t" x="88" y="25" text-anchor="middle">ABC</text>
      <rect class="d-box" x="119" y="8" width="46" height="26" rx="5"/><text class="d-t" x="142" y="25" text-anchor="middle">Jan</text>
      <rect class="d-box d-key" x="171" y="8" width="46" height="26" rx="5"/><text class="d-t" x="194" y="25" text-anchor="middle">50</text>
      <rect class="d-box" x="223" y="8" width="46" height="26" rx="5"/><text class="d-t" x="246" y="25" text-anchor="middle">call</text>
      <rect class="d-box d-key" x="281" y="8" width="46" height="26" rx="5"/><text class="d-t" x="304" y="25" text-anchor="middle">at 3</text>
      <text class="d-s" x="32" y="52" text-anchor="middle">1 contract</text><text class="d-s" x="32" y="66" text-anchor="middle">100 shares</text>
      <text class="d-s" x="88" y="52" text-anchor="middle">the</text><text class="d-s" x="88" y="66" text-anchor="middle">stock</text>
      <text class="d-s" x="142" y="52" text-anchor="middle">expires</text><text class="d-s" x="142" y="66" text-anchor="middle">in Jan</text>
      <text class="d-s" x="194" y="52" text-anchor="middle">strike</text><text class="d-s" x="194" y="66" text-anchor="middle">price</text>
      <text class="d-s" x="246" y="52" text-anchor="middle">right</text><text class="d-s" x="246" y="66" text-anchor="middle">to buy</text>
      <text class="d-s" x="304" y="52" text-anchor="middle">premium</text><text class="d-s" x="304" y="66" text-anchor="middle">$3 a share</text>
    </svg>
    <figcaption>The strike price is the price at which the stock changes hands if the option is used. The premium is quoted per share and one contract covers 100 shares, so this call costs $300.</figcaption>
  </figure>
  <ul class="notice">
    <li>Using an option is called exercising it. The holder of a stock option can exercise on any business day up to expiration.</li>
    <li>Monthly options expire on the third Friday of the month. After that the option no longer exists.</li>
    <li>The Options Clearing Corporation issues every listed option and stands behind it, so a buyer does not depend on one seller keeping her word.</li>
  </ul>
  <p class="note"><b>Think of the premium like a deposit that holds a price.</b> Pay $300 today and the price of $50 a share is held for her until the option expires. <b>Where it stops:</b> a deposit usually comes off the final price. A premium does not. It is gone whether she uses the option or not.</p>
</section>

<section class="block">
  <h2>In the money and out of the money</h2>
  <p>An option is in the money when using it right now would be worth something. Calls and puts are opposites.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 130" role="img" aria-label="A price line with a strike price of 50 in the middle. A 50 call is out of the money when the stock is below 50 and in the money when the stock is above 50. A 50 put is the reverse: in the money when the stock is below 50 and out of the money when it is above 50.">
      <text class="d-t" x="4" y="14">A 50 call</text>
      <rect class="d-ghost" x="4" y="20" width="166" height="28" rx="5"/><text class="d-s" x="87" y="38" text-anchor="middle">Out of the money</text>
      <rect class="d-box d-key" x="170" y="20" width="166" height="28" rx="5"/><text class="d-t" x="253" y="38" text-anchor="middle">In the money</text>
      <text class="d-t" x="4" y="68">A 50 put</text>
      <rect class="d-box d-key" x="4" y="74" width="166" height="28" rx="5"/><text class="d-t" x="87" y="92" text-anchor="middle">In the money</text>
      <rect class="d-ghost" x="170" y="74" width="166" height="28" rx="5"/><text class="d-s" x="253" y="92" text-anchor="middle">Out of the money</text>
      <line class="d-line d-acc" x1="170" y1="16" x2="170" y2="108"/>
      <text class="d-s" x="4" y="124">Stock below 50</text>
      <text class="d-s" x="170" y="124" text-anchor="middle">Strike 50</text>
      <text class="d-s" x="336" y="124" text-anchor="end">Stock above 50</text>
    </svg>
    <figcaption>A call is in the money when the stock is above the strike price: the right to buy at 50 is worth something when the stock costs more. A put is in the money when the stock is below it. When the stock is exactly at the strike price, the option is at the money.</figcaption>
  </figure>
  <ul class="notice">
    <li>Intrinsic value is how far an option is in the money. It is never less than zero.</li>
    <li>Time value is the rest of the premium. Buyers pay it for the chance that the stock moves their way before expiration.</li>
    <li>Premium equals intrinsic value plus time value. With the stock at 57, a 50 call priced at 9 has 7 of intrinsic value and 2 of time value.</li>
    <li>Time value shrinks as expiration gets closer and is gone on the last day.</li>
  </ul>
  <p class="note"><b>Think of a call like a coupon to buy something for $50.</b> If the store price is $58, the coupon is worth $8. If the store price is $45, the coupon is worth nothing, because she would just pay $45. <b>Where it stops:</b> a coupon is free and an option is not. In the money means the option is worth something, not that she has made a profit.</p>
</section>

<section class="block">
  <h2>Profit and loss at expiration</h2>
  <p>Pick one of the four positions, then drag the stock price to where it ends up on the last day.</p>
  <div class="lab">
    <div class="setup">
      <div>The option <b>ABC 50</b>call or put, one contract</div>
      <div>Premium <b>$3 a share</b>$300 for the contract</div>
    </div>
    <p class="muted">This option and its premium are made up for the example.</p>
    <div class="presets" id="l7-pos">
      <button type="button" class="chip" data-side="buy" data-type="call">Buy a call</button>
      <button type="button" class="chip" data-side="sell" data-type="call">Sell a call</button>
      <button type="button" class="chip" data-side="buy" data-type="put">Buy a put</button>
      <button type="button" class="chip" data-side="sell" data-type="put">Sell a put</button>
    </div>
    <div class="slider">
      <label for="l7-price"><span>Stock price at expiration</span><output id="l7-price-out" for="l7-price"></output></label>
      <input type="range" id="l7-price" min="30" max="70" step="1" value="58">
    </div>
    <figure class="fig"><div id="l7-chart"></div></figure>
    <div class="results">
      <div class="result"><span class="result-l">Profit or loss</span><span class="result-v" id="l7-pl"></span><span class="result-s" id="l7-pl-s"></span></div>
      <div class="result"><span class="result-l">Option is worth</span><span class="result-v" id="l7-worth"></span><span class="result-s">Intrinsic value of the contract</span></div>
      <div class="result"><span class="result-l">Most she can make</span><span class="result-v" id="l7-gain"></span><span class="result-s" id="l7-gain-s"></span></div>
      <div class="result"><span class="result-l">Most she can lose</span><span class="result-v" id="l7-loss"></span><span class="result-s" id="l7-loss-s"></span></div>
    </div>
    <p class="aha" id="l7-aha"></p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>A buyer&rsquo;s loss stops at the premium, whatever the stock does.</li>
    <li>A seller&rsquo;s gain stops at the premium. The seller of a call who does not own the stock has no limit on her loss.</li>
    <li>For breakeven, think &ldquo;call up, put down&rdquo;: add the premium to a call&rsquo;s strike price, and subtract it from a put&rsquo;s.</li>
    <li>Buyer and seller are mirror images. Every dollar one makes, the other loses.</li>
  </ul>
  <p class="note"><b>Think of the seller like an insurance company.</b> She collects a small payment up front and keeps it most of the time. Once in a while she has to pay out far more than she took in. <b>Where it stops:</b> an insurance company spreads its risk over thousands of customers. One option seller may have it all on one stock.</p>
</section>

<section class="block">
  <h2>Options with stock she already owns</h2>
  <p>Options are not only for betting on a price. Two common uses start with stock already in the account.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 112" role="img" aria-label="Two ways to use an option with stock she owns. A protective put: own the stock and buy a put, which sets a floor under her losses and costs the premium. A covered call: own the stock and sell a call, which brings in the premium and caps her gain at the strike price.">
      <rect class="d-box d-key" x="4" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="85" y="24" text-anchor="middle">Protective put</text>
      <text class="d-l" x="85" y="48" text-anchor="middle">Own stock + buy a put</text>
      <text class="d-s" x="85" y="70" text-anchor="middle">Sets a floor under losses</text>
      <text class="d-s" x="85" y="90" text-anchor="middle">Costs the premium</text>
      <rect class="d-box" x="174" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="255" y="24" text-anchor="middle">Covered call</text>
      <text class="d-l" x="255" y="48" text-anchor="middle">Own stock + sell a call</text>
      <text class="d-s" x="255" y="70" text-anchor="middle">Brings in the premium</text>
      <text class="d-s" x="255" y="90" text-anchor="middle">Caps the gain at the strike</text>
    </svg>
    <figcaption>A protective put works like insurance: she pays a premium, and if the stock falls she can still sell at the strike price. A covered call trades away gains above the strike price in exchange for income today.</figcaption>
  </figure>
  <ul class="notice">
    <li>A call is covered when the seller owns the shares she may have to deliver. Without the shares it is uncovered, also called naked.</li>
    <li>A covered call gives only a little protection. If the stock falls, the premium is all that softens the loss.</li>
  </ul>
  <p class="note"><b>Think of a protective put like phone insurance.</b> She pays a little now so that a bad drop does not cost her the full amount. <b>Where it stops:</b> the put does not replace what she lost. It lets her sell at the strike price, so she still takes the fall down to that price, plus the premium she paid.</p>
</section>

<section class="block">
  <h2>Matching the option to the client</h2>
  <p>The right position depends on what she expects and how much she can afford to lose.</p>
  <div class="clients">
    <div class="client"><span class="fit">Buy a call</span><b>Expects the stock to rise</b>She wants to risk a small, known amount. If she is wrong, she loses the premium and nothing more.</div>
    <div class="client"><span class="fit">Buy a put on stock she owns</span><b>Has a large gain and fears a drop</b>She wants a floor under the price without selling her shares.</div>
    <div class="client"><span class="fit">Sell a call on stock she owns</span><b>Expects the stock to stay flat</b>She wants extra income and accepts giving up gains above the strike price.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l7-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l7-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 12 (Options).</p>
    <p class="muted">Tracker topics: Options.</p>
    <p class="muted">Not covered here: spreads, straddles and other two-option positions, index options, opening an options account, margin and taxes. Chapter 12 teaches them.</p>
    <p><a href="#lesson-8">Next: Lesson 8, The economy</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), usd = F.usd;
    const priceEl = q('#l7-price');
    const K = M.STRIKE, PR = M.PREMIUM, COST = PR * M.SIZE;
    let type = 'call', side = 'buy';
    const limit = v => v === Infinity ? 'No limit' : usd(v);

    /* Chart: stock price left to right, profit above the zero line and loss below it */
    const X0 = 48, X1 = 312, P_LO = 30, P_HI = 70, Y0 = 85, RANGE = 2000, HALF = 66;
    const cx = p => X0 + (p - P_LO) / (P_HI - P_LO) * (X1 - X0);
    const cy = v => Y0 - Math.max(-RANGE, Math.min(RANGE, v)) / RANGE * HALF;
    function chart(price, pl, be) {
      const f = v => v.toFixed(1), at = p => f(cx(p)) + ',' + f(cy(M.profit(type, side, K, PR, p)));
      const name = (side === 'buy' ? 'Buying' : 'Selling') + ' the 50 ' + type;
      const result = pl > 0 ? 'a profit of ' + usd(pl) : pl < 0 ? 'a loss of ' + usd(-pl) : 'no profit and no loss';
      return `<svg viewBox="0 0 320 172" role="img" aria-label="${name}: profit and loss at expiration for stock prices from 30 to 70 dollars. With the stock at ${price} dollars the result is ${result}. Breakeven is ${be} dollars.">` +
        `<text class="d-s" x="4" y="30">Profit</text><text class="d-s" x="4" y="${Y0 + 4}">$0</text><text class="d-s" x="4" y="146">Loss</text>` +
        `<line class="d-ghost" x1="${f(cx(K))}" y1="16" x2="${f(cx(K))}" y2="154"/>` +
        `<text class="d-s" x="${f(cx(K))}" y="11" text-anchor="middle">Strike 50</text>` +
        `<line class="d-axis" x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}"/>` +
        `<polyline class="d-line d-acc" points="${at(P_LO)} ${at(K)} ${at(P_HI)}"/>` +
        `<circle class="d-fill" cx="${f(cx(be))}" cy="${Y0}" r="3.5"/>` +
        `<text class="d-s" x="${X0}" y="168">$30</text><text class="d-s" x="${X1}" y="168" text-anchor="end">$70</text>` +
        `<text class="d-s" x="${f(cx(be))}" y="168" text-anchor="middle">Breakeven ${be}</text>` +
        `<circle class="d-dot" cx="${f(cx(price))}" cy="${f(cy(pl))}" r="7"/></svg>`;
    }

    function draw() {
      const price = +priceEl.value, intr = M.intrinsic(type, K, price), worth = intr * M.SIZE;
      const pl = M.profit(type, side, K, PR, price), be = M.breakeven(type, K, PR);
      const gain = M.maxGain(type, side, K, PR), loss = M.maxLoss(type, side, K, PR);
      const deal = type === 'call' ? 'buy' : 'sell', must = type === 'call' ? 'sell' : 'buy', worse = type === 'call' ? 'higher' : 'lower';
      q('#l7-price-out').textContent = usd(price);
      q('#l7-chart').innerHTML = chart(price, pl, be);
      q('#l7-pl').textContent = pl > 0 ? '+' + usd(pl) : usd(pl);
      q('#l7-pl-s').textContent = pl > 0 ? 'A profit' : pl < 0 ? 'A loss' : 'Breakeven: no profit, no loss';
      q('#l7-worth').textContent = usd(worth);
      q('#l7-gain').textContent = limit(gain);
      q('#l7-gain-s').textContent = side === 'sell' ? 'The premium she was paid' : type === 'call' ? 'The stock has no ceiling' : 'If the stock falls to zero';
      q('#l7-loss').textContent = limit(loss);
      q('#l7-loss-s').textContent = side === 'buy' ? 'The premium she paid' : type === 'call' ? 'The stock has no ceiling' : 'If the stock falls to zero';

      q('#l7-aha').textContent = side === 'buy'
        ? (intr === 0 ? `The stock ended at ${usd(price)}, so the right to ${deal} at $50 is worth nothing and she lets it expire. She loses the ${usd(COST)} she paid, and no more.`
          : pl < 0 ? `The right to ${deal} at $50 a stock worth ${usd(price)} is worth ${usd(worth)}. That is less than the ${usd(COST)} she paid, so she is down ${usd(-pl)}.`
          : pl === 0 ? `The right to ${deal} at $50 a stock worth ${usd(price)} is worth ${usd(worth)}, exactly what she paid. This is the breakeven price.`
          : `The right to ${deal} at $50 a stock worth ${usd(price)} is worth ${usd(worth)}. After the ${usd(COST)} premium she is ahead ${usd(pl)}.`)
        : (intr === 0 ? `The stock ended at ${usd(price)}, so the ${type} expires unused. She keeps the whole ${usd(COST)} premium, which is the most she can ever make.`
          : pl > 0 ? `She must ${must} at $50 a stock worth ${usd(price)}, which costs her ${usd(worth)}. The ${usd(COST)} premium still leaves her ahead ${usd(pl)}.`
          : pl === 0 ? `She must ${must} at $50 a stock worth ${usd(price)}, which costs her ${usd(worth)}, exactly the premium she was paid. This is the breakeven price.`
          : `She must ${must} at $50 a stock worth ${usd(price)}, which costs her ${usd(worth)}. The ${usd(COST)} premium does not cover it, so she is down ${usd(-pl)}, and every dollar ${worse} adds $100.`);

      root.querySelectorAll('#l7-pos .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.type === type && c.dataset.side === side));
    }
    priceEl.addEventListener('input', draw);
    q('#l7-pos').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { type = c.dataset.type; side = c.dataset.side; draw(); } });

    F.glossary(q('#l7-gloss'), [
      ['Call', 'An option that gives its buyer the right to buy a stock at a set price.'],
      ['Put', 'An option that gives its buyer the right to sell a stock at a set price.'],
      ['Holder', 'The buyer of an option, who has a right and no obligation.'],
      ['Writer', 'The seller of an option, who is paid the premium and takes on an obligation.'],
      ['Premium', 'The price of an option, quoted per share and paid by the buyer to the seller.'],
      ['Strike price', 'The set price at which the stock changes hands if the option is used. Also called the exercise price.'],
      ['Expiration', 'The last day an option can be used.'],
      ['Exercise', 'To use an option: the holder of a call buys the stock, and the holder of a put sells it.'],
      ['In the money', 'Worth something if used now: the stock is above a call\u2019s strike price or below a put\u2019s.'],
      ['Intrinsic value', 'The amount an option is in the money, which is never less than zero.'],
      ['Time value', 'The part of the premium above intrinsic value, paid for the time left until expiration.'],
      ['Breakeven', 'The stock price at which a position neither makes nor loses money.'],
      ['Covered call', 'A call sold by someone who owns the shares she may have to deliver.'],
      ['Protective put', 'A put bought on stock the buyer owns, to limit the loss if the price falls.']
    ]);

    F.quiz(q('#l7-quiz'), [
      { topic: 'who must buy', q: 'Who is obligated to buy the stock if the option is exercised?',
        opts: ['The buyer of a call', 'The seller of a call', 'The buyer of a put', 'The seller of a put'], a: 3,
        why: 'The buyer of a put has the right to sell, so the seller of that put must buy. Buyers have rights. Sellers have obligations.' },
      { topic: 'call breakeven', q: 'An investor buys 1 XYZ Jan 50 call at 3. What is her breakeven price at expiration?',
        opts: ['47', '50', '53', '56'], a: 2,
        why: 'Call up: add the premium to the strike price. At 53 the call is worth 3, exactly what she paid.' },
      { topic: 'buyer maximum loss', q: 'She buys 1 XYZ Jan 50 call at 3. What is the most she can lose?',
        opts: ['$3', '$300', '$5,000', 'There is no limit'], a: 1,
        why: 'A buyer can lose only the premium. The premium is $3 a share and one contract covers 100 shares, so $300.' },
      { topic: 'intrinsic and time value', q: 'A stock is trading at 46. A 50 put on it has a premium of 6. How does the premium split?',
        opts: ['6 of intrinsic value and no time value', '4 of intrinsic value and 2 of time value', '2 of intrinsic value and 4 of time value', 'No intrinsic value and 6 of time value'], a: 1,
        why: 'The put is in the money by 4, because the right to sell at 50 beats the market price of 46. The other 2 is time value.' },
      { topic: 'unlimited loss', q: 'Which position has no limit on its possible loss?',
        opts: ['Buying a call', 'Buying a put', 'Selling a put', 'Selling a call without owning the stock'], a: 3,
        why: 'The seller must deliver stock at the strike price, and a stock has no ceiling. A put seller\u2019s loss stops when the stock reaches zero.' },
      { topic: 'protective put', q: 'A client owns 100 shares with a large gain. She fears a drop but wants to keep the stock. Which fits best?',
        opts: ['Sell a put', 'Buy a put', 'Sell a call', 'Buy a call'], a: 1,
        why: 'A put lets her sell at the strike price however far the stock falls. Selling a call would bring in only the premium as protection.' }
    ]);

    draw();
  }
});
