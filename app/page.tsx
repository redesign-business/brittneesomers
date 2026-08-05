const ctaHref = "mailto:homes@brittneesomers.com?subject=Let's%20plan%20my%20move";

const testimonials = [
  {
    family: "The Orr Family",
    quote:
      "Brittnee was nothing short of amazing. She was so patient and the nicest person to work with. So happy with our process of buying a house. 10/10 recommend!",
  },
  {
    family: "The Taylor Family",
    quote:
      "She made the whole experience as pleasant and problem-free as possible. You'll be so pleased with her professionalism and attention to detail.",
  },
  {
    family: "The Arevalo Family",
    quote:
      "Her patience, kindness, and understanding throughout the process were remarkable. Above all, her professionalism truly set her apart.",
  },
  {
    family: "The Crowley Family",
    quote:
      "Her kindness, patience, and expertise made all the difference. Thanks to Brittnee, we now have our dream home.",
  },
];

const faqs = [
  {
    question: "Where do you work?",
    answer:
      "I serve Dayton, Virginia City, Carson City, Gardnerville, Minden, Reno, and the surrounding Northern Nevada communities.",
  },
  {
    question: "Can you help if I'm moving from out of town?",
    answer:
      "Absolutely. From video walkthroughs to honest neighborhood insight, I make it easier to understand your options before you make the drive.",
  },
  {
    question: "What can sellers expect?",
    answer:
      "A thoughtful plan built around strategic pricing, professional photography, staged marketing, clear communication, and strong negotiation.",
  },
  {
    question: "Do you offer a buyer resource?",
    answer:
      "Yes. My free Homebuyer Guide gives you a clear place to begin and helps you move forward with more confidence.",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Brittnee Somers home">
          <img
            src="/images/brittnee-logo-400-x-300-px--3-410e64e3b6.png"
            alt="Brittnee Somers"
          />
        </a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#services">Work with me</a>
          <a href="#community">Community</a>
        </div>
        <a className="button buttonSmall" href={ctaHref}>
          Plan your move
        </a>
      </nav>

      <header className="hero" id="top">
        <div className="heroPhoto">
          <img
            src="/images/nvfinals2-45-8432723bb5.jpg"
            alt="Brittnee Somers, Northern Nevada Realtor"
          />
          <span className="photoTag">Dayton local. Nevada REALTOR.</span>
        </div>
        <div className="heroCopy">
          <p className="eyebrow">Real estate with heart and hometown know-how</p>
          <h1>Your move just got <em>easier.</em></h1>
          <p className="heroText">
            Honest advice, steady guidance, and a local connection for your next
            chapter in Northern Nevada.
          </p>
          <a className="button" href={ctaHref}>
            Plan your move <span aria-hidden="true">-&gt;</span>
          </a>
          <div className="heroNote">
            <strong>NV LIC #S.195629</strong>
            <span>Dayton + surrounding communities</span>
          </div>
        </div>
      </header>

      <div className="ticker" aria-label="Service highlights">
        <span>Local perspective</span><i />
        <span>Clear communication</span><i />
        <span>Low-pressure guidance</span><i />
        <span>Heart, hustle, high standards</span>
      </div>

      <section className="intro" id="about">
        <div className="introCopy">
          <p className="eyebrow">Meet your go-to gal for Northern Nevada</p>
          <h2>A house matters. How you feel getting there matters, too.</h2>
          <p>
            I&apos;m Brittnee: local REALTOR, wife, mom, and proud community
            connector. I take a relaxed, no-pressure approach to helping you
            find more than an address. Together, we&apos;ll find the place that fits
            your family, lifestyle, and sense of community.
          </p>
          <blockquote>
            &ldquo;Some even call me the unofficial Mayor of Dayton.&rdquo;
          </blockquote>
        </div>
        <div className="portraitWrap">
          <div className="sunburst" aria-hidden="true" />
          <img
            src="/images/nvfinals2-44-23826a38df.jpg"
            alt="Brittnee in Northern Nevada"
          />
          <span className="scribble">Rooted here</span>
        </div>
      </section>

      <section className="reviews" aria-labelledby="reviews-title">
        <div className="reviewsImage">
          <img
            src="/images/bailey-alexander-vkqzgxjesju-unsplash-1--00c28c06fc.jpg"
            alt="Warm, welcoming Nevada home interior"
          />
          <div className="ratingStamp">
            <span>5.0</span>
            <b>★★★★★</b>
            <small>Client stories</small>
          </div>
        </div>
        <div className="reviewsCopy">
          <p className="eyebrow">The word from home</p>
          <h2 id="reviews-title">Kind words from four happy families.</h2>
          <div className="reviewGrid">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.family}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption>{testimonial.family}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="sectionHeading">
          <p className="eyebrow">Two paths. One steady guide.</p>
          <h2>Let&apos;s make your next move feel like the right one.</h2>
        </div>
        <article className="serviceCard buyer">
          <img
            src="/images/nevadahome60-4574f61773.jpg"
            alt="Nevada Home Finder professionals discussing a home"
          />
          <div>
            <span>01 / Buyers</span>
            <h3>Find your place in Northern Nevada.</h3>
            <p>
              From defining what you need to writing a strong offer, you&apos;ll
              have a clear plan, candid market insight, and hands-on support.
            </p>
          </div>
        </article>
        <article className="serviceCard seller">
          <div>
            <span>02 / Sellers</span>
            <h3>Show your home at its very best.</h3>
            <p>
              Strategic pricing, professional photography, staged marketing,
              and focused negotiation come together for a confident sale.
            </p>
          </div>
          <img
            src="/images/britthomefinder10-8f27863c5b.jpg"
            alt="Preparing a beautiful home for sale"
          />
        </article>
      </section>

      <section className="community" id="community">
        <div className="communityImage">
          <img
            src="/images/img_4476-ccb56db3d2.jpg"
            alt="Brittnee participating in a Dayton community ribbon cutting"
          />
          <span className="verticalLabel">Dayton, Nevada</span>
        </div>
        <div className="communityCopy">
          <p className="eyebrow">Community-backed credibility</p>
          <h2>Seven years showing up for Dayton.</h2>
          <p className="lead">
            Knowing a market is one thing. Being deeply invested in the people
            who call it home is another.
          </p>
          <div className="statRow">
            <strong>7</strong>
            <p>
              years on the Dayton Area Chamber of Commerce board, now serving
              as Vice President.
            </p>
          </div>
          <div className="communityList">
            <span>Local Parks Board</span>
            <span>Dayton Valley Days</span>
            <span>Dayton Moms Social</span>
            <span>The Hello Culture</span>
          </div>
        </div>
      </section>

      <section className="team">
        <div className="teamCopy">
          <p className="eyebrow">More expertise at the table</p>
          <h2>Backed by a team with 40+ years of combined experience.</h2>
          <p>
            As part of the Nevada Home Finder Group at eXp Realty, I bring you
            the advantage of specialized roles, a broad professional network,
            and a more complete view of the market, all while keeping your
            experience personal.
          </p>
          <div className="proofLine">
            <span>40+</span>
            <b>Years of combined real estate experience</b>
          </div>
          <img
            className="expLogo"
            src="/images/exp-realty---black-01-89e2388215.png"
            alt="eXp Realty"
          />
        </div>
        <div className="teamImage">
          <img
            src="/images/nevadahome09-9791ab9042.jpg"
            alt="The five-person Nevada Home Finder team"
          />
          <span>Nevada Home Finder Group</span>
        </div>
      </section>

      <section className="faq">
        <div className="faqImage">
          <img
            src="/images/_tdr4946-0694493826.jpg"
            alt="The open landscape of Dayton, Nevada"
          />
          <div>
            <p>Minutes from Carson City</p>
            <p>Along the Carson River</p>
            <p>Room to breathe</p>
          </div>
        </div>
        <div className="faqCopy">
          <p className="eyebrow">Before we get moving</p>
          <h2>A few good questions.</h2>
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}<span>+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="finalCta" id="connect">
        <img
          src="/images/hi_10_29_2020-237-6708fb1cc6.jpg"
          alt="Welcome home card and house keys"
        />
        <div className="finalOverlay" />
        <div className="finalCopy">
          <p className="eyebrow">Your Northern Nevada chapter starts here</p>
          <h2>Ready to feel at home?</h2>
          <p>Tell me what&apos;s next. I&apos;ll help you find the clearest way there.</p>
          <a className="button buttonLight" href={ctaHref}>
            Plan your move <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </section>

      <footer>
        <img
          src="/images/brittnee-logo-400-x-300-px--4-9b90a063b4.png"
          alt="Brittnee Somers Realtor"
        />
        <p>Serving Dayton, Nevada and surrounding areas.</p>
        <div>
          <a href="mailto:homes@brittneesomers.com">homes@brittneesomers.com</a>
          <a href="tel:7757218211">775-721-8211</a>
          <span>NV LIC #S.195629</span>
        </div>
      </footer>

      <style>{`
        :root { --ink:#183c35; --cream:#f5efe4; --peach:#eaa58b; --sun:#f4c85f; --white:#fffdf8; --line:rgba(24,60,53,.2); }
        * { box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        body { margin:0; background:var(--cream); color:var(--ink); font-family:Arial, Helvetica, sans-serif; }
        a { color:inherit; text-decoration:none; }
        img { display:block; width:100%; }
        .nav { height:94px; display:flex; align-items:center; justify-content:space-between; padding:12px 4vw; background:var(--cream); border-bottom:1px solid var(--line); position:relative; z-index:5; }
        .brand img { width:142px; height:68px; object-fit:contain; }
        .navLinks { display:flex; gap:36px; font-size:12px; text-transform:uppercase; letter-spacing:1.8px; font-weight:700; }
        .navLinks a:hover { opacity:.55; }
        .button { display:inline-flex; align-items:center; justify-content:center; gap:26px; background:var(--ink); color:white; padding:17px 24px; min-width:190px; text-transform:uppercase; letter-spacing:1.7px; font-size:11px; font-weight:800; border:1px solid var(--ink); transition:.2s ease; }
        .button:hover { background:var(--peach); border-color:var(--peach); color:var(--ink); transform:translateY(-2px); }
        .buttonSmall { min-width:auto; padding:14px 20px; }
        .hero { min-height:calc(100vh - 94px); display:grid; grid-template-columns:53% 47%; }
        .heroPhoto { position:relative; min-height:650px; overflow:hidden; }
        .heroPhoto img { height:100%; object-fit:cover; object-position:center 35%; }
        .photoTag { position:absolute; left:26px; bottom:26px; background:var(--white); padding:12px 16px; text-transform:uppercase; letter-spacing:1.4px; font-size:10px; font-weight:800; }
        .heroCopy { padding:8vw 7vw; display:flex; flex-direction:column; align-items:flex-start; justify-content:center; background:var(--sun); position:relative; overflow:hidden; }
        .heroCopy:after { content:"NV"; position:absolute; font:bold 280px Georgia,serif; color:rgba(255,255,255,.16); right:-25px; bottom:-58px; pointer-events:none; }
        .eyebrow { text-transform:uppercase; font-size:11px; letter-spacing:2.5px; font-weight:800; margin:0 0 22px; }
        h1,h2,h3 { font-family:Georgia, 'Times New Roman', serif; font-weight:400; margin:0; line-height:.98; letter-spacing:-2px; }
        h1 { font-size:clamp(64px,7.2vw,112px); max-width:650px; }
        h1 em { display:block; font-weight:400; }
        .heroText { max-width:520px; font-size:18px; line-height:1.65; margin:30px 0; }
        .heroNote { margin-top:45px; padding-top:20px; border-top:1px solid rgba(24,60,53,.35); width:100%; display:flex; justify-content:space-between; font-size:10px; text-transform:uppercase; letter-spacing:1.3px; }
        .ticker { padding:16px 4vw; background:var(--ink); color:white; display:flex; align-items:center; justify-content:center; gap:28px; text-transform:uppercase; font-size:10px; letter-spacing:2px; white-space:nowrap; overflow:hidden; }
        .ticker i { width:5px; height:5px; border-radius:50%; background:var(--sun); flex:none; }
        .intro { display:grid; grid-template-columns:1.05fr .95fr; gap:8vw; align-items:center; padding:130px 9vw; overflow:hidden; }
        .introCopy h2,.sectionHeading h2,.reviews h2,.community h2,.team h2,.faq h2,.finalCta h2 { font-size:clamp(48px,5.5vw,82px); }
        .introCopy>p:not(.eyebrow),.teamCopy>p { max-width:600px; font-size:17px; line-height:1.75; margin:30px 0; }
        .introCopy blockquote { margin:38px 0 0; color:#b54f38; font:italic 25px Georgia,serif; }
        .portraitWrap { position:relative; padding:35px; }
        .portraitWrap img { aspect-ratio:4/5; object-fit:cover; position:relative; z-index:1; }
        .sunburst { position:absolute; inset:-90px; background:repeating-conic-gradient(var(--sun) 0deg 8deg,transparent 8deg 18deg); opacity:.45; }
        .scribble { position:absolute; right:-25px; bottom:6px; z-index:2; color:#b54f38; background:var(--cream); padding:10px 18px; transform:rotate(-6deg); font:italic 28px Georgia,serif; }
        .reviews { display:grid; grid-template-columns:38% 62%; background:var(--white); }
        .reviewsImage { position:relative; min-height:850px; }
        .reviewsImage>img { height:100%; object-fit:cover; }
        .ratingStamp { position:absolute; top:36px; right:-60px; width:132px; height:132px; background:var(--peach); border-radius:50%; display:flex; flex-direction:column; align-items:center; justify-content:center; transform:rotate(7deg); }
        .ratingStamp span { font:42px Georgia,serif; }
        .ratingStamp b { font-size:12px; letter-spacing:2px; }
        .ratingStamp small { text-transform:uppercase; margin-top:5px; letter-spacing:1px; }
        .reviewsCopy { padding:100px 7vw 85px 9vw; }
        .reviewGrid { display:grid; grid-template-columns:1fr 1fr; margin-top:55px; border-top:1px solid var(--line); border-left:1px solid var(--line); }
        figure { margin:0; padding:30px; border-right:1px solid var(--line); border-bottom:1px solid var(--line); }
        .stars { color:#b54f38; letter-spacing:3px; font-size:11px; }
        figure blockquote { margin:18px 0 25px; font:16px/1.6 Georgia,serif; }
        figcaption { text-transform:uppercase; letter-spacing:1.8px; font-size:10px; font-weight:800; }
        .services { padding:130px 7vw; background:#dfe6df; }
        .sectionHeading { max-width:900px; margin:0 auto 80px; text-align:center; }
        .serviceCard { max-width:1160px; margin:0 auto 34px; display:grid; grid-template-columns:1fr 1fr; min-height:490px; background:var(--white); box-shadow:0 15px 50px rgba(24,60,53,.08); }
        .serviceCard img { height:100%; object-fit:cover; min-height:490px; }
        .serviceCard>div { padding:65px; display:flex; flex-direction:column; justify-content:center; }
        .serviceCard span { text-transform:uppercase; letter-spacing:2px; font-size:10px; font-weight:800; color:#b54f38; }
        .serviceCard h3 { font-size:48px; margin:22px 0; }
        .serviceCard p { font-size:16px; line-height:1.7; }
        .community { display:grid; grid-template-columns:1fr 1fr; background:var(--peach); }
        .communityImage { position:relative; min-height:750px; padding:55px 0 55px 55px; }
        .communityImage img { height:100%; object-fit:cover; }
        .verticalLabel { position:absolute; left:19px; bottom:55px; writing-mode:vertical-rl; transform:rotate(180deg); text-transform:uppercase; letter-spacing:2px; font-size:10px; font-weight:800; }
        .communityCopy { padding:100px 8vw; display:flex; flex-direction:column; justify-content:center; }
        .lead { font:21px/1.55 Georgia,serif; margin:30px 0; max-width:560px; }
        .statRow { border-top:1px solid rgba(24,60,53,.35); border-bottom:1px solid rgba(24,60,53,.35); padding:22px 0; display:flex; align-items:center; gap:28px; }
        .statRow strong { font:76px Georgia,serif; }
        .statRow p { max-width:360px; font-size:13px; line-height:1.5; }
        .communityList { display:flex; flex-wrap:wrap; gap:10px; margin-top:28px; }
        .communityList span { border:1px solid var(--ink); padding:9px 12px; border-radius:30px; text-transform:uppercase; font-size:9px; letter-spacing:1px; }
        .team { display:grid; grid-template-columns:45% 55%; align-items:center; padding:120px 8vw; gap:8vw; background:var(--ink); color:white; }
        .proofLine { display:flex; align-items:center; gap:22px; border-top:1px solid rgba(255,255,255,.3); border-bottom:1px solid rgba(255,255,255,.3); padding:20px 0; }
        .proofLine span { color:var(--sun); font:70px Georgia,serif; }
        .proofLine b { max-width:190px; text-transform:uppercase; letter-spacing:1.4px; font-size:11px; line-height:1.5; }
        .expLogo { width:95px; margin-top:28px; filter:invert(1); }
        .teamImage { position:relative; }
        .teamImage img { aspect-ratio:1/1.07; object-fit:cover; border:12px solid var(--white); transform:rotate(2deg); }
        .teamImage span { position:absolute; right:-12px; bottom:-22px; background:var(--sun); color:var(--ink); padding:15px 20px; text-transform:uppercase; letter-spacing:1.5px; font-size:10px; font-weight:800; transform:rotate(-2deg); }
        .faq { display:grid; grid-template-columns:.9fr 1.1fr; min-height:750px; }
        .faqImage { position:relative; }
        .faqImage img { height:100%; object-fit:cover; }
        .faqImage>div { position:absolute; left:25px; right:25px; bottom:25px; background:rgba(245,239,228,.93); padding:18px; display:flex; justify-content:space-around; }
        .faqImage p { margin:0; text-transform:uppercase; font-size:9px; letter-spacing:1.3px; font-weight:800; }
        .faqCopy { padding:100px 8vw; }
        details { border-top:1px solid var(--line); }
        details:last-child { border-bottom:1px solid var(--line); }
        summary { list-style:none; cursor:pointer; padding:24px 0; display:flex; justify-content:space-between; font:21px Georgia,serif; }
        summary::-webkit-details-marker { display:none; }
        summary span { font:26px Arial,sans-serif; }
        details[open] summary span { transform:rotate(45deg); }
        details p { margin:-5px 40px 25px 0; line-height:1.65; font-size:14px; }
        .finalCta { position:relative; min-height:670px; display:flex; align-items:center; justify-content:center; text-align:center; color:white; padding:70px 20px; overflow:hidden; }
        .finalCta>img,.finalOverlay { position:absolute; inset:0; height:100%; object-fit:cover; }
        .finalOverlay { background:rgba(24,60,53,.72); }
        .finalCopy { position:relative; max-width:800px; }
        .finalCopy p:not(.eyebrow) { font:20px Georgia,serif; margin:25px 0 35px; }
        .buttonLight { background:var(--sun); color:var(--ink); border-color:var(--sun); }
        footer { min-height:190px; padding:35px 5vw; display:grid; grid-template-columns:1fr 1fr 1fr; align-items:center; gap:30px; background:var(--cream); font-size:11px; text-transform:uppercase; letter-spacing:1.2px; }
        footer>img { width:160px; height:100px; object-fit:contain; }
        footer>p { text-align:center; }
        footer>div { display:flex; flex-direction:column; align-items:flex-end; gap:8px; }
        @media (max-width: 850px) {
          .nav { height:76px; padding:8px 20px; }
          .brand img { width:105px; height:55px; }
          .navLinks { display:none; }
          .buttonSmall { font-size:9px; padding:11px 13px; }
          .hero { grid-template-columns:1fr; }
          .heroPhoto { min-height:58vh; }
          .heroCopy { padding:70px 25px; min-height:580px; }
          h1 { font-size:64px; }
          .heroNote { flex-direction:column; gap:8px; }
          .ticker { justify-content:flex-start; }
          .intro,.reviews,.community,.team,.faq { grid-template-columns:1fr; }
          .intro { padding:90px 25px; gap:70px; }
          .portraitWrap { padding:18px; }
          .reviewsImage { min-height:480px; }
          .ratingStamp { right:20px; top:auto; bottom:-45px; }
          .reviewsCopy { padding:90px 20px 60px; }
          .reviewGrid { grid-template-columns:1fr; }
          .services { padding:90px 18px; }
          .serviceCard { grid-template-columns:1fr; }
          .serviceCard img { min-height:340px; }
          .serviceCard>div { padding:42px 28px; }
          .serviceCard h3 { font-size:40px; }
          .seller>div { order:2; }
          .seller>img { order:1; }
          .communityImage { min-height:500px; padding:25px 0 25px 25px; }
          .communityCopy { padding:80px 25px; }
          .team { padding:90px 25px 110px; }
          .teamImage { margin-top:25px; }
          .faqImage { min-height:470px; }
          .faqImage>div { gap:8px; flex-wrap:wrap; }
          .faqCopy { padding:80px 25px; }
          footer { grid-template-columns:1fr; text-align:center; }
          footer>img { margin:auto; }
          footer>div { align-items:center; }
        }
        @media (max-width: 440px) {
          .heroCopy:after { font-size:190px; }
          h1 { font-size:53px; }
          .introCopy h2,.sectionHeading h2,.reviews h2,.community h2,.team h2,.faq h2,.finalCta h2 { font-size:44px; }
          .reviewGrid { margin-top:40px; }
          figure { padding:25px 20px; }
          .proofLine span { font-size:58px; }
          .finalCta { min-height:580px; }
        }
      `}</style>
    </main>
  );
}
