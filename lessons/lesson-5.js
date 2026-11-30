/* Lesson 5: Stocks in depth */
Foundations.register({
  id: 'lesson-5', n: 5,

  math: {
    // The made-up preferred stock in the lab: 10,000 shares, $100 par, 6% dividend
    SHARES: 10000, PAR: 100, RATE: 6,
    // One year of preferred dividends, in dollars
    annualPreferred(shares, par, ratePct) { return shares * par * ratePct / 100; },
    // What preferred must receive this year before common gets anything
    preferredOwed(annual, yearsSkipped, cumulative) { return cumulative ? annual * (yearsSkipped + 1) : annual; },
    // Hand out the cash: preferred first, then common. "short" is what preferred did not get.
    split(cash, owed) {
      const preferred = Math.min(cash, owed);
      return { preferred, common: cash - preferred, short: owed - preferred };
    },
    // Common shares received for one share of convertible preferred
    conversionRatio(par, conversionPrice) { return par / conversionPrice; },
    // Total votes one holder has under cumulative voting
    cumulativeVotes(shares, seats) { return shares * seats; }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 5 of 9 \u00b7 about 15 minutes</p>
  <h1>Stocks in depth</h1>
  <p class="lede">Common stock is the owner&rsquo;s share: a vote, no promises and no ceiling. Preferred stock gives up the vote and the upside for a fixed dividend that is paid first, so it acts more like a bond than a stock.</p>
</header>

<section class="block">
  <h2>Counting the shares</h2>
  <p>A company&rsquo;s shares are counted three ways. Here is an example company.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 140" role="img" aria-label="An example company. Authorized shares: 1,000,000, the most it may ever sell. Issued shares: 600,000, sold to investors so far. Outstanding shares: 550,000, still held by investors. The 50,000 share gap between issued and outstanding is treasury stock.">
      <text class="d-t" x="4" y="13">Authorized: 1,000,000</text>
      <rect class="d-ghost" x="4" y="19" width="332" height="14" rx="3"/>
      <text class="d-s" x="4" y="46">The most the company may ever sell</text>
      <text class="d-t" x="4" y="62">Issued: 600,000</text>
      <rect class="d-bar ink" x="4" y="68" width="199" height="14" rx="3"/>
      <text class="d-s" x="4" y="95">Sold to investors so far</text>
      <text class="d-t" x="4" y="111">Outstanding: 550,000</text>
      <rect class="d-bar" x="4" y="117" width="183" height="14" rx="3"/>
      <rect class="d-ghost" x="187" y="117" width="16" height="14" rx="3"/>
      <text class="d-s" x="210" y="128">Treasury stock: 50,000</text>
    </svg>
    <figcaption>Treasury stock is stock the company sold and later bought back. Issued minus treasury equals outstanding. Treasury shares get no vote and no dividend. These numbers are made up.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Common and preferred, side by side</h2>
  <p>Both are ownership, but they make very different deals.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 192" role="img" aria-label="A table comparing common and preferred stock. Vote: common votes and elects the board, preferred usually has no vote. Dividend: common varies and can be skipped, preferred is fixed and paid before common. If the company fails: common is paid last, preferred is paid ahead of common but behind all lenders. Price follows: company profits for common, interest rates for preferred.">
      <text class="d-t" x="160" y="14" text-anchor="middle">Common</text>
      <text class="d-t" x="279" y="14" text-anchor="middle">Preferred</text>

      <text class="d-l" x="4" y="46">Vote</text>
      <rect class="d-box" x="104" y="24" width="112" height="36" rx="5"/><text class="d-t" x="160" y="39" text-anchor="middle">Yes</text><text class="d-s" x="160" y="53" text-anchor="middle">elects the board</text>
      <rect class="d-box d-key" x="223" y="24" width="112" height="36" rx="5"/><text class="d-t" x="279" y="46" text-anchor="middle">Usually none</text>

      <text class="d-l" x="4" y="88">Dividend</text>
      <rect class="d-box" x="104" y="66" width="112" height="36" rx="5"/><text class="d-t" x="160" y="81" text-anchor="middle">Varies</text><text class="d-s" x="160" y="95" text-anchor="middle">can be skipped</text>
      <rect class="d-box d-key" x="223" y="66" width="112" height="36" rx="5"/><text class="d-t" x="279" y="81" text-anchor="middle">Fixed</text><text class="d-s" x="279" y="95" text-anchor="middle">paid before common</text>

      <text class="d-l" x="4" y="130">If it fails</text>
      <rect class="d-box" x="104" y="108" width="112" height="36" rx="5"/><text class="d-t" x="160" y="130" text-anchor="middle">Paid last</text>
      <rect class="d-box d-key" x="223" y="108" width="112" height="36" rx="5"/><text class="d-t" x="279" y="123" text-anchor="middle">Ahead of common</text><text class="d-s" x="279" y="137" text-anchor="middle">behind all lenders</text>

      <text class="d-l" x="4" y="172">Price follows</text>
      <rect class="d-box" x="104" y="150" width="112" height="36" rx="5"/><text class="d-t" x="160" y="172" text-anchor="middle">Company profits</text>
      <rect class="d-box d-key" x="223" y="150" width="112" height="36" rx="5"/><text class="d-t" x="279" y="172" text-anchor="middle">Interest rates</text>
    </svg>
    <figcaption>A preferred dividend is stated as a percentage of par, which is often $100. A 6% preferred with $100 par pays $6 a share each year, in good years and great ones alike.</figcaption>
  </figure>
  <h3>Kinds of preferred</h3>
  <ul class="notice">
    <li>Cumulative: skipped dividends pile up, and all of them must be paid before common gets anything.</li>
    <li>Convertible: the holder can swap each share for a set number of common shares. With $100 par and a $25 conversion price, that is 4 common shares.</li>
    <li>Callable: the company can buy the shares back at a set price. It tends to do so after rates fall, so callable preferred pays a higher dividend to make up for it.</li>
    <li>Participating: the holder can receive an extra dividend in a very good year.</li>
  </ul>
</section>

<section class="block">
  <h2>What happens after a skipped dividend</h2>
  <p>A company with preferred stock has had some lean years. Choose the kind of preferred, the number of years skipped and the cash the board pays out this year.</p>
  <div class="lab">
    <div class="setup">
      <div>Preferred stock <b>10,000 shares</b>6% dividend on $100 par</div>
      <div>Preferred dividend <b>$60,000</b>each year</div>
    </div>
    <p class="muted">This company and its numbers are made up for the example.</p>
    <div>
      <p class="group-label">Kind of preferred</p>
      <div class="presets" id="l5-type">
        <button type="button" class="chip" data-c="1">Cumulative</button>
        <button type="button" class="chip" data-c="0">Non-cumulative</button>
      </div>
    </div>
    <div>
      <p class="group-label">Years of dividends skipped before this one</p>
      <div class="presets" id="l5-skipped">
        <button type="button" class="chip" data-y="0">None</button>
        <button type="button" class="chip" data-y="1">1 year</button>
        <button type="button" class="chip" data-y="2">2 years</button>
        <button type="button" class="chip" data-y="3">3 years</button>
      </div>
    </div>
    <div class="slider">
      <label for="l5-cash"><span>Dividends the board pays this year</span><output id="l5-cash-out" for="l5-cash"></output></label>
      <input type="range" id="l5-cash" min="0" max="400000" step="10000" value="100000">
    </div>
    <div class="bars">
      <h3>Who gets the cash</h3>
      <div><div class="bar-head"><span>Preferred stockholders</span><b id="l5-pref"></b></div><div class="track"><span class="bar plain" id="l5-pref-bar" style="left:0"></span></div></div>
      <div><div class="bar-head"><span>Common stockholders</span><b id="l5-com"></b></div><div class="track"><span class="bar ink" id="l5-com-bar" style="left:0"></span></div></div>
    </div>
    <div class="results">
      <div class="result"><span class="result-l">Preferred comes first for</span><span class="result-v" id="l5-owed"></span><span class="result-s" id="l5-owed-s"></span></div>
      <div class="result"><span class="result-l" id="l5-short-l"></span><span class="result-v" id="l5-short"></span><span class="result-s" id="l5-short-s"></span></div>
    </div>
    <p class="aha" id="l5-aha"></p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>A skipped preferred dividend is not a default. A skipped bond interest payment is.</li>
    <li>Cumulative preferred must be caught up in full before common gets a cent.</li>
    <li>Preferred prices fall when interest rates rise, the same way bond prices do.</li>
    <li>Stockholders elect the board. The board decides whether to pay a dividend. Stockholders never vote on dividends.</li>
  </ul>
</section>

<section class="block">
  <h2>How the vote is counted</h2>
  <p>One share gives one vote for each open seat on the board. An investor owns 100 shares and three seats are open. There are two ways to count her votes.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 108" role="img" aria-label="An investor with 100 shares votes for three board seats. Under statutory voting she can give at most 100 votes to each seat. Under cumulative voting she has 300 votes in total and can place them anywhere, including all 300 on one seat.">
      <rect class="d-box" x="4" y="4" width="162" height="100" rx="6"/>
      <text class="d-t" x="85" y="22" text-anchor="middle">Statutory voting</text>
      <rect class="d-ghost" x="15" y="32" width="44" height="30" rx="4"/><text class="d-t" x="37" y="52" text-anchor="middle">100</text>
      <rect class="d-ghost" x="63" y="32" width="44" height="30" rx="4"/><text class="d-t" x="85" y="52" text-anchor="middle">100</text>
      <rect class="d-ghost" x="111" y="32" width="44" height="30" rx="4"/><text class="d-t" x="133" y="52" text-anchor="middle">100</text>
      <text class="d-s" x="85" y="78" text-anchor="middle">Seat 1, seat 2, seat 3</text>
      <text class="d-l" x="85" y="95" text-anchor="middle">At most 100 per seat</text>
      <rect class="d-box" x="174" y="4" width="162" height="100" rx="6"/>
      <text class="d-t" x="255" y="22" text-anchor="middle">Cumulative voting</text>
      <rect class="d-box d-key" x="185" y="32" width="44" height="30" rx="4"/><text class="d-t" x="207" y="52" text-anchor="middle">300</text>
      <rect class="d-ghost" x="233" y="32" width="44" height="30" rx="4"/><text class="d-t" x="255" y="52" text-anchor="middle">0</text>
      <rect class="d-ghost" x="281" y="32" width="44" height="30" rx="4"/><text class="d-t" x="303" y="52" text-anchor="middle">0</text>
      <text class="d-s" x="255" y="78" text-anchor="middle">Seat 1, seat 2, seat 3</text>
      <text class="d-l" x="255" y="95" text-anchor="middle">300 placed anywhere</text>
    </svg>
    <figcaption>Both methods give her 300 votes in total. Cumulative voting lets her stack them on one candidate, which gives small stockholders a better chance of winning a seat.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>The four dividend dates</h2>
  <p>A cash dividend has four dates. The one that matters to a buyer is the ex-dividend date: the first day the stock trades without the dividend.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 104" role="img" aria-label="A timeline of a cash dividend. First the declaration date, when the board announces the dividend. Then the ex-dividend date and the record date, which fall on the same day. To get the dividend, buy by the business day before. Last, the payable date, when the cash goes out.">
      <line class="d-axis" x1="16" y1="52" x2="324" y2="52"/>
      <circle class="d-fill" cx="46" cy="52" r="6"/>
      <text class="d-t" x="46" y="34" text-anchor="middle">Declaration</text>
      <text class="d-s" x="46" y="72" text-anchor="middle">Board</text>
      <text class="d-s" x="46" y="86" text-anchor="middle">announces it</text>
      <line class="d-line d-dash" x1="150" y1="42" x2="150" y2="62"/>
      <text class="d-s" x="146" y="72" text-anchor="end">Buy by the</text>
      <text class="d-s" x="146" y="86" text-anchor="end">day before</text>
      <circle class="d-acc-fill" cx="196" cy="52" r="7"/>
      <text class="d-t" x="196" y="20" text-anchor="middle">Ex-dividend date</text>
      <text class="d-t" x="196" y="34" text-anchor="middle">and record date</text>
      <text class="d-s" x="196" y="72" text-anchor="middle">Owners on</text>
      <text class="d-s" x="196" y="86" text-anchor="middle">record get paid</text>
      <circle class="d-fill" cx="298" cy="52" r="6"/>
      <text class="d-t" x="298" y="34" text-anchor="middle">Payable</text>
      <text class="d-s" x="298" y="72" text-anchor="middle">Cash</text>
      <text class="d-s" x="298" y="86" text-anchor="middle">goes out</text>
    </svg>
    <figcaption>A stock trade settles one business day after it is made. Buy the day before the record date and she is an owner on the record date. Buy on the ex-dividend date or later and the seller keeps the dividend.</figcaption>
  </figure>
  <ul class="notice">
    <li>The board sets the declaration, record and payable dates. The ex-dividend date is set by market rules, not by the company.</li>
    <li>For a normal cash dividend, the ex-dividend date is the record date itself when that is a business day. Older study material puts it one business day earlier, from when trades took two days to settle.</li>
    <li>On the ex-dividend date the stock usually opens lower by about the amount of the dividend.</li>
    <li>Cash dividends are taxed in the year they are paid. Qualified dividends, which cover most dividends from US companies held long enough, are taxed at the lower capital gains rates.</li>
  </ul>
</section>

<section class="block">
  <h2>Rights and warrants</h2>
  <p>Both let the holder buy new stock from the company at a set price. They differ in who gets them, how long they last and where the price is set.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 112" role="img" aria-label="Rights go to current stockholders, last a few weeks, and have a price below the market price. Warrants come attached to a new bond or preferred stock, last for years, and have a price above the market price when issued.">
      <rect class="d-box" x="4" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="85" y="24" text-anchor="middle">Rights</text>
      <text class="d-l" x="85" y="48" text-anchor="middle">For current stockholders</text>
      <text class="d-s" x="85" y="70" text-anchor="middle">Last a few weeks</text>
      <text class="d-s" x="85" y="90" text-anchor="middle">Price below the market</text>
      <rect class="d-box" x="174" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="255" y="24" text-anchor="middle">Warrants</text>
      <text class="d-l" x="255" y="48" text-anchor="middle">Attached to a new bond</text>
      <text class="d-s" x="255" y="70" text-anchor="middle">Last for years</text>
      <text class="d-s" x="255" y="90" text-anchor="middle">Price above the market</text>
    </svg>
    <figcaption>The price for a warrant is above the market price on the day it is issued. It only becomes worth using if the stock climbs past it.</figcaption>
  </figure>
  <ul class="notice">
    <li>When a company sells more shares, each current stockholder&rsquo;s slice gets smaller. A preemptive right lets her buy enough new shares to keep the same slice.</li>
    <li>A warrant is a sweetener. Adding it to a new bond or preferred stock lets the company pay a lower rate.</li>
    <li>Neither one votes or receives dividends. Both can be sold to another investor.</li>
  </ul>
</section>

<section class="block">
  <h2>Matching the stock to the client</h2>
  <p>The right kind of stock depends on whether she wants growth, income or some of each.</p>
  <div class="clients">
    <div class="client"><span class="fit">Common stock</span><b>Wants growth, has many years</b>She can live with big price swings in exchange for the chance of a much higher return.</div>
    <div class="client"><span class="fit">Preferred stock</span><b>Wants steady income</b>She accepts little growth, and a price that falls when interest rates rise, for a fixed dividend.</div>
    <div class="client"><span class="fit">Convertible preferred</span><b>Wants income now and some growth</b>She takes a lower dividend in exchange for the choice to swap into common stock if it climbs.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l5-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l5-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 4 (Equity Securities).</p>
    <p class="muted">Tracker topics: Equity securities.</p>
    <p class="muted">Not covered here: stock splits, American depositary receipts (ADRs) and restricted stock. Chapter 4 teaches them.</p>
    <p><a href="#lesson-6">Next: Lesson 6, Packaged products</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), usd = F.usd;
    const cashEl = q('#l5-cash');
    const ANNUAL = M.annualPreferred(M.SHARES, M.PAR, M.RATE), MAX = 400000;
    let cumulative = true, skipped = 2;
    const years = n => n === 1 ? '1 skipped year' : n + ' skipped years';

    function draw() {
      const cash = +cashEl.value;
      const owed = M.preferredOwed(ANNUAL, skipped, cumulative), s = M.split(cash, owed), back = owed - ANNUAL;
      q('#l5-cash-out').textContent = usd(cash);
      q('#l5-pref').textContent = usd(s.preferred); q('#l5-pref-bar').style.width = s.preferred / MAX * 100 + '%';
      q('#l5-com').textContent = usd(s.common); q('#l5-com-bar').style.width = s.common / MAX * 100 + '%';
      q('#l5-owed').textContent = usd(owed);
      q('#l5-owed-s').textContent = back > 0 ? `This year\u2019s ${usd(ANNUAL)} plus ${usd(back)} from ${years(skipped)}`
        : cumulative || skipped === 0 ? `This year\u2019s dividend only` : `This year\u2019s dividend only. The skipped years are not owed.`;
      q('#l5-short-l').textContent = cumulative ? 'Still owed to preferred' : 'Preferred goes without';
      q('#l5-short').textContent = usd(s.short);
      q('#l5-short-s').textContent = s.short === 0 ? 'Preferred is paid in full'
        : cumulative ? 'Carried forward to next year' : 'Gone for good, never made up';

      const tail = s.common > 0 ? `Common gets the remaining ${usd(s.common)}.` : 'Nothing is left for common.';
      q('#l5-aha').textContent =
        cash === 0 ? (cumulative ? `The board pays nothing. This is not a default, but the full ${usd(owed)} carries forward and stays ahead of common.`
          : `The board pays nothing. This is not a default, and this year\u2019s preferred dividend is gone for good.`)
        : s.short > 0 ? (cumulative ? `Preferred comes first for ${usd(owed)}, so all ${usd(cash)} goes to preferred and common gets nothing. The other ${usd(s.short)} carries forward.`
          : `This year\u2019s ${usd(ANNUAL)} preferred dividend comes first, so all ${usd(cash)} goes to preferred and common gets nothing.`)
        : skipped === 0 ? `No dividends were skipped. Preferred gets its ${usd(ANNUAL)} first. ${tail}`
        : cumulative ? `Preferred is caught up in full: ${usd(owed)}, counting ${years(skipped)}. ${tail}`
        : `The ${years(skipped)} are gone. Preferred gets only this year\u2019s ${usd(ANNUAL)}. ${tail}`;

      root.querySelectorAll('#l5-type .chip').forEach(c => c.setAttribute('aria-pressed', (c.dataset.c === '1') === cumulative));
      root.querySelectorAll('#l5-skipped .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.y === skipped));
    }
    cashEl.addEventListener('input', draw);
    q('#l5-type').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { cumulative = c.dataset.c === '1'; draw(); } });
    q('#l5-skipped').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { skipped = +c.dataset.y; draw(); } });

    F.glossary(q('#l5-gloss'), [
      ['Authorized shares', 'The most shares a company is allowed to sell.'],
      ['Issued shares', 'Shares the company has sold to investors at some point.'],
      ['Outstanding shares', 'Issued shares that investors still hold: issued minus treasury stock.'],
      ['Treasury stock', 'Shares the company sold and later bought back, which get no vote and no dividend.'],
      ['Cumulative preferred', 'Preferred stock whose skipped dividends must all be paid before common gets any dividend.'],
      ['Convertible preferred', 'Preferred stock the holder can swap for a set number of common shares.'],
      ['Callable preferred', 'Preferred stock the company can buy back at a set price.'],
      ['Statutory voting', 'A voting method that limits a holder to one vote per share for each open seat.'],
      ['Cumulative voting', 'A voting method that lets a holder place all of her votes on one candidate or spread them out.'],
      ['Ex-dividend date', 'The first day a stock trades without its coming dividend.'],
      ['Record date', 'The day a company checks its list of owners to see who gets the dividend.'],
      ['Preemptive right', 'A current stockholder\u2019s right to buy new shares first and keep the same slice of the company.'],
      ['Right', 'A short-term chance for current stockholders to buy new shares below the market price.'],
      ['Warrant', 'A long-term chance to buy stock from the company at a price set above the market price when issued.']
    ]);

    F.quiz(q('#l5-quiz'), [
      { topic: 'outstanding shares', q: 'A company is authorized to sell 1,000,000 shares. It has issued 600,000 and bought back 50,000. How many shares are outstanding?',
        opts: ['50,000', '550,000', '600,000', '950,000'], a: 1,
        why: 'Outstanding is issued minus treasury stock: 600,000 minus 50,000 is 550,000. The authorized number does not matter here.' },
      { topic: 'cumulative preferred', q: 'A 6% cumulative preferred stock with $100 par has skipped its dividend for two years. How much per share must it pay this year before common gets any dividend?',
        opts: ['$6', '$12', '$18', '$24'], a: 2,
        why: 'It owes $6 for each of the two skipped years plus $6 for this year, which is $18.' },
      { topic: 'cumulative voting', q: 'An investor owns 100 shares and three board seats are open. Under cumulative voting, what is the most she can give one candidate?',
        opts: ['33 votes', '100 votes', '300 votes', '900 votes'], a: 2,
        why: 'She has 100 shares times three seats, or 300 votes, and cumulative voting lets her put all of them on one candidate.' },
      { topic: 'ex-dividend date', q: 'A cash dividend has a record date of Thursday. Every day that week is a business day. What is the last day to buy the stock in a regular trade and still get the dividend?',
        opts: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], a: 1,
        why: 'The ex-dividend date is the record date, Thursday. A trade settles one business day later, so she must buy by Wednesday to be an owner on Thursday.' },
      { topic: 'rights and warrants', q: 'Which statement about rights and warrants is true?',
        opts: ['Rights last for years and warrants last a few weeks', 'Both pay dividends until they are used', 'Rights are short-term with a price below the market, and warrants are long-term with a price above it', 'Rights go to bond buyers and warrants go to current stockholders'], a: 2,
        why: 'Rights give current stockholders a few weeks to buy below the market price. Warrants last for years and start with a price above the market.' },
      { topic: 'preferred and interest rates', q: 'Interest rates rise. What most likely happens to the price of a preferred stock?',
        opts: ['It rises', 'It falls', 'It does not change', 'It returns to par'], a: 1,
        why: 'A preferred dividend is fixed, like a bond\u2019s interest. When new investments pay more, the old fixed payment is worth less, so the price falls.' }
    ]);

    draw();
  }
});
