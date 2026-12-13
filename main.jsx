import React, { useState } from 'react';
const [password, setPassword] = useState('');
import { createRoot } from 'react-dom/client';
import { Sparkles, Play, Globe2, ShieldCheck, WandSparkles, Film, BookOpen, Mic2, FolderOpen, Coins, Menu, X, ArrowRight, LockKeyhole, CheckCircle2, Clock3, Languages, Crown, Send, Heart, Video } from 'lucide-react';
import './style.css';
import { supabase } from './supabase.js';
const copy = {
  bn: {
    navHome:'হোম', navStudio:'কার্টুন স্টুডিও', navPlans:'প্যাকেজ', navLogin:'লগইন',
    heroTag:'আপনার কল্পনার গল্পকে জীবন্ত করুন', heroTitle:'আপনার গল্প, আপনার কার্টুন, আপনার পৃথিবী!',
    heroDesc:'গল্প লিখুন, চরিত্র তৈরি করুন এবং আপনার কল্পনাকে কার্টুনের জগতে নিয়ে যান। TOONORA-তে শুরু হোক আপনার সৃজনশীল যাত্রা।',
    start:'শুরু করুন', explore:'ফিচার দেখুন', general:'জেনারেল কার্টুন', islamic:'ইসলামিক কার্টুন',
    features:'আপনার সৃজনশীলতার সবকিছু এক জায়গায়', featuresSub:'গল্প থেকে অ্যানিমেশন—আপনার প্রয়োজনীয় টুলস একসঙ্গে।',
    story:'AI গল্প সহায়তা', voice:'ভয়েস ও ভাষা', animation:'অ্যানিমেশন', projects:'আমার প্রজেক্ট',
    storyD:'আপনার ধারণা থেকে গল্পের খসড়া তৈরি করুন।', voiceD:'বিভিন্ন ভাষা ও ভয়েসের জন্য প্রস্তুত কাঠামো।',
    animationD:'আপনার দৃশ্যকে অ্যানিমেশনে রূপ দেওয়ার পরিকল্পনা।', projectsD:'আপনার তৈরি কাজ এক জায়গায় গুছিয়ে রাখুন।',
    studio:'আপনার কার্টুন স্টুডিও বেছে নিন', generalD:'মজার গল্প, চরিত্র ও শিশুতোষ কার্টুনের জন্য।',
    islamicD:'সম্মানজনক ইসলামিক শিক্ষামূলক কনটেন্ট তৈরির জন্য। নবী-রাসুলদের চিত্রায়ন নয়।',
    plans:'সহজ ও নমনীয় প্যাকেজ', plansD:'শুরুতে আপনার প্রয়োজন অনুযায়ী প্যাকেজ বেছে নিন।',
    free:'Starter', basic:'Creator', premium:'Premium', month:'/মাস',
    p1:'প্রজেক্ট পরিকল্পনা ও সীমিত সুবিধা', p2:'আরও বেশি প্রজেক্ট ও ক্রেডিট', p3:'উন্নত সুবিধা ও বেশি ক্রেডিট',
    choose:'প্যাকেজ দেখুন', approval:'নিরাপদ অ্যাক্সেস', approvalD:'নতুন ব্যবহারকারীর অ্যাকাউন্ট অ্যাডমিন অনুমোদনের পর চালু হবে।',
    footer:'Your Story, Your Cartoon, Your World!', demo:'ডেমো প্রিভিউ: AI ভিডিও জেনারেশন, পেমেন্ট ও নিরাপদ লগইন এখনো সংযুক্ত নয়।'
  },
  en: {
    navHome:'Home', navStudio:'Cartoon Studio', navPlans:'Plans', navLogin:'Login',
    heroTag:'Bring your imagination to life', heroTitle:'Your Story, Your Cartoon, Your World!',
    heroDesc:'Write a story, imagine characters, and turn your ideas into a cartoon experience. Start your creative journey with TOONORA.',
    start:'Get Started', explore:'Explore Features', general:'General Cartoon', islamic:'Islamic Cartoon',
    features:'Everything you need to create', featuresSub:'From story ideas to animation planning, in one creative space.',
    story:'AI Story Assistant', voice:'Voice & Languages', animation:'Animation', projects:'My Projects',
    storyD:'Turn your ideas into a structured story draft.', voiceD:'A ready foundation for multilingual voice and dubbing.',
    animationD:'Plan scenes and bring your story toward animation.', projectsD:'Keep your creative work organized in one place.',
    studio:'Choose your cartoon studio', generalD:'For fun stories, characters, and family-friendly cartoons.',
    islamicD:'For respectful Islamic educational content. No depictions of prophets.',
    plans:'Simple, flexible plans', plansD:'Choose a plan that fits your creative needs.',
    free:'Starter', basic:'Creator', premium:'Premium', month:'/month',
    p1:'Project planning and starter features', p2:'More projects and credits', p3:'Advanced features and more credits',
    choose:'View plan', approval:'Access with approval', approvalD:'New accounts will require admin approval before access is enabled.',
    footer:'Your Story, Your Cartoon, Your World!', demo:'Demo preview: AI video generation, payments, and secure login are not connected yet.'
  }
};

