/* Lesson 4: The bond families */
Foundations.register({
  id: 'lesson-4', n: 4,

  math: {
    // Federal marginal income tax rates for 2026, in percent
    BRACKETS: [10, 12, 22, 24, 32, 35, 37],
    // Illustrative yields for the two taxable bonds in the lab, in percent
    CORP: 5, TSY: 4.5,
    // The taxable yield that leaves the same amount after federal tax as a tax-free yield
    taxEquivalentYield(muniPct, bracketPct) { return muniPct / (1 - bracketPct / 100); },
    // What a taxable yield leaves after federal tax
    afterTaxYield(taxablePct, bracketPct) { return taxablePct * (1 - bracketPct / 100); },
    // The tax rate at which a tax-free yield and a taxable yield leave the same amount
    breakEvenBracket(muniPct, taxablePct) { return (1 - muniPct / taxablePct) * 100; },
    // Dollars a year from a yield on an amount invested
    keptPerYear(yieldPct, amount) { return amount * yieldPct / 100; }
  },

  html: `
<header>
  <p class="eyebrow">Lesson 4 of 9 \u00b7 about 15 minutes</p>
  <h1>The bond families</h1>
  <p class="lede">Every bond is a loan, but the borrower changes two things: who stands behind the promise to repay, and who taxes the interest. Safer backing and lighter taxes both mean a lower stated yield, so bonds can only be compared fairly after tax.</p>
</header>

<section class="block">
  <h2>Four families, four borrowers</h2>
  <p>Bonds are grouped by who borrows the money. Start by asking what stands behind each promise.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 196" role="img" aria-label="Four bond families. Corporate bonds: a company borrows, backed by its assets or only its promise. Treasury securities: the US government borrows, backed by its full faith and credit. Agency securities: federal agencies and sponsored firms borrow, and the backing varies. Municipal bonds: states, cities and districts borrow, backed by taxes or fees.">
      <rect class="d-box" x="4" y="4" width="332" height="42" rx="6"/>
      <text class="d-t" x="14" y="21">Corporate bonds</text>
      <text class="d-s" x="14" y="37">A company. Backed by its assets or only its promise.</text>
      <rect class="d-box d-key" x="4" y="52" width="332" height="42" rx="6"/>
      <text class="d-t" x="14" y="69">Treasury securities</text>
      <text class="d-s" x="14" y="85">The US government, with its full faith and credit.</text>
      <rect class="d-box" x="4" y="100" width="332" height="42" rx="6"/>
      <text class="d-t" x="14" y="117">Agency securities</text>
      <text class="d-s" x="14" y="133">Federal agencies and sponsored firms. Backing varies.</text>
      <rect class="d-box" x="4" y="148" width="332" height="42" rx="6"/>
      <text class="d-t" x="14" y="165">Municipal bonds</text>
      <text class="d-s" x="14" y="181">States, cities and districts. Backed by taxes or fees.</text>
    </svg>
    <figcaption>Full faith and credit means the US government pledges its power to tax and borrow. Treasuries are treated as having almost no credit risk, so they usually pay the lowest yield for a given length.</figcaption>
  </figure>
  <h3>Look closely at agencies</h3>
  <ul class="notice">
    <li>Ginnie Mae (GNMA) is part of the government. Its securities carry the direct US guarantee, like Treasuries.</li>
    <li>Fannie Mae (FNMA) and Freddie Mac (FHLMC) are government-sponsored companies. They have been in federal conservatorship since 2008 and lack the direct US guarantee.</li>
    <li>All three are known for pass-through certificates: pools of home loans that pass the homeowners&rsquo; monthly payments of interest and principal on to investors.</li>
    <li>Homeowners pay off early when rates fall, so the investor gets money back sooner and must reinvest it at lower rates. This is prepayment risk.</li>
  </ul>
</section>

<section class="block">
  <h2>Treasuries come in three lengths</h2>
  <p>The name tells you how long the loan lasts. The longer the name runs on this chart, the more the price moves when rates change.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 150" role="img" aria-label="Treasury bills last one year or less and pay no coupon. Treasury notes last 2 to 10 years. Treasury bonds last more than 10 years, up to 30. Notes and bonds pay interest every six months.">
      <text class="d-t" x="4" y="14">Bills</text>
      <rect class="d-bar" x="4" y="20" width="22" height="12" rx="3"/>
      <text class="d-s" x="4" y="46">One year or less. No coupon: bought below par.</text>
      <text class="d-t" x="4" y="66">Notes</text>
      <rect class="d-bar" x="4" y="72" width="112" height="12" rx="3"/>
      <text class="d-s" x="4" y="98">2 to 10 years. Interest every six months.</text>
      <text class="d-t" x="4" y="118">Bonds</text>
      <rect class="d-bar" x="4" y="124" width="332" height="12" rx="3"/>
      <text class="d-s" x="4" y="148">Over 10 years, up to 30. Interest every six months.</text>
    </svg>
    <figcaption>A bill pays no interest along the way. The investor buys it below par and is repaid par, and the difference is the interest. TIPS are a fourth kind: the principal rises with inflation, so the interest payments rise too.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>Who taxes the interest</h2>
  <p>Interest can be taxed twice: once by the federal government and once by the state or city. Each family gets a different deal.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 204" role="img" aria-label="A table of who taxes bond interest. Corporate: taxed federally, taxed by states. Treasury: taxed federally, exempt from state and local tax. Municipal: exempt federally, and usually exempt from state tax if you live in the issuing state. Mortgage agencies Ginnie Mae, Fannie Mae and Freddie Mac: taxed at both levels. Other agencies such as the Home Loan Banks and Farm Credit: taxed federally, exempt from state and local tax.">
      <text class="d-s" x="204" y="14" text-anchor="middle">Federal</text>
      <text class="d-s" x="291" y="14" text-anchor="middle">State and local</text>
      <line class="d-axis" x1="4" y1="22" x2="336" y2="22"/>

      <text class="d-t" x="4" y="45">Corporate</text>
      <rect class="d-ghost" x="164" y="28" width="80" height="28" rx="5"/><text class="d-l" x="204" y="46" text-anchor="middle">Taxed</text>
      <rect class="d-ghost" x="251" y="28" width="80" height="28" rx="5"/><text class="d-l" x="291" y="46" text-anchor="middle">Taxed</text>

      <text class="d-t" x="4" y="81">Treasury</text>
      <rect class="d-ghost" x="164" y="64" width="80" height="28" rx="5"/><text class="d-l" x="204" y="82" text-anchor="middle">Taxed</text>
      <rect class="d-box d-key" x="251" y="64" width="80" height="28" rx="5"/><text class="d-t" x="291" y="82" text-anchor="middle">Exempt</text>

      <text class="d-t" x="4" y="112">Municipal</text>
      <text class="d-s" x="4" y="126">if you live in the state</text>
      <rect class="d-box d-key" x="164" y="100" width="80" height="28" rx="5"/><text class="d-t" x="204" y="118" text-anchor="middle">Exempt</text>
      <rect class="d-box d-key" x="251" y="100" width="80" height="28" rx="5"/><text class="d-t" x="291" y="118" text-anchor="middle">Exempt</text>

      <text class="d-t" x="4" y="148">Mortgage agencies</text>
      <text class="d-s" x="4" y="162">Ginnie, Fannie, Freddie</text>
      <rect class="d-ghost" x="164" y="136" width="80" height="28" rx="5"/><text class="d-l" x="204" y="154" text-anchor="middle">Taxed</text>
      <rect class="d-ghost" x="251" y="136" width="80" height="28" rx="5"/><text class="d-l" x="291" y="154" text-anchor="middle">Taxed</text>

      <text class="d-t" x="4" y="184">Other agencies</text>
      <text class="d-s" x="4" y="198">Home Loan, Farm Credit</text>
      <rect class="d-ghost" x="164" y="172" width="80" height="28" rx="5"/><text class="d-l" x="204" y="190" text-anchor="middle">Taxed</text>
      <rect class="d-box d-key" x="251" y="172" width="80" height="28" rx="5"/><text class="d-t" x="291" y="190" text-anchor="middle">Exempt</text>
    </svg>
    <figcaption>Governments mostly leave each other&rsquo;s bonds alone: states do not tax Treasury interest, and the federal government does not tax municipal interest. Corporate interest is taxed by both.</figcaption>
  </figure>
  <ul class="notice">
    <li>A municipal bond is usually free of state tax only for people who live in the state that issued it.</li>
    <li>Bonds from US territories (Puerto Rico, Guam and the US Virgin Islands) are tax-exempt in every state.</li>
    <li>The exemption covers interest only. If she sells a muni for more than she paid, the capital gain is taxable.</li>
    <li>There are exceptions. Some municipal interest counts under the alternative minimum tax, and some municipal bonds are fully taxable. Your STC course covers them.</li>
  </ul>
</section>

<section class="block">
  <h2>What do you keep after tax?</h2>
  <p>A client has $10,000 to lend. Pick her tax rate, set the muni&rsquo;s yield, and see which bond leaves her the most.</p>
  <div class="lab">
    <div class="setup">
      <div>Corporate bond pays <b>5.0%</b>taxed federally</div>
      <div>Treasury note pays <b>4.5%</b>taxed federally</div>
    </div>
    <p class="muted">These yields are made up for the example. The tax rates are the real federal marginal rates for 2026. A marginal rate is the rate on her last dollar of income.</p>
    <div>
      <p class="group-label">Her federal marginal tax rate</p>
      <div class="presets" id="l4-brackets">
        <button type="button" class="chip" data-b="10">10%</button>
        <button type="button" class="chip" data-b="12">12%</button>
        <button type="button" class="chip" data-b="22">22%</button>
        <button type="button" class="chip" data-b="24">24%</button>
        <button type="button" class="chip" data-b="32">32%</button>
        <button type="button" class="chip" data-b="35">35%</button>
        <button type="button" class="chip" data-b="37">37%</button>
      </div>
    </div>
    <div class="slider">
      <label for="l4-muni"><span>Municipal bond yield, tax-free</span><output id="l4-muni-out" for="l4-muni"></output></label>
      <input type="range" id="l4-muni" min="2" max="5" step="0.1" value="3.5">
    </div>
    <div class="bars">
      <h3>Yield she keeps after federal tax</h3>
      <div><div class="bar-head"><span>Corporate bond</span><b id="l4-corp"></b></div><div class="track"><span class="bar ink" id="l4-corp-bar" style="left:0"></span></div></div>
      <div><div class="bar-head"><span>Treasury note</span><b id="l4-tsy"></b></div><div class="track"><span class="bar ink" id="l4-tsy-bar" style="left:0"></span></div></div>
      <div><div class="bar-head"><span>Municipal bond</span><b id="l4-mun"></b></div><div class="track"><span class="bar plain" id="l4-mun-bar" style="left:0"></span></div></div>
    </div>
    <div class="results">
      <div class="result"><span class="result-l">Muni tax-equivalent yield</span><span class="result-v" id="l4-tey"></span><span class="result-s">What a taxable bond must pay to match the muni</span></div>
      <div class="result"><span class="result-l">Keeps the most</span><span class="result-v" id="l4-best"></span><span class="result-s" id="l4-best-s"></span></div>
    </div>
    <p class="aha" id="l4-aha"></p>
    <p class="muted">This lab counts federal tax only. State tax would help the Treasury note and an in-state muni, and hurt the corporate bond.</p>
  </div>
  <h3>What to notice</h3>
  <ul class="notice">
    <li>A lower yield is not always a worse deal. Compare what is left after tax.</li>
    <li>The muni&rsquo;s tax break is worth more as the tax rate climbs. At low rates the taxable bond wins.</li>
    <li>Tax-equivalent yield is the muni yield divided by (100% minus the tax rate).</li>
    <li>A muni inside an IRA wastes its tax break. The account is already sheltered, so she gives up yield for nothing.</li>
  </ul>
</section>

<section class="block">
  <h2>Two kinds of municipal bond</h2>
  <p>A muni is repaid from one of two places: taxes, or the money a project earns.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 112" role="img" aria-label="Two kinds of municipal bond. A general obligation bond is repaid from taxes, pays for things like schools and parks, and often needs voter approval. A revenue bond is repaid from the money a project earns, such as tolls and fees from toll roads and airports, and not from taxes.">
      <rect class="d-box" x="4" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="85" y="24" text-anchor="middle">General obligation</text>
      <text class="d-l" x="85" y="48" text-anchor="middle">Repaid from taxes</text>
      <text class="d-s" x="85" y="70" text-anchor="middle">Schools, parks, roads</text>
      <text class="d-s" x="85" y="90" text-anchor="middle">Voters often approve it</text>
      <rect class="d-box" x="174" y="4" width="162" height="104" rx="6"/>
      <text class="d-t" x="255" y="24" text-anchor="middle">Revenue</text>
      <text class="d-l" x="255" y="48" text-anchor="middle">Repaid from the project</text>
      <text class="d-s" x="255" y="70" text-anchor="middle">Toll roads, airports</text>
      <text class="d-s" x="255" y="90" text-anchor="middle">Tolls and fees, not taxes</text>
    </svg>
    <figcaption>A general obligation bond, or GO, is backed by the issuer&rsquo;s full faith, credit and taxing power. A revenue bond depends on one project earning enough, so it usually carries more risk and pays a little more.</figcaption>
  </figure>
</section>

<section class="block">
  <h2>The credit ladder for corporates</h2>
  <p>Companies can fail, so rating agencies grade how likely each one is to pay. The lower the grade, the more yield buyers demand.</p>
  <figure class="fig">
    <svg viewBox="0 0 340 118" role="img" aria-label="A rating scale. The top row shows Standard and Poor's grades and the bottom row shows Moody's grades. AAA, AA, A and BBB, or Aaa, Aa, A and Baa, are investment grade. BB, B and CCC, or Ba, B and Caa, and anything lower are high yield. Risk and yield rise from left to right.">
      <text class="d-t" x="101" y="14" text-anchor="middle">Investment grade</text>
      <text class="d-t" x="262" y="14" text-anchor="middle">High yield</text>
      <rect class="d-box" x="9" y="22" width="46" height="26"/><text class="d-l" x="32" y="39" text-anchor="middle">AAA</text>
      <rect class="d-box" x="55" y="22" width="46" height="26"/><text class="d-l" x="78" y="39" text-anchor="middle">AA</text>
      <rect class="d-box" x="101" y="22" width="46" height="26"/><text class="d-l" x="124" y="39" text-anchor="middle">A</text>
      <rect class="d-box" x="147" y="22" width="46" height="26"/><text class="d-l" x="170" y="39" text-anchor="middle">BBB</text>
      <rect class="d-ghost" x="193" y="22" width="46" height="26"/><text class="d-l" x="216" y="39" text-anchor="middle">BB</text>
      <rect class="d-ghost" x="239" y="22" width="46" height="26"/><text class="d-l" x="262" y="39" text-anchor="middle">B</text>
      <rect class="d-ghost" x="285" y="22" width="46" height="26"/><text class="d-l" x="308" y="39" text-anchor="middle">CCC</text>
      <rect class="d-box" x="9" y="54" width="46" height="26"/><text class="d-l" x="32" y="71" text-anchor="middle">Aaa</text>
      <rect class="d-box" x="55" y="54" width="46" height="26"/><text class="d-l" x="78" y="71" text-anchor="middle">Aa</text>
      <rect class="d-box" x="101" y="54" width="46" height="26"/><text class="d-l" x="124" y="71" text-anchor="middle">A</text>
      <rect class="d-box" x="147" y="54" width="46" height="26"/><text class="d-l" x="170" y="71" text-anchor="middle">Baa</text>
      <rect class="d-ghost" x="193" y="54" width="46" height="26"/><text class="d-l" x="216" y="71" text-anchor="middle">Ba</text>
      <rect class="d-ghost" x="239" y="54" width="46" height="26"/><text class="d-l" x="262" y="71" text-anchor="middle">B</text>
      <rect class="d-ghost" x="285" y="54" width="46" height="26"/><text class="d-l" x="308" y="71" text-anchor="middle">Caa</text>
      <line class="d-line d-acc" x1="193" y1="18" x2="193" y2="86"/>
      <text class="d-s" x="9" y="104">Safer, lower yield</text>
      <text class="d-s" x="331" y="104" text-anchor="end">Riskier, higher yield</text>
    </svg>
    <figcaption>The top row is the S&amp;P scale and the bottom row is Moody&rsquo;s. BBB and Baa are the lowest investment grades. BB or Ba and anything below is high yield, also called speculative or junk, and the scales keep going down past the ones shown.</figcaption>
  </figure>
  <ul class="notice">
    <li>A secured bond is backed by something the company owns, such as buildings (a mortgage bond) or planes and railcars (an equipment trust certificate).</li>
    <li>A debenture is backed only by the company&rsquo;s promise to pay.</li>
    <li>A subordinated debenture stands in line behind the other debentures, so it pays more.</li>
  </ul>
</section>

<section class="block">
  <h2>Matching the family to the client</h2>
  <p>The right family depends on her taxes, her need for safety and the risk she can take.</p>
  <div class="clients">
    <div class="client"><span class="fit">Municipal bonds</span><b>High tax rate, taxable account</b>The tax-free interest beats what a taxable bond leaves her, most of all with bonds from her own state.</div>
    <div class="client"><span class="fit">Treasuries</span><b>Safety comes first</b>She cannot accept a default. The direct US backing fits, and the interest escapes state tax.</div>
    <div class="client"><span class="fit">Corporate bonds</span><b>Wants more income, accepts credit risk</b>Investment grade suits most. High yield is only for someone who can afford to lose money.</div>
  </div>
</section>

<section class="block">
  <h2>Words to own</h2>
  <p class="muted">Read them once. Then hide the definitions, say each one out loud, and tap a word to check.</p>
  <div class="gloss-box" id="l4-gloss"></div>
</section>

<section class="block">
  <h2>Check yourself</h2>
  <div id="l4-quiz"></div>
</section>

<section class="block">
  <div class="endcard">
    <h3>In your STC course</h3>
    <p>This lesson supports Chapter 6 (Corporate Debt), Chapter 7 (Municipal Debt) and Chapter 8 (U.S. Treasury and Government Agency Debt).</p>
    <p class="muted">Tracker topics: Corporate debt; Municipal securities; US government and agency debt; Taxation.</p>
    <p><a href="#lesson-5">Next: Lesson 5, Stocks in depth</a></p>
  </div>
</section>
<footer>A study aid written for this course. It is simplified on purpose. Your STC materials are the authority on exam details.</footer>
`,

  init(root, F) {
    const M = this.math, q = sel => root.querySelector(sel), usd = F.usd;
    const muniEl = q('#l4-muni');
    const AMOUNT = 10000, SCALE = 20; // a 5% yield fills the bar
    let bracket = 24;
    const two = v => v.toFixed(2) + '%', one = v => v.toFixed(1) + '%';

    function draw() {
      const muni = +muniEl.value;
      const corp = M.afterTaxYield(M.CORP, bracket), tsy = M.afterTaxYield(M.TSY, bracket);
      const tey = M.taxEquivalentYield(muni, bracket), even = M.breakEvenBracket(muni, M.CORP);
      const kMuni = usd(M.keptPerYear(muni, AMOUNT)), kCorp = usd(M.keptPerYear(corp, AMOUNT));
      q('#l4-muni-out').textContent = one(muni);
      q('#l4-corp').textContent = two(corp); q('#l4-corp-bar').style.width = corp * SCALE + '%';
      q('#l4-tsy').textContent = two(tsy); q('#l4-tsy-bar').style.width = tsy * SCALE + '%';
      q('#l4-mun').textContent = two(muni); q('#l4-mun-bar').style.width = muni * SCALE + '%';
      q('#l4-tey').textContent = two(tey);
      const tie = Math.abs(muni - corp) < 0.005, muniWins = !tie && muni > corp;
      q('#l4-best').textContent = tie ? 'A tie' : muniWins ? 'Municipal' : 'Corporate';
      q('#l4-best-s').textContent = tie ? `${kMuni} a year on $10,000 from either one`
        : muniWins ? `${kMuni} a year on $10,000, against ${kCorp} from the corporate`
        : `${kCorp} a year on $10,000, against ${kMuni} from the muni`;
      q('#l4-aha').textContent =
        tie ? `At a ${bracket}% tax rate the ${one(muni)} muni and the 5.0% corporate leave her the same amount. This is the break-even point.`
        : muniWins ? `At a ${bracket}% tax rate the ${one(muni)} muni keeps more than the 5.0% corporate. A taxable bond would have to pay ${two(tey)} to match it.`
        : `At a ${bracket}% tax rate the 5.0% corporate still keeps more than the ${one(muni)} muni. The muni only wins once her tax rate is above ${one(even)}.`;
      root.querySelectorAll('#l4-brackets .chip').forEach(c => c.setAttribute('aria-pressed', +c.dataset.b === bracket));
    }
    muniEl.addEventListener('input', draw);
    q('#l4-brackets').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { bracket = +c.dataset.b; draw(); } });

    F.glossary(q('#l4-gloss'), [
      ['Full faith and credit', 'A government\u2019s pledge to use its power to tax and borrow to repay a debt.'],
      ['Treasury bill', 'A US government loan of one year or less that pays no coupon and is bought below par.'],
      ['Treasury note', 'A US government loan of 2 to 10 years that pays interest every six months.'],
      ['Treasury bond', 'A US government loan of more than 10 years, up to 30, that pays interest every six months.'],
      ['TIPS', 'A Treasury security whose principal rises and falls with inflation.'],
      ['Agency security', 'A bond issued by a federal agency or a government-sponsored company.'],
      ['Pass-through certificate', 'A share of a pool of home loans that passes the monthly interest and principal payments on to investors.'],
      ['Prepayment risk', 'The risk that homeowners repay their loans early, usually when rates fall, and return the investor\u2019s money sooner than planned.'],
      ['General obligation bond', 'A municipal bond backed by the issuer\u2019s full faith, credit and taxing power.'],
      ['Revenue bond', 'A municipal bond repaid only from the money a project earns, such as tolls or fees.'],
      ['Secured bond', 'A corporate bond backed by specific property the company owns.'],
      ['Debenture', 'A corporate bond backed only by the company\u2019s promise to pay.'],
      ['Investment grade', 'A rating of BBB or Baa and above, which marks a bond as lower in credit risk.'],
      ['Tax-equivalent yield', 'The taxable yield that leaves the same amount after tax as a tax-free municipal yield.']
    ]);

    F.quiz(q('#l4-quiz'), [
      { topic: 'Ginnie Mae guarantee', q: 'Which of these is backed by the full faith and credit of the US government?',
        opts: ['A Fannie Mae bond', 'A Ginnie Mae pass-through certificate', 'A Freddie Mac bond', 'A corporate bond rated AAA'], a: 1,
        why: 'Ginnie Mae is part of the government, so its securities carry the direct US guarantee. Fannie Mae and Freddie Mac are government-sponsored companies and do not.' },
      { topic: 'tax-equivalent yield', q: 'A client with a 32% federal tax rate is offered a municipal bond that yields 3.4%. What taxable yield would leave her the same amount?',
        opts: ['2.3%', '3.4%', '4.5%', '5.0%'], a: 3,
        why: 'Divide the muni yield by 100% minus the tax rate: 3.4% divided by 0.68 is 5.0%.' },
      { topic: 'Treasury interest taxes', q: 'How is the interest on a Treasury note taxed?',
        opts: ['It is free of all income tax', 'Taxed by the federal government, exempt from state and local tax', 'Exempt from federal tax, taxed by the state', 'Taxed by the federal government and by the state'], a: 1,
        why: 'Treasury interest is taxed federally, but states and cities may not tax it.' },
      { topic: 'general obligation bonds', q: 'What backs a general obligation bond?',
        opts: ['The tolls or fees from one project', 'A pool of home loans', 'The issuer\u2019s full faith, credit and taxing power', 'A guarantee from the US Treasury'], a: 2,
        why: 'A GO is repaid from taxes. A bond repaid from the tolls or fees of one project is a revenue bond.' },
      { topic: 'munis in an IRA', q: 'Which bond is the least suitable to hold inside an IRA?',
        opts: ['A corporate bond', 'A Treasury note', 'A Ginnie Mae pass-through certificate', 'A municipal bond'], a: 3,
        why: 'An IRA already shelters interest from tax each year, so the muni\u2019s tax break is wasted and she is left with its lower yield.' },
      { topic: 'bond ratings', q: 'A corporate bond is rated BB by S&P. How is it classed?',
        opts: ['Investment grade', 'High yield, below investment grade', 'In default', 'The highest grade'], a: 1,
        why: 'BBB is the lowest investment grade on the S&P scale. BB and below is high yield, also called speculative or junk.' }
    ]);

    draw();
  }
});
