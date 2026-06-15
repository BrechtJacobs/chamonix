import React from 'react';

const NAV_LINKS = [
  { label: 'Over ons', href: '#about' },
  { label: 'Diensten', href: '#services' },
  { label: 'Menu', href: '#signature' },
  { label: 'Locatie', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  { icon: '☕', title: 'Koffie & Thee', desc: 'Verse koffie en een uitgebreide theeselectie — perfect voor een rustig moment.' },
  { icon: '🥐', title: 'Ontbijt', desc: 'Begin de dag goed met een hartelijk ontbijt aan de Noordzee.' },
  { icon: '🍰', title: 'Taarten & Gebak', desc: 'Huisgemaakte taarten en gebakjes zoals grootmoeder ze maakte.' },
  { icon: '🥗', title: 'Lichte Lunch', desc: 'Eenvoudige, verse gerechten voor een ontspannen middagpauze.' },
  { icon: '🧇', title: 'Pannenkoeken & Wafels', desc: 'Echte Belgische wafels en fluffy pannenkoeken, vers van de plaat.' },
  { icon: '🥤', title: 'Frisdranken', desc: 'Koude dranken voor een verfrissend moment op de promenade.' },
];

const ITEMS = [
  { img: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=600&q=80', name: 'Huisgemaakte Appeltaart', note: 'Warm uit de oven, met een vleugje kaneel.' },
  { img: 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=600&q=80', name: 'Verse Pannenkoeken', note: 'Luchtig, goudbruin en gevuld naar keuze.' },
  { img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80', name: 'Belgische Wafel', note: 'Knapperig van buiten, zacht van binnen — een klassieker.' },
];

const TESTIMONIALS = [
  { name: 'Marie V.', date: 'maart 2024', stars: 5, quote: 'Een absolute parel aan de promenade. De appeltaart is hemels en de sfeer doet me denken aan vroeger.' },
  { name: 'Thomas D.', date: 'februari 2024', stars: 4, quote: 'Gezellig, authentiek en heerlijk. De koffie was perfect en het personeel zo vriendelijk.' },
  { name: 'Sofie L.', date: 'januari 2024', stars: 5, quote: 'Elke keer als ik Oostende bezoek, is Chamonix mijn eerste stop. Een vaste waarde.' },
  { name: 'Peter M.', date: 'december 2023', stars: 4, quote: 'Prachtig uitzicht, lekkere wafels en een warme ontvangst. Wat wil je nog meer?' },
];

const WaveDivider = () => (
  <div className="flex justify-center my-2">
    <svg width="120" height="20" viewBox="0 0 120 20" fill="none">
      <path d="M0 10 Q15 2 30 10 Q45 18 60 10 Q75 2 90 10 Q105 18 120 10" stroke="#D6C4AD" strokeWidth="1" fill="none"/>
      <circle cx="60" cy="10" r="3" stroke="#D6C4AD" strokeWidth="1" fill="none"/>
      <path d="M50 10 Q55 6 60 10 Q65 14 70 10" stroke="#D6C4AD" strokeWidth="0.8" fill="none"/>
    </svg>
  </div>
);

export default function Chamonix() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });

  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <div className="bg-[#FDF6EE] text-[#1E160D]" style={{ fontFamily: "'Lato', sans-serif" }}>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#FDF6EE] shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-[#3B2A1A] text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Chamonix</span>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className="text-[#3B2A1A] text-sm hover:text-[#C8853A] transition-colors duration-300">{l.label}</a>
            ))}
            <a href="#signature" className="bg-[#C8853A] text-white font-semibold py-2 px-5 rounded-full hover:bg-[#A96D28] transition-colors duration-300 text-xs uppercase tracking-wide">Bekijk menu</a>
          </div>
          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block h-0.5 w-6 bg-[#3B2A1A] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
            <span className={`block h-0.5 w-6 bg-[#3B2A1A] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}/>
            <span className={`block h-0.5 w-6 bg-[#3B2A1A] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#FDF6EE] px-6 pb-6 flex flex-col gap-4 shadow-lg">
            {NAV_LINKS.map(l => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-[#3B2A1A] text-sm">{l.label}</a>)}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-end pb-24 px-6">
        <img src="https://images.unsplash.com/photo-1442975631115-c4f834b9be68?auto=format&fit=crop&w=1920&q=85" alt="Chamonix tearoom" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"/>
        <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs px-4 py-2 rounded-full">835 beoordelingen · ★★★★ Google</div>
        <div className="relative max-w-3xl mx-auto text-center w-full">
          <h1 className="text-white text-6xl md:text-7xl font-bold italic leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Thuis aan de zee.</h1>
          <p className="text-white/85 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">Kom binnen, neem plaats en geniet van huisgemaakte taarten, verse koffie en het uitzicht op de Noordzee aan de Albert I-promenade in Oostende.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#signature" className="bg-[#C8853A] text-white font-semibold py-4 px-8 rounded-full hover:bg-[#A96D28] transition-colors duration-300 shadow-md tracking-wide text-sm uppercase">Bekijk ons menu</a>
            <a href="#location" className="border-2 border-white text-white font-semibold py-4 px-8 rounded-full hover:bg-white hover:text-[#3B2A1A] transition-colors duration-300 tracking-wide text-sm uppercase">Vind ons</a>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-[#3B2A1A] py-5 px-6">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 text-white text-sm font-light">
          {['835 Google beoordelingen', 'Gelegen aan de Albert I-promenade', 'Huisgemaakte taarten & wafels', 'Elke dag open'].map(t => (
            <span key={t} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#C8853A] inline-block"/>{t}</span>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 bg-[#FDF6EE]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85" alt="Sfeer in Chamonix" className="w-full h-[500px] object-cover rounded-2xl shadow-lg"/>
          <div>
            <span className="text-[#C8853A] text-sm font-semibold uppercase tracking-widest">Ons verhaal</span>
            <h2 className="text-[#3B2A1A] text-4xl font-medium mt-3 mb-6 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>Een theetuin met ziel, al generaties lang</h2>
            <p className="text-[#7A6248] text-base leading-relaxed mb-4">Chamonix staat al decennia aan de Albert I-promenade in Oostende, een steenworp van de Noordzee. Onze authentieke toog uit de jaren vijftig, de geur van versgebakken taarten en het zicht op de golven — hier is de tijd anders.</p>
            <p className="text-[#7A6248] text-base leading-relaxed mb-8">Van een eerste koffie bij zonsopgang tot een late namiddagwafel terwijl de zee ruist — Chamonix is het café dat iedereen zich herinnert en niemand wil verlaten.</p>
            <blockquote className="border-l-4 border-[#C8853A] pl-6 italic text-[#3B2A1A] text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>"We bakken zoals we altijd hebben gebakken — met liefde, zonder haast."</blockquote>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6 bg-[#FFF9F2]">
        <div className="max-w-6xl mx-auto text-center mb-14">
          <WaveDivider/>
          <h2 className="text-[#3B2A1A] text-4xl font-medium mt-4" style={{ fontFamily: "'Playfair Display', serif" }}>Wat we aanbieden</h2>
        </div>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(s => (
            <div key={s.title} className="bg-[#FFF9F2] rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#EDE0D0]">
              <span className="text-3xl block mb-4">{s.icon}</span>
              <h3 className="text-[#3B2A1A] text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{s.title}</h3>
              <p className="text-[#7A6248] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE ITEMS */}
      <section id="signature" className="py-24 px-6 bg-[#3B2A1A]">
        <div className="max-w-6xl mx-auto text-center mb-14">
          <h2 className="text-white text-4xl font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>Onze handtekeningen</h2>
          <p className="text-[#D6C4AD] mt-3 text-sm">De gerechten waar gasten speciaal voor terugkomen.</p>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {ITEMS.map(item => (
            <div key={item.name} className="rounded-2xl overflow-hidden bg-[#FFF9F2] shadow-lg">
              <img src={item.img} alt={item.name} className="w-full h-52 object-cover"/>
              <div className="p-6">
                <h3 className="text-[#3B2A1A] text-xl mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.name}</h3>
                <p className="text-[#C8853A] text-sm italic">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 px-6 bg-[#FDF6EE]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-[#3B2A1A] text-4xl font-medium italic mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>835 gasten gingen u voor</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="min-w-[300px] snap-start bg-[#FFF9F2] rounded-2xl p-8 shadow-sm border border-[#EDE0D0] flex-shrink-0">
                <div className="text-[#C8853A] text-lg mb-3">{'★'.repeat(t.stars)}</div>
                <p className="text-[#3B2A1A] text-sm italic leading-relaxed mb-4">"{t.quote}"</p>
                <div className="text-[#7A6248] text-xs">{t.name} · {t.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="py-24 px-6 bg-[#FFF9F2]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-[#C8853A] text-sm mb-3">Op wandelafstand van de golven</p>
            <iframe title="Chamonix locatie" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2499.9!2d2.9167!3d51.2333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47dcce0a05e09e8b%3A0x1!2sAlbert+I-promenade+62%2C+8400+Oostende!5e0!3m2!1snl!2sbe!4v1700000000000" width="100%" height="380" className="rounded-2xl shadow-lg border-0" allowFullScreen loading="lazy"/>
          </div>
          <div className="pt-8">
            <h2 className="text-[#3B2A1A] text-3xl font-medium mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>U vindt ons hier</h2>
            <div className="space-y-4 text-[#7A6248] text-sm leading-relaxed">
              <p>📍 Albert I-promenade 62, 8400 Oostende</p>
              <div>
                <p className="text-[#3B2A1A] font-semibold mb-1">Openingstijden</p>
                <p>Maandag – vrijdag: 8:00 – 18:00</p>
                <p>Zaterdag – zondag: 8:00 – 19:00</p>
              </div>
            </div>
            <a href="https://maps.google.com/?q=Albert+I-promenade+62+Oostende" target="_blank" rel="noreferrer" className="mt-8 inline-block border-2 border-[#3B2A1A] text-[#3B2A1A] font-semibold py-4 px-8 rounded-full hover:bg-[#3B2A1A] hover:text-white transition-colors duration-300 tracking-wide text-sm uppercase">Route plannen</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-[#C8853A]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-white text-4xl font-medium mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Stuur ons een bericht</h2>
          <p className="text-white/85 mb-10 text-sm">Heeft u een vraag, wilt u een taart bestellen of een tafeltje reserveren? We horen graag van u.</p>
          <div className="space-y-4 text-left">
            {[['name','Uw naam','text'],['email','Uw e-mailadres','email']].map(([key, ph, type]) => (
              <input key={key} type={type} placeholder={ph} value={form[key]} onChange={e => setForm({...form, [key]: e.target.value})}
                className="w-full bg-white border border-[#D6C4AD] rounded-xl px-5 py-3 text-[#1E160D] placeholder-[#7A6248] focus:outline-none focus:ring-2 focus:ring-[#3B2A1A] transition"/>
            ))}
            <textarea rows={4} placeholder="Uw bericht" value={form.message} onChange={e => setForm({...form, message: e.target.value})}
              className="w-full bg-white border border-[#D6C4AD] rounded-xl px-5 py-3 text-[#1E160D] placeholder-[#7A6248] focus:outline-none focus:ring-2 focus:ring-[#3B2A1A] transition resize-none"/>
            <button className="w-full bg-[#3B2A1A] text-white font-semibold py-4 px-8 rounded-full hover:bg-[#1E160D] transition-colors duration-300 tracking-wide text-sm uppercase shadow-md">Verstuur bericht</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1E160D] text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
          <div>
            <span className="text-2xl font-bold block mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Chamonix</span>
            <p className="text-[#7A6248] text-sm leading-relaxed">Theetuin aan de Noordzee — al decennia een warm toevluchtsoord in Oostende.</p>
          </div>
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map(l => <a key={l.href} href={l.href} className="text-[#D6C4AD] text-sm hover:text-[#C8853A] transition-colors duration-300">{l.label}</a>)}
          </div>
          <div className="text-[#7A6248] text-sm space-y-1">
            <p>Albert I-promenade 62</p>
            <p>8400 Oostende, België</p>
            <p className="mt-3">Ma–vr: 8:00–18:00</p>
            <p>Za–zo: 8:00–19:00</p>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-[#7A6248] text-xs">
          <WaveDivider/>
          © {new Date().getFullYear()} Chamonix Oostende — Alle rechten voorbehouden
        </div>
      </footer>

    </div>
  );
}