function App() {
  const [lang,setLang] = useState('bn');
  const [menu,setMenu] = useState(false);
  const [modal,setModal] = useState('');
  const [kind,setKind] = useState('general');
  const [email,setEmail] = useState('');
  const [name,setName] = useState('');
  const [notice,setNotice] = useState('');
  const t=copy[lang];

  function requestAccess(e) {
   
async function requestAccess(e) {
  e.preventDefault();

  if (!name.trim() || !email.trim() || !password.trim()) {
    return setNotice(
      lang === 'bn'
        ? 'নাম, ইমেইল ও পাসওয়ার্ড লিখুন।'
        : 'Please enter your name, email and password.'
    );
  }

  if (password.length < 6) {
    return setNotice(
      lang === 'bn'
        ? 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'
        : 'Password must be at least 6 characters.'
    );
  }

  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password: password,
    options: {
      data: {
        full_name: name.trim()
      }
    }
  });

  if (error) {
    setNotice(error.message);
    return;
  }

  setNotice(
    lang === 'bn'
      ? 'রেজিস্ট্রেশন সফল হয়েছে। ইমেইল চেক করে অ্যাকাউন্ট নিশ্চিত করুন।'
      : 'Registration successful. Please check your email to confirm your account.'
  );
}

  return <div>
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Sparkles size={21}/></span> TOONORA</a>
      <nav className={menu?'nav open':'nav'}><a href="#home" onClick={()=>setMenu(false)}>{t.navHome}</a><a href="#studio" onClick={()=>setMenu(false)}>{t.navStudio}</a><a href="#plans" onClick={()=>setMenu(false)}>{t.navPlans}</a><button className="nav-login" onClick={()=>setModal('login')}>{t.navLogin}</button></nav>
      <div className="top-actions"><button className="lang" onClick={()=>setLang(lang==='bn'?'en':'bn')}><Globe2 size={16}/>{lang==='bn'?'EN':'বাংলা'}</button><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>
    </header>

    <main>
      <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/>{t.heroTag}</div><h1>{t.heroTitle}</h1><p>{t.heroDesc}</p><div className="hero-buttons"><button className="primary" onClick={()=>setModal('login')}>{t.start}<ArrowRight size={18}/></button><a className="secondary" href="#features">{t.explore}</a></div><div className="trust"><ShieldCheck size={17}/><span>{t.approval}</span></div></div>
        <div className="hero-art"><div className="art-glow"></div><div className="art-card"><div className="scene-sun"></div><div className="scene-cloud cloud1"></div><div className="scene-cloud cloud2"></div><div className="hill hill-back"></div><div className="hill hill-front"></div><div className="character bunny"><span className="ear e1"></span><span className="ear e2"></span><span className="face">•ᴗ•</span></div><div className="character fox"><span className="fox-ear"></span><span className="face">•ᴥ•</span></div><div className="art-label"><span><Play size={13} fill="currentColor"/></span> Your next story starts here</div></div><div className="float-chip chip-one"><WandSparkles size={17}/> AI Story</div><div className="float-chip chip-two"><Languages size={17}/> Multilingual</div></div>
      </section>

      <section className="features section" id="features"><div className="section-heading"><span className="eyebrow">TOONORA CREATIVE TOOLS</span><h2>{t.features}</h2><p>{t.featuresSub}</p></div><div className="feature-grid">
        {[{icon:<BookOpen/>,title:t.story,desc:t.storyD,color:'purple'},{icon:<Mic2/>,title:t.voice,desc:t.voiceD,color:'pink'},{icon:<Film/>,title:t.animation,desc:t.animationD,color:'blue'},{icon:<FolderOpen/>,title:t.projects,desc:t.projectsD,color:'orange'}].map((f,i)=><article className="feature-card" key={i}><div className={'feature-icon '+f.color}>{f.icon}</div><h3>{f.title}</h3><p>{f.desc}</p></article>)}
      </div></section>

      <section className="studio-section section" id="studio"><div className="section-heading"><span className="eyebrow">CREATE YOUR WAY</span><h2>{t.studio}</h2></div><div className="studio-grid"><article className="studio-card general-card"><div className="studio-emoji">🐰</div><div><span className="mini-tag">STORY • FUN • ADVENTURE</span><h3>{t.general}</h3><p>{t.generalD}</p><button className="text-btn" onClick={()=>{setKind('general');setModal('login')}}>{t.start}<ArrowRight size={16}/></button></div></article><article className="studio-card islamic-card"><div className="studio-emoji">🌙</div><div><span className="mini-tag">LEARNING • VALUES • RESPECT</span><h3>{t.islamic}</h3><p>{t.islamicD}</p><button className="text-btn" onClick={()=>{setKind('islamic');setModal('login')}}>{t.start}<ArrowRight size={16}/></button></div></article></div></section>

      <section className="security-band"><div className="security-icon"><LockKeyhole size={25}/></div><div><h3>{t.approval}</h3><p>{t.approvalD}</p></div><ShieldCheck className="security-check" size={35}/></section>

      <section className="plans section" id="plans"><div className="section-heading"><span className="eyebrow">MEMBERSHIP</span><h2>{t.plans}</h2><p>{t.plansD}</p></div><div className="plan-grid"><article className="plan-card"><span className="plan-symbol">✦</span><h3>{t.free}</h3><div className="price">Free</div><p>{t.p1}</p><button className="plan-btn" onClick={()=>setModal('login')}>{t.choose}</button></article><article className="plan-card featured-plan"><span className="popular">CREATOR PICK</span><span className="plan-symbol">✧</span><h3>{t.basic}</h3><div className="price">৳499 <small>{t.month}</small></div><p>{t.p2}</p><button className="primary full" onClick={()=>setModal('login')}>{t.choose}</button></article><article className="plan-card"><span className="plan-symbol">♛</span><h3>{t.premium}</h3><div className="price">৳999 <small>{t.month}</small></div><p>{t.p3}</p><button className="plan-btn" onClick={()=>setModal('login')}>{t.choose}</button></article></div><p className="price-note">* Demo prices only. Final pricing and payment integration will be configured later.</p></section>

      <section className="cta"><div><span className="eyebrow">MAKE SOMETHING MAGICAL</span><h2>Ready to create your world?</h2><p>Start with a story. Let imagination do the rest.</p></div><button className="white-btn" onClick={()=>setModal('login')}>{t.start}<ArrowRight size={18}/></button></section>
    </main>

    <footer><a className="brand" href="#"><span className="brand-icon"><Sparkles size={19}/></span> TOONORA</a><p>{t.footer}</p><small>© {new Date().getFullYear()} TOONORA. All rights reserved.</small></footer>
    <div className="demo-note"><Clock3 size={14}/>{t.demo}</div>

    {modal && <div className="modal-backdrop" onClick={()=>{setModal('');setNotice('')}}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal('')}><X/></button><div className="modal-icon"><Sparkles/></div><h2>{modal==='login'?(lang==='bn'?'TOONORA-তে প্রবেশের অনুরোধ':'Request access to TOONORA'):(lang==='bn'?'আপনার অনুরোধ':'Your request')}</h2><p>{lang==='bn'?'এটি প্রাথমিক ডেমো। নিচের তথ্য দিলে অনুরোধটি এই ব্রাউজারে সংরক্ষিত হবে।':'This is an initial demo. Your request will be saved in this browser only.'}</p><form onSubmit={requestAccess}><label>{lang==='bn'?'আপনার নাম':'Your name'}<input value={name} onChange={e=>setName(e.target.value)} placeholder={lang==='bn'?'নাম লিখুন':'Enter your name'}/></label><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></label><button className="primary full" type="submit"><Send size={16}/>{lang==='bn'?'অ্যাক্সেস অনুরোধ পাঠান':'Request access'}</button></form>{notice&&<div className="notice">{notice}</div>}<small className="modal-foot"><ShieldCheck size={14}/> Admin approval is planned; secure server-side approval is not connected yet.</small></div></div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
