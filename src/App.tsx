import { useEffect, useState } from 'react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', company: '', port: '', email: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(r => obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#060e1c] text-[#f0f4f8] overflow-x-hidden font-mono">

      {/* Noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-10 opacity-60"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
        }}
      />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 border-b border-[rgba(200,150,62,0.1)] backdrop-blur-md bg-[rgba(6,14,28,0.75)]">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 font-sans font-extrabold text-[26px] tracking-[0.25em] text-[#e8b84b] no-underline">
            <span className="text-[18px]">⚓</span> CHANDY
          </a>

          <ul className="hidden md:flex items-center gap-8 list-none">
            <li><a href="#how" className="text-[11px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">How It Works</a></li>
            <li><a href="#traffic" className="text-[11px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">Your Growth</a></li>
            <li><a href="#model" className="text-[11px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">Pricing</a></li>
            <li><a href="#ports" className="text-[11px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">Ports</a></li>
          </ul>

          <a href="#join" className="hidden md:inline-block bg-[#c8963e] text-[#060e1c] font-sans font-bold text-[12px] tracking-[0.1em] uppercase px-6 py-2.5 no-underline hover:bg-[#e8b84b] hover:-translate-y-0.5 transition-all duration-200">
            Join as Supplier
          </a>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-[#e8b84b] transition-transform duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#e8b84b] transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-[#e8b84b] transition-transform duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[rgba(6,14,28,0.97)] backdrop-blur-md border-b border-[rgba(200,150,62,0.1)] md:hidden">
            <ul className="flex flex-col px-6 py-4 gap-4 list-none">
              <li><a href="#how" onClick={() => setMobileMenuOpen(false)} className="text-[13px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline block py-2 hover:text-[#e8b84b] transition-colors">How It Works</a></li>
              <li><a href="#traffic" onClick={() => setMobileMenuOpen(false)} className="text-[13px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline block py-2 hover:text-[#e8b84b] transition-colors">Your Growth</a></li>
              <li><a href="#model" onClick={() => setMobileMenuOpen(false)} className="text-[13px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline block py-2 hover:text-[#e8b84b] transition-colors">Pricing</a></li>
              <li><a href="#ports" onClick={() => setMobileMenuOpen(false)} className="text-[13px] tracking-[0.15em] uppercase text-[#6b8aaa] no-underline block py-2 hover:text-[#e8b84b] transition-colors">Ports</a></li>
              <li><a href="#join" onClick={() => setMobileMenuOpen(false)} className="inline-block bg-[#c8963e] text-[#060e1c] font-sans font-bold text-[12px] tracking-[0.1em] uppercase px-6 py-2.5 no-underline hover:bg-[#e8b84b] transition-colors mt-2">Join as Supplier</a></li>
            </ul>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative flex flex-col px-6 md:px-12 pt-36 pb-0 overflow-hidden">
        {/* Wave lines */}
        <div className="absolute inset-0 overflow-hidden z-0 opacity-10">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="absolute -left-[20%] -right-[20%] h-px"
              style={{
                top: `${20 + i * 12}%`,
                background: 'linear-gradient(90deg, transparent, rgba(13,43,82,0.8), rgba(200,150,62,0.3), rgba(13,43,82,0.8), transparent)',
                animation: `waveDrift ${18 + (i % 3) * 4}s linear infinite`,
                animationDelay: `${-i * 4}s`,
              }}
            />
          ))}
        </div>

        {/* Compass bg */}
        <svg className="absolute -right-20 top-1/2 -translate-y-1/2 w-[760px] h-[760px] opacity-[0.13] animate-[compassSpin_120s_linear_infinite] z-0" viewBox="0 0 560 560" fill="none">
          {/* Circles */}
          <circle cx="280" cy="280" r="236" stroke="#c8963e" strokeWidth="1"/>
          <circle cx="280" cy="280" r="196" stroke="#c8963e" strokeWidth="0.6"/>
          <circle cx="280" cy="280" r="150" stroke="#c8963e" strokeWidth="0.5"/>
          <circle cx="280" cy="280" r="80"  stroke="#c8963e" strokeWidth="0.4"/>
          {/* Axes — stop before label zone (±260 from center = 280±260) */}
          <line x1="280" y1="44"  x2="280" y2="516" stroke="#c8963e" strokeWidth="0.8"/>
          <line x1="44"  y1="280" x2="516" y2="280" stroke="#c8963e" strokeWidth="0.8"/>
          <line x1="84"  y1="84"  x2="476" y2="476" stroke="#c8963e" strokeWidth="0.5"/>
          <line x1="476" y1="84"  x2="84"  y2="476" stroke="#c8963e" strokeWidth="0.5"/>
          {/* Arrows — tips stop at r=220, tails at r=100 */}
          <polygon points="280,60  285,180 280,165 275,180" fill="#c8963e"/>
          <polygon points="280,500 285,380 280,395 275,380" fill="#c8963e" opacity="0.6"/>
          <polygon points="500,280 380,275 395,280 380,285" fill="#c8963e" opacity="0.6"/>
          <polygon points="60,280  180,275 165,280 180,285" fill="#c8963e" opacity="0.6"/>
          {/* Labels — well outside arrows, near viewBox edge */}
          <text x="280" y="30"  textAnchor="middle" fontSize="18" fontWeight="bold" fill="#c8963e" fontFamily="serif">N</text>
          <text x="280" y="548" textAnchor="middle" fontSize="15" fill="#c8963e" fontFamily="serif" opacity="0.8">S</text>
          <text x="548" y="285" textAnchor="middle" fontSize="15" fill="#c8963e" fontFamily="serif" opacity="0.8">E</text>
          <text x="12"  y="285" textAnchor="middle" fontSize="15" fill="#c8963e" fontFamily="serif" opacity="0.8">W</text>
        </svg>

        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#c8963e] border border-[rgba(200,150,62,0.3)] px-3.5 py-1.5 mb-10 animate-[fadeUp_0.8s_ease_both]">
            <span className="w-[5px] h-[5px] bg-[#e8b84b] rounded-full animate-[blink_2s_ease_infinite]" />
            B2B PWA Platform · Maritime Supply
          </div>
          <h1 className="font-sans font-semibold text-[2rem] md:text-[2.75rem] lg:text-[3.5rem] leading-[1.25] tracking-[-0.01em] mb-6 animate-[fadeUp_0.8s_ease_0.1s_both]">
            We bring the sailors.
            <span className="block font-serif italic font-normal text-[#e8b84b]">You deliver the goods.</span>
          </h1>
          <p className="text-[14px] leading-[1.8] text-[#6b8aaa] max-w-[520px] mb-8 animate-[fadeUp_0.8s_ease_0.2s_both]">
            Chandy connects verified ship crews directly to port suppliers worldwide. We handle traffic, discovery, and demand — you focus on quality service and growing your reputation.
          </p>
          <div className="flex items-center gap-6 animate-[fadeUp_0.8s_ease_0.3s_both] mb-16">
            <a
              href="#join"
              className="inline-block bg-gradient-to-r from-[#c8963e] via-[#e8b84b] to-[#f5d685] text-[#060e1c] font-sans font-bold text-[13px] tracking-[0.08em] uppercase px-8 py-4 no-underline shadow-[0_4px_20px_rgba(200,150,62,0.4)] hover:shadow-[0_6px_28px_rgba(200,150,62,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              Register Your Port →
            </a>
            <a href="#how" className="text-[12px] tracking-[0.12em] uppercase text-[#6b8aaa] no-underline flex items-center gap-2 hover:text-[#f0f4f8] transition-colors">
              See how it works →
            </a>
          </div>
        </div>

        {/* Hero stats */}
        <div className="relative z-20 border-t border-[rgba(200,150,62,0.12)] grid grid-cols-2 md:grid-cols-4 animate-[fadeUp_0.8s_ease_0.5s_both]">
          {[
            { num: '100+', label: 'Target ports at launch' },
            { num: '$0', label: 'Cost to join now' },
            { num: '24/7', label: 'Crew demand, any timezone' },
            { num: 'PWA', label: 'No app required' },
          ].map((stat, i) => (
            <div key={i} className="px-6 md:px-10 py-7 border-r border-[rgba(200,150,62,0.08)] last:border-r-0">
              <span className="block font-sans font-extrabold text-[32px] text-[#e8b84b] leading-none">{stat.num}</span>
              <span className="block text-[10px] tracking-[0.15em] uppercase text-[#6b8aaa] mt-1.5">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-6 md:mx-12 mt-16 h-px bg-gradient-to-r from-transparent via-[rgba(200,150,62,0.15)] to-transparent" />

      {/* HOW IT WORKS */}
      <section className="relative px-6 md:px-12 py-20 md:py-28" id="how">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#c8963e] mb-5">
            <div className="w-8 h-px bg-[#c8963e]" />
            How It Works
          </div>
          <h2 className="font-sans font-semibold text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] leading-[1.28] tracking-tight mb-16 max-w-[640px]">
            Simple for sailors.<br />
            <span className="font-serif italic font-normal text-[#e8b84b]">Profitable for you.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 reveal">
            {[
              {
                step: '01',
                who: 'Sailor',
                title: 'Crew enters the port',
                desc: 'A sailor opens Chandy, enters their IMO number — vessel data fills automatically. They see all available suppliers in the current port instantly.',
                tag: 'We handle this',
              },
              {
                step: '02',
                who: 'Platform',
                title: 'Chandy surfaces your catalog',
                desc: 'Your products appear in search alongside competitors. Transparent pricing, photos, and ratings help crews choose. The best service wins — not the loudest pitch.',
                tag: 'We handle this',
              },
              {
                step: '03',
                who: 'You',
                title: 'You receive & fulfill orders',
                desc: 'Orders arrive directly in your supplier dashboard. Deliver on time, maintain quality, earn ratings. Higher ratings mean more visibility and more demand.',
                tag: 'Your job',
              },
            ].map((flow, i) => (
              <div key={i} className="bg-[rgba(10,22,40,0.6)] border border-[rgba(200,150,62,0.08)] p-10 relative group hover:border-[rgba(200,150,62,0.2)] hover:bg-[rgba(13,43,82,0.3)] transition-all duration-300">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#c8963e] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                <div className="font-sans font-extrabold text-[72px] text-[rgba(200,150,62,0.07)] leading-none mb-6 group-hover:text-[rgba(200,150,62,0.14)] transition-colors">{flow.step}</div>
                <span className={`inline-block text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 mb-4 font-bold ${
                  flow.tag === 'Your job'
                    ? 'bg-[rgba(200,150,62,0.15)] text-[#e8b84b] border border-[rgba(200,150,62,0.3)]'
                    : 'bg-[rgba(107,138,170,0.1)] text-[#6b8aaa] border border-[rgba(107,138,170,0.2)]'
                }`}>{flow.tag}</span>
                <div className="font-sans font-bold text-[20px] mb-3 leading-tight">{flow.title}</div>
                <p className="text-[13px] leading-[1.8] text-[#6b8aaa]">{flow.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-6 md:mx-12 h-px bg-gradient-to-r from-transparent via-[rgba(200,150,62,0.15)] to-transparent" />

      {/* TRAFFIC SECTION */}
      <section className="relative px-6 md:px-12 py-20 md:py-28" id="traffic">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#c8963e] mb-5">
            <div className="w-8 h-px bg-[#c8963e]" />
            Your Growth Engine
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center reveal">
            <div>
              <h2 className="font-sans font-semibold text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] leading-[1.28] tracking-tight mb-6">
                Stop chasing clients.<br />
                <span className="font-serif italic font-normal text-[#e8b84b]">Let them find you.</span>
              </h2>
              <p className="text-[14px] leading-[1.8] text-[#6b8aaa] mb-10">
                Right now, ship crews struggle to find reliable local suppliers. They rely on outdated contacts, WhatsApp chains, and Excel files. Chandy becomes their single source of truth — and your storefront to the world's fleet.
              </p>
              <ul className="list-none">
                {[
                  'Your catalog is visible to every crew entering your port',
                  'Verified sailors only — no noise, just real demand',
                  'Ratings build your reputation automatically over time',
                  'Repeat clients choose you by name, not by accident',
                  'Analytics show what crews need before they ask',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3.5 py-3.5 border-b border-[rgba(200,150,62,0.06)] text-[13px] text-[#d4e8f5] leading-relaxed">
                    <span className="text-[#c8963e] text-[16px] flex-shrink-0 mt-px">⌁</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mock supplier dashboard */}
            <div className="bg-[#0a1628] border border-[rgba(200,150,62,0.15)] overflow-hidden">
              <div className="bg-[rgba(6,14,28,0.8)] px-5 py-3 flex items-center justify-between border-b border-[rgba(200,150,62,0.1)]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#e05a3a]" />
                  <div className="w-2 h-2 rounded-full bg-[#e8b84b]" />
                  <div className="w-2 h-2 rounded-full bg-[#4ade80]" />
                </div>
                <span className="text-[10px] text-[#6b8aaa] tracking-[0.1em] uppercase">Supplier Dashboard</span>
                <div className="w-12" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-[11px] text-[#6b8aaa] tracking-[0.1em] uppercase mb-1">Active Port</div>
                    <div className="font-sans font-bold text-[16px] text-[#f0f4f8]">Rotterdam, NL</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#4ade80] tracking-[0.1em] uppercase">
                    <div className="w-1.5 h-1.5 bg-[#4ade80] rounded-full animate-[blink_1.5s_ease_infinite]" />
                    3 vessels nearby
                  </div>
                </div>

                <div className="text-[10px] text-[#6b8aaa] tracking-[0.12em] uppercase mb-3">Incoming Orders Today</div>
                {[
                  { vessel: 'MV Pacific Star', item: 'Engine oil SAE 40 × 20L', status: 'New', time: '08:41' },
                  { vessel: 'MV Nordic Carrier', item: 'Caterpillar oil filter × 4', status: 'Confirmed', time: '10:15' },
                  { vessel: 'MV Amber Route', item: 'Food provisions — full list', status: 'New', time: '11:03' },
                ].map((order, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 border border-[rgba(200,150,62,0.06)] mb-1 bg-[rgba(6,14,28,0.4)] hover:bg-[rgba(13,43,82,0.5)] hover:border-[rgba(200,150,62,0.2)] transition-all duration-200 cursor-pointer">
                    <div>
                      <div className="text-[12px] text-[#d4e8f5] font-bold">{order.vessel}</div>
                      <div className="text-[10px] text-[#6b8aaa]">{order.item}</div>
                    </div>
                    <div className="text-right">
                      <span className={`text-[9px] tracking-[0.1em] uppercase px-1.5 py-0.5 ${
                        order.status === 'New'
                          ? 'bg-[rgba(200,150,62,0.15)] text-[#e8b84b]'
                          : 'bg-[rgba(74,222,128,0.1)] text-[#4ade80]'
                      }`}>{order.status}</span>
                      <div className="text-[10px] text-[#6b8aaa] mt-1">{order.time}</div>
                    </div>
                  </div>
                ))}

                <div className="mt-5 pt-4 border-t border-[rgba(200,150,62,0.08)] grid grid-cols-3 gap-2 text-center">
                  {[
                    { val: '4.9★', label: 'Your rating' },
                    { val: '47', label: 'Orders / mo' },
                    { val: '#1', label: 'In port rank' },
                  ].map((s, i) => (
                    <div key={i}>
                      <div className="font-sans font-extrabold text-[18px] text-[#e8b84b]">{s.val}</div>
                      <div className="text-[9px] text-[#6b8aaa] tracking-[0.1em] uppercase mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-6 md:mx-12 h-px bg-gradient-to-r from-transparent via-[rgba(200,150,62,0.15)] to-transparent" />

      {/* YOUR ROLE */}
      <section className="relative px-6 md:px-12 py-20 md:py-28 bg-[rgba(10,22,40,0.4)]">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#c8963e] mb-5">
            <div className="w-8 h-px bg-[#c8963e]" />
            The Deal
          </div>
          <h2 className="font-sans font-semibold text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] leading-[1.28] tracking-tight mb-16 max-w-[600px] reveal">
            We do the marketing.<br />
            <span className="font-serif italic font-normal text-[#e8b84b]">You do the supplying.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5 reveal">
            {/* Chandy's side */}
            <div className="bg-[#0a1628] border border-[rgba(200,150,62,0.1)] p-10 md:p-12">
              <div className="text-[11px] tracking-[0.2em] uppercase text-[#6b8aaa] mb-8 font-bold">Chandy handles</div>
              <ul className="list-none space-y-0">
                {[
                  'Attracting verified ship crew users globally',
                  'Marketing, SEO, and fleet partnerships',
                  'Onboarding sailors and vessel verification',
                  'Platform infrastructure and uptime',
                  'Payment processing and order routing',
                  'Dispute resolution and support',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 py-3.5 border-b border-[rgba(200,150,62,0.06)] text-[13px] text-[#6b8aaa] leading-relaxed">
                    <span className="text-[#6b8aaa] flex-shrink-0 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Supplier side */}
            <div className="bg-[#0d2b52] border border-[rgba(200,150,62,0.25)] p-10 md:p-12 relative">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#c8963e] via-[#e8b84b] to-[#c8963e]" />
              <div className="text-[11px] tracking-[0.2em] uppercase text-[#e8b84b] mb-8 font-bold">You focus on</div>
              <ul className="list-none space-y-0">
                {[
                  'Maintaining an up-to-date product catalog',
                  'Competitive and transparent pricing',
                  'Fast, reliable order fulfillment',
                  'Quality goods and honest descriptions',
                  'Communicating clearly with crews',
                  'Building your reputation through service',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 py-3.5 border-b border-[rgba(200,150,62,0.06)] text-[13px] text-[#d4e8f5] leading-relaxed">
                    <span className="text-[#c8963e] text-[16px] flex-shrink-0 mt-0.5">⌁</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-6 md:mx-12 h-px bg-gradient-to-r from-transparent via-[rgba(200,150,62,0.15)] to-transparent" />

      {/* PRICING */}
      <section className="relative px-6 md:px-12 py-20 md:py-28" id="model">
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#c8963e] mb-5">
            <div className="w-8 h-px bg-[#c8963e]" />
            Partnership Model
          </div>
          <div className="mb-14 reveal">
            <h2 className="font-sans font-semibold text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] leading-[1.28] tracking-tight max-w-[560px] mb-4">
              Free to start.<br />
              <span className="font-serif italic font-normal text-[#e8b84b]">Built to scale together.</span>
            </h2>
            <p className="text-[14px] text-[#6b8aaa] max-w-[480px] leading-[1.8]">
              We invest in your success first. As the platform grows and delivers real value, we grow together — through a fair, staged partnership model.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5 reveal">
            {[
              {
                phase: 'Stage 01',
                title: 'Free Onboarding',
                desc: 'We digitize your catalog, set up your storefront, and list you in your port. No cost, no commitment — we want you live from day one.',
                badge: 'Now',
                badgeColor: 'text-[#4ade80] border-[rgba(74,222,128,0.3)] bg-[rgba(74,222,128,0.08)]',
              },
              {
                phase: 'Stage 02',
                title: 'Setup Partnership',
                desc: 'A one-time contribution toward catalog setup and profile verification. Unlocks priority placement in search and a dedicated onboarding session.',
                badge: 'Coming soon',
                badgeColor: 'text-[#c8963e] border-[rgba(200,150,62,0.3)] bg-[rgba(200,150,62,0.08)]',
              },
              {
                phase: 'Stage 03',
                title: 'Platform Access',
                desc: 'A recurring fee for continued platform access and order flow. You only pay once the platform is genuinely driving demand for your business.',
                badge: 'Coming soon',
                badgeColor: 'text-[#c8963e] border-[rgba(200,150,62,0.3)] bg-[rgba(200,150,62,0.08)]',
              },
              {
                phase: 'Stage 04',
                title: 'Ecosystem',
                desc: 'Transaction-based revenue share, promoted placements, and data analytics. Designed so that Chandy succeeds only when you succeed.',
                badge: 'Future',
                badgeColor: 'text-[#6b8aaa] border-[rgba(107,138,170,0.2)] bg-transparent',
              },
            ].map((stage, i) => (
              <div key={i} className="bg-[#0a1628] border border-[rgba(200,150,62,0.08)] p-8 md:p-10 relative hover:-translate-y-1.5 hover:border-[rgba(200,150,62,0.25)] transition-all duration-300">
                <div className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#c8963e] mb-4 uppercase">{stage.phase}</div>
                <div className="font-sans font-bold text-[18px] mb-3 leading-tight">{stage.title}</div>
                <p className="text-[12px] text-[#6b8aaa] leading-[1.7] mb-6">{stage.desc}</p>
                <span className={`inline-block text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 border font-bold ${stage.badgeColor}`}>
                  {stage.badge}
                </span>
                {i < 3 && <div className="hidden lg:block absolute top-1/2 -right-[18px] -translate-y-1/2 text-[rgba(200,150,62,0.3)] text-[20px] z-10">›</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-6 md:mx-12 h-px bg-gradient-to-r from-transparent via-[rgba(200,150,62,0.15)] to-transparent" />

      {/* PORTS */}
      <section className="relative px-6 md:px-12 py-20 md:py-28" id="ports" style={{ background: 'linear-gradient(180deg, transparent, rgba(13,43,82,0.2), transparent)' }}>
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] uppercase text-[#c8963e] mb-5">
            <div className="w-8 h-px bg-[#c8963e]" />
            Coverage
          </div>
          <h2 className="font-sans font-semibold text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] tracking-tight mb-4 leading-[1.1]">
            Starting with <span className="text-[#e8b84b]">100</span> key<br />ports worldwide
          </h2>
          <p className="text-[14px] text-[#6b8aaa] max-w-[520px] mb-14 leading-[1.8]">
            Hand-curated launch ports chosen by vessel traffic volume. Early suppliers in these hubs get first-mover advantage and maximum visibility.
          </p>
          <div className="flex flex-wrap gap-2 max-w-[900px] reveal">
            {[
              'Rotterdam', 'Singapore', 'Shanghai', 'Houston', 'Hamburg', 'Antwerp', 'Dubai', 'Los Angeles',
              'New York', 'Tokyo', 'Busan', 'Mumbai', 'Cape Town', 'Piraeus', 'Barcelona', 'Marseille',
              'Istanbul', 'Sydney', 'Vancouver', 'Santos', 'Lagos', 'Colombo', 'Panama City', '+ 77 more ports',
            ].map((port, i) => (
              <span
                key={i}
                className={`text-[11px] tracking-[0.1em] uppercase px-4 py-2 border transition-all duration-200 cursor-default hover:border-[#c8963e] hover:text-[#e8b84b] hover:bg-[rgba(200,150,62,0.05)] ${
                  ['Rotterdam', 'Singapore', 'Shanghai', 'Houston', '+ 77 more ports'].includes(port)
                    ? 'border-[rgba(200,150,62,0.3)] text-[#c8963e]'
                    : 'border-[rgba(200,150,62,0.12)] text-[#6b8aaa]'
                }`}
              >
                {port}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + FORM */}
      <section className="relative px-6 md:px-12 py-20 md:py-28" id="join">
        <div className="max-w-7xl mx-auto w-full">
          <div className="bg-[#0d2b52] border border-[rgba(200,150,62,0.2)] p-10 md:p-16 relative overflow-hidden reveal">
            <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(ellipse_at_center,rgba(200,150,62,0.05)_0%,transparent_60%)] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#c8963e] to-transparent" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="font-sans font-semibold text-[1.75rem] md:text-[2.25rem] lg:text-[2.75rem] tracking-tight mb-4 leading-[1.1]">
                  Be first<br />
                  <span className="font-serif italic font-normal text-[#e8b84b]">in your port.</span>
                </h2>
                <p className="text-[14px] text-[#6b8aaa] leading-[1.8] max-w-[420px] mb-8">
                  Early partners receive free catalog digitization, priority placement in search, and a dedicated onboarding session. Limited spots per port — first registered, first visible.
                </p>
                <div className="space-y-3">
                  {[
                    'Free catalog setup — no technical skills needed',
                    'Priority search placement at launch',
                    'Direct access to global sailor demand',
                    'Dedicated partner support',
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 text-[13px] text-[#d4e8f5]">
                      <span className="text-[#e8b84b] font-bold">✓</span>
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>

              {/* FORM */}
              <div className="bg-[rgba(6,14,28,0.6)] border border-[rgba(200,150,62,0.15)] p-8">
                {!formSubmitted ? (
                  <>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-[#c8963e] mb-6 font-bold">Register as a supplier</div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6b8aaa] mb-1.5">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="John Smith"
                          value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[rgba(6,14,28,0.8)] border border-[rgba(200,150,62,0.15)] px-4 py-3 text-[13px] text-[#f0f4f8] placeholder-[#3a5472] focus:outline-none focus:border-[#c8963e] transition-colors font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6b8aaa] mb-1.5">Company Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Rotterdam Marine Supply Ltd."
                          value={formData.company}
                          onChange={e => setFormData({ ...formData, company: e.target.value })}
                          className="w-full bg-[rgba(6,14,28,0.8)] border border-[rgba(200,150,62,0.15)] px-4 py-3 text-[13px] text-[#f0f4f8] placeholder-[#3a5472] focus:outline-none focus:border-[#c8963e] transition-colors font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6b8aaa] mb-1.5">Port of Operation</label>
                        <input
                          type="text"
                          required
                          placeholder="Rotterdam, Netherlands"
                          value={formData.port}
                          onChange={e => setFormData({ ...formData, port: e.target.value })}
                          className="w-full bg-[rgba(6,14,28,0.8)] border border-[rgba(200,150,62,0.15)] px-4 py-3 text-[13px] text-[#f0f4f8] placeholder-[#3a5472] focus:outline-none focus:border-[#c8963e] transition-colors font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.15em] uppercase text-[#6b8aaa] mb-1.5">Business Email</label>
                        <input
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[rgba(6,14,28,0.8)] border border-[rgba(200,150,62,0.15)] px-4 py-3 text-[13px] text-[#f0f4f8] placeholder-[#3a5472] focus:outline-none focus:border-[#c8963e] transition-colors font-mono"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-[#c8963e] via-[#e8b84b] to-[#f5d685] text-[#060e1c] font-sans font-bold text-[13px] tracking-[0.08em] uppercase py-4 mt-2 hover:from-[#d4a446] hover:via-[#f0c75a] hover:to-[#fae39a] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-[0_4px_20px_rgba(200,150,62,0.35)]"
                      >
                        Register My Port →
                      </button>
                      <p className="text-[10px] text-[#3a5472] text-center mt-2 tracking-[0.05em]">
                        No payment required. We'll reach out within 24 hours.
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-10">
                    <div className="text-[40px] mb-4">⚓</div>
                    <div className="font-sans font-extrabold text-[22px] text-[#e8b84b] mb-3">You're on the list.</div>
                    <p className="text-[13px] text-[#6b8aaa] leading-[1.8]">
                      Thanks, {formData.name}. We'll contact you at <span className="text-[#d4e8f5]">{formData.email}</span> within 24 hours to set up your supplier profile in <span className="text-[#d4e8f5]">{formData.port}</span>.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[rgba(200,150,62,0.1)] px-6 md:px-12 py-12">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-sans font-extrabold text-[18px] text-[#e8b84b] tracking-[0.08em]">⚓ CHANDY</div>
          <span className="text-[11px] text-[#6b8aaa] tracking-[0.05em]">© 2026 Chandy. B2B Maritime Supply Platform.</span>
          <ul className="flex items-center gap-8 list-none">
            <li><a href="#" className="text-[11px] tracking-[0.12em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">For Crews</a></li>
            <li><a href="#join" className="text-[11px] tracking-[0.12em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">For Suppliers</a></li>
            <li><a href="mailto:hello@chandy.io" className="text-[11px] tracking-[0.12em] uppercase text-[#6b8aaa] no-underline hover:text-[#e8b84b] transition-colors">Contact</a></li>
          </ul>
        </div>
      </footer>

      <style>{`
        @keyframes waveDrift {
          0% { transform: translateX(0) scaleY(1); }
          25% { transform: translateX(3%) scaleY(2); }
          50% { transform: translateX(6%) scaleY(1); }
          75% { transform: translateX(2%) scaleY(3); }
          100% { transform: translateX(0) scaleY(1); }
        }
        @keyframes compassSpin {
          to { transform: translateY(-50%) rotate(360deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        .reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
}

export default App;
