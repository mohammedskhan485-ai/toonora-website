
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Sparkles, Play, Globe2, ShieldCheck, WandSparkles, Film,
  BookOpen, Mic2, FolderOpen, Menu, X, ArrowRight,
  LockKeyhole, Clock3, Languages, Send
} from 'lucide-react';
import './style.css';
import { supabase } from './supabase.js';

const copy = {
  bn: {
    navHome: 'হোম', navStudio: 'কার্টুন স্টুডিও',
    navPlans: 'প্যাকেজ', navLogin: 'লগইন',
    heroTag: 'আপনার কল্পনার গল্পকে জীবন্ত করুন',
    heroTitle: 'আপনার গল্প, আপনার কার্টুন, আপনার পৃথিবী!',
    heroDesc: 'গল্প লিখুন, চরিত্র তৈরি করুন এবং আপনার কল্পনাকে কার্টুনের জগতে নিয়ে যান। TOONORA-তে শুরু হোক আপনার সৃজনশীল যাত্রা।',
    start: 'শুরু করুন', explore: 'ফিচার দেখুন',
    general: 'জেনারেল কার্টুন', islamic: 'ইসলামিক কার্টুন',
    features: 'আপনার সৃজনশীলতার সবকিছু এক জায়গায়',
    featuresSub: 'গল্প থেকে অ্যানিমেশন—আপনার প্রয়োজনীয় টুলস একসঙ্গে।',
    story: 'AI গল্প সহায়তা', voice: 'ভয়েস ও ভাষা',
    animation: 'অ্যানিমেশন', projects: 'আমার প্রজেক্ট',
    storyD: 'আপনার ধারণা থেকে গল্পের খসড়া তৈরি করুন।',
    voiceD: 'বিভিন্ন ভাষা ও ভয়েসের জন্য প্রস্তুত কাঠামো।',
    animationD: 'আপনার দৃশ্যকে অ্যানিমেশনে রূপ দেওয়ার পরিকল্পনা।',
    projectsD: 'আপনার তৈরি কাজ এক জায়গায় গুছিয়ে রাখুন।',
    studio: 'আপনার কার্টুন স্টুডিও বেছে নিন',
    generalD: 'মজার গল্প, চরিত্র ও শিশুতোষ কার্টুনের জন্য।',
    islamicD: 'সম্মানজনক ইসলামিক শিক্ষামূলক কনটেন্ট তৈরির জন্য। নবী-রাসুলদের চিত্রায়ন নয়।',
    plans: 'সহজ ও নমনীয় প্যাকেজ',
    plansD: 'শুরুতে আপনার প্রয়োজন অনুযায়ী প্যাকেজ বেছে নিন।',
    free: 'Starter', basic: 'Creator', premium: 'Premium',
    month: '/মাস',
    p1: 'প্রজেক্ট পরিকল্পনা ও সীমিত সুবিধা',
    p2: 'আরও বেশি প্রজেক্ট ও ক্রেডিট',
    p3: 'উন্নত সুবিধা ও বেশি ক্রেডিট',
    choose: 'প্যাকেজ দেখুন',
    approval: 'নিরাপদ অ্যাক্সেস',
    approvalD: 'নতুন ব্যবহারকারীর অ্যাকাউন্ট অ্যাডমিন অনুমোদনের পর চালু হবে।',
    footer: 'Your Story, Your Cartoon, Your World!',
    demo: 'ডেমো প্রিভিউ: AI ভিডিও জেনারেশন ও পেমেন্ট এখনো সংযুক্ত নয়।',
    loginTitle: 'TOONORA-তে লগইন করুন',
    signupTitle: 'TOONORA অ্যাকাউন্ট তৈরি করুন',
    loginDesc: 'আপনার অ্যাকাউন্টে প্রবেশ করুন।',
    signupDesc: 'নতুন অ্যাকাউন্ট তৈরি করতে তথ্য দিন।',
    name: 'আপনার নাম', email: 'ইমেইল',
    password: 'পাসওয়ার্ড', loginButton: 'লগইন করুন',
    signupButton: 'রেজিস্ট্রেশন করুন',
    switchSignup: 'অ্যাকাউন্ট নেই? রেজিস্ট্রেশন করুন',
    switchLogin: 'আগে থেকেই অ্যাকাউন্ট আছে? লগইন করুন',
    fillAll: 'সব তথ্য পূরণ করুন।',
    shortPassword: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।',
    signupSuccess: 'রেজিস্ট্রেশন সফল হয়েছে। ইমেইল চেক করে অ্যাকাউন্ট নিশ্চিত করুন।',
    loginSuccess: 'লগইন সফল হয়েছে।',
  },
  en: {
    navHome: 'Home', navStudio: 'Cartoon Studio',
    navPlans: 'Plans', navLogin: 'Login',
    heroTag: 'Bring your imagination to life',
    heroTitle: 'Your Story, Your Cartoon, Your World!',
    heroDesc: 'Write a story, imagine characters, and turn your ideas into a cartoon experience. Start your creative journey with TOONORA.',
    start: 'Get Started', explore: 'Explore Features',
    general: 'General Cartoon', islamic: 'Islamic Cartoon',
    features: 'Everything you need to create',
    featuresSub: 'From story ideas to animation planning, in one creative space.',
    story: 'AI Story Assistant', voice: 'Voice & Languages',
    animation: 'Animation', projects: 'My Projects',
    storyD: 'Turn your ideas into a structured story draft.',
    voiceD: 'A ready foundation for multilingual voice and dubbing.',
    animationD: 'Plan scenes and bring your story toward animation.',
    projectsD: 'Keep your creative work organized in one place.',
    studio: 'Choose your cartoon studio',
    generalD: 'For fun stories, characters, and family-friendly cartoons.',
    islamicD: 'For respectful Islamic educational content. No depictions of prophets.',
    plans: 'Simple, flexible plans',
    plansD: 'Choose a plan that fits your creative needs.',
    free: 'Starter', basic: 'Creator', premium: 'Premium',
    month: '/month',
    p1: 'Project planning and starter features',
    p2: 'More projects and credits',
    p3: 'Advanced features and more credits',
    choose: 'View plan',
    approval: 'Access with approval',
    approvalD: 'New accounts will require admin approval before access is enabled.',
    footer: 'Your Story, Your Cartoon, Your World!',
    demo: 'Demo preview: AI video generation and payments are not connected yet.',
    loginTitle: 'Login to TOONORA',
    signupTitle: 'Create a TOONORA account',
    loginDesc: 'Sign in to your account.',
    signupDesc: 'Enter your details to create an account.',
    name: 'Your name', email: 'Email',
    password: 'Password', loginButton: 'Login',
    signupButton: 'Create account',
    switchSignup: "Don't have an account? Register",
    switchLogin: 'Already have an account? Login',
    fillAll: 'Please fill in all fields.',
    shortPassword: 'Password must be at least 6 characters.',
    signupSuccess: 'Registration successful. Please check your email to confirm your account.',
    loginSuccess: 'Login successful.',
  }
};


function UserDashboard({ session, onLogout }) {
  const [section, setSection] = useState('overview');
  const [projectName, setProjectName] = useState('');
  const [projectMessage, setProjectMessage] = useState('');
  const [projectError, setProjectError] = useState('');
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectSaving, setProjectSaving] = useState(false);
  const email = session?.user?.email || '';

  useEffect(() => {
    let active = true;
    async function loadProjects() {
      setProjectsLoading(true);
      setProjectError('');
      const { data, error } = await supabase
        .from('projects')
        .select('id, title, created_at')
        .order('created_at', { ascending: false });
      if (!active) return;
      if (error) {
        setProjectError(error.message);
        setProjects([]);
      } else {
        setProjects(data || []);
      }
      setProjectsLoading(false);
    }
    loadProjects();
    return () => { active = false; };
  }, [session?.user?.id]);
  const sections = [
    ['overview', 'ড্যাশবোর্ড'],
    ['studio', 'কার্টুন স্টুডিও'],
    ['projects', 'আমার প্রজেক্ট'],
    ['rewards', 'রিওয়ার্ডস'],
    ['wallet', 'ওয়ালেট'],
    ['profile', 'প্রোফাইল']
  ];
  async function addProject(e) {
    e.preventDefault();
    const cleanName = projectName.trim();
    setProjectMessage('');
    setProjectError('');
    if (!cleanName) {
      setProjectMessage('প্রথমে আপনার প্রজেক্টের নাম লিখুন।');
      return;
    }
    if (!session?.user?.id) {
      setProjectError('প্রজেক্ট তৈরি করতে আবার লগইন করুন।');
      return;
    }
    setProjectSaving(true);
    const { data, error } = await supabase
      .from('projects')
      .insert({
        user_id: session.user.id,
        title: cleanName,
        cartoon_type: 'general',
        description: '',
        status: 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select('id, title, created_at')
      .single();
    setProjectSaving(false);
    if (error) {
      setProjectError(error.message);
      return;
    }
    setProjects(items => [data, ...items]);
    setProjectName('');
    setProjectMessage('সফলভাবে প্রজেক্ট তৈরি ও সংরক্ষণ হয়েছে!');
    setSection('projects');
  }
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <a className="brand" href="#"><span className="brand-icon"><Sparkles size={21}/></span>TOONORA</a>
        <p className="dashboard-welcome">আপনার ক্রিয়েটর স্পেস</p>
        <nav className="dashboard-nav">
          {sections.map(([id, label]) => <button key={id} className={section === id ? 'active' : ''} onClick={() => setSection(id)}>{label}</button>)}
        </nav>
        <button className="dashboard-logout" onClick={onLogout}>লগআউট</button>
      </aside>
      <main className="dashboard-main">
        <div className="dashboard-top"><div><span className="eyebrow">TOONORA CREATOR SPACE</span><h1>স্বাগতম!</h1><p>{email}</p></div><span className="dashboard-avatar">T</span></div>
        {section === 'overview' && <>
          <h2>আপনার কাজের সারাংশ</h2>
          <div className="dashboard-stats"><article><strong>{projects.length}</strong><span>প্রজেক্ট</span></article><article><strong>0</strong><span>রিওয়ার্ড পয়েন্ট</span></article><article><strong>৳0</strong><span>ওয়ালেট ব্যালেন্স</span></article></div>
          <div className="dashboard-panel"><h3>নতুন কার্টুন তৈরি শুরু করুন</h3><p>আপনার গল্পের নাম লিখে একটি প্রজেক্ট তৈরি করুন।</p><button className="primary" onClick={() => setSection('studio')}>কার্টুন স্টুডিও খুলুন <ArrowRight size={17}/></button></div>
        </>}
        {section === 'studio' && <div className="dashboard-panel"><h2>কার্টুন স্টুডিও</h2><p>আপনার কার্টুন প্রজেক্টের জন্য একটি নাম দিন।</p><form className="project-form" onSubmit={addProject}><input value={projectName} onChange={e => { setProjectName(e.target.value); setProjectMessage(''); }} placeholder="যেমন: খরগোশ ও তার বন্ধু" aria-label="প্রজেক্টের নাম"/><button className="primary" type="submit" disabled={projectSaving}>{projectSaving ? 'সংরক্ষণ হচ্ছে...' : 'প্রজেক্ট তৈরি করুন'}</button></form>{projectMessage && <p role="status" className="project-feedback">{projectMessage}</p>}{projectError && <p role="alert" className="project-error">{projectError}</p>}<p className="dashboard-note">আপনার প্রজেক্ট অ্যাকাউন্টে সংরক্ষিত হবে। AI ভিডিও তৈরি এখনো সংযুক্ত নয়।</p></div>}
        {section === 'projects' && <div className="dashboard-panel"><h2>আমার প্রজেক্ট</h2>{projectsLoading ? <p>প্রজেক্ট লোড হচ্ছে...</p> : projectError ? <p role="alert" className="project-error">{projectError}</p> : projects.length ? projects.map(p => <div className="project-row" key={p.id}><FolderOpen size={20}/>{p.title}</div>) : <p>এখনো কোনো প্রজেক্ট তৈরি হয়নি। কার্টুন স্টুডিও থেকে শুরু করুন।</p>}</div>}
        {section === 'rewards' && <div className="dashboard-panel"><h2>TOONORA Rewards</h2><div className="dashboard-stats"><article><strong>0</strong><span>আপনার পয়েন্ট</span></article><article><strong>1000 = ৳10</strong><span>পয়েন্ট রূপান্তর</span></article></div><p className="dashboard-note">রিওয়ার্ড সংগ্রহ ও উত্তোলনের বাস্তব ব্যবস্থা এখনো চালু হয়নি।</p></div>}
        {section === 'wallet' && <div className="dashboard-panel"><h2>আমার ওয়ালেট</h2><strong className="wallet-amount">৳0.00</strong><p>বর্তমান ব্যালেন্স</p><p className="dashboard-note">bKash / Nagad উত্তোলন এখনো সংযুক্ত নয়।</p></div>}
        {section === 'profile' && <div className="dashboard-panel"><h2>প্রোফাইল</h2><p><b>ইমেইল:</b> {email}</p><p><b>অ্যাকাউন্ট আইডি:</b> {session?.user?.id}</p></div>}
      </main>
    </div>
  );
}

function App() {
  const [session, setSession] = useState(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => listener.subscription.unsubscribe();
  }, []);

  const [lang, setLang] = useState('bn');
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState('');
  const [kind, setKind] = useState('general');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [phoneStep, setPhoneStep] = useState(false);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  const t = copy[lang];

  if (session) return <UserDashboard session={session} onLogout={() => supabase.auth.signOut()} />;

  function openModal(type) {
    setModal(type);
    setNotice('');
    setPhoneStep(false);
    setOtp('');
  }

  async function loginWithGoogle() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + window.location.pathname }
    });
    if (error) setNotice(error.message);
    setLoading(false);
  }

  async function sendPhoneOtp() {
    setNotice('');
    if (!phone.trim()) { setNotice(lang === 'bn' ? 'মোবাইল নম্বর লিখুন।' : 'Enter your mobile number.'); return; }
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ phone: phone.trim() });
    if (error) setNotice(error.message);
    else { setPhoneStep(true); setNotice(lang === 'bn' ? 'আপনার নম্বরে OTP পাঠানো হয়েছে।' : 'An OTP was sent to your phone.'); }
    setLoading(false);
  }

  async function verifyPhoneOtp() {
    setNotice('');
    if (!otp.trim()) { setNotice(lang === 'bn' ? 'OTP কোড লিখুন।' : 'Enter the OTP code.'); return; }
    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({ phone: phone.trim(), token: otp.trim(), type: 'sms' });
    if (error) setNotice(error.message);
    setLoading(false);
  }

  async function requestAccess(e) {
    e.preventDefault();
    setNotice('');

    if (!email.trim() || !password.trim() ||
        (modal === 'signup' && !name.trim())) {
      setNotice(t.fillAll);
      return;
    }

    if (password.length < 6) {
      setNotice(t.shortPassword);
      return;
    }

    setLoading(true);

    try {
      if (modal === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: name.trim()
            }
          }
        });

        if (error) throw error;

        setNotice(t.signupSuccess);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });

        if (error) throw error;

        setNotice(t.loginSuccess);
      }
    } catch (error) {
      setNotice(error.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Sparkles size={21}/></span>
          TOONORA
        </a>

        <nav className={menu ? 'nav open' : 'nav'}>
          <a href="#home" onClick={() => setMenu(false)}>{t.navHome}</a>
          <a href="#studio" onClick={() => setMenu(false)}>{t.navStudio}</a>
          <a href="#plans" onClick={() => setMenu(false)}>{t.navPlans}</a>
          <button className="nav-login" onClick={() => openModal('login')}>
            {t.navLogin}
          </button>
        </nav>

        <div className="top-actions">
          <button className="lang" onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}>
            <Globe2 size={16}/>
            {lang === 'bn' ? 'EN' : 'বাংলা'}
          </button>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu">
            {menu ? <X/> : <Menu/>}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15}/>{t.heroTag}</div>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroDesc}</p>
            <div className="hero-buttons">
              <button className="primary" onClick={() => openModal('signup')}>
                {t.start}<ArrowRight size={18}/>
              </button>
              <a className="secondary" href="#features">{t.explore}</a>
            </div>
            <div className="trust">
              <ShieldCheck size={17}/>
              <span>{t.approval}</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-glow"></div>
            <div className="art-card">
              <div className="scene-sun"></div>
              <div className="scene-cloud cloud1"></div>
              <div className="scene-cloud cloud2"></div>
              <div className="hill hill-back"></div>
              <div className="hill hill-front"></div>
              <div className="character bunny">
                <span className="ear e1"></span>
                <span className="ear e2"></span>
                <span className="face">•ᴗ•</span>
              </div>
              <div className="character fox">
                <span className="fox-ear"></span>
                <span className="face">•ᴥ•</span>
              </div>
              <div className="art-label">
                <span><Play size={13} fill="currentColor"/></span>
                Your next story starts here
              </div>
            </div>
            <div className="float-chip chip-one"><WandSparkles size={17}/> AI Story</div>
            <div className="float-chip chip-two"><Languages size={17}/> Multilingual</div>
          </div>
        </section>

        <section className="features section" id="features">
          <div className="section-heading">
            <span className="eyebrow">TOONORA CREATIVE TOOLS</span>
            <h2>{t.features}</h2>
            <p>{t.featuresSub}</p>
          </div>

          <div className="feature-grid">
            {[
              { icon: <BookOpen/>, title: t.story, desc: t.storyD, color: 'purple' },
              { icon: <Mic2/>, title: t.voice, desc: t.voiceD, color: 'pink' },
              { icon: <Film/>, title: t.animation, desc: t.animationD, color: 'blue' },
              { icon: <FolderOpen/>, title: t.projects, desc: t.projectsD, color: 'orange' }
            ].map((f, i) => (
              <article className="feature-card" key={i}>
                <div className={'feature-icon ' + f.color}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="studio-section section" id="studio">
          <div className="section-heading">
            <span className="eyebrow">CREATE YOUR WAY</span>
            <h2>{t.studio}</h2>
          </div>

          <div className="studio-grid">
            <article className="studio-card general-card">
              <div className="studio-emoji">🐰</div>
              <div>
                <span className="mini-tag">STORY • FUN • ADVENTURE</span>
                <h3>{t.general}</h3>
                <p>{t.generalD}</p>
                <button className="text-btn" onClick={() => {
                  setKind('general');
                  openModal('signup');
                }}>
                  {t.start}<ArrowRight size={16}/>
                </button>
              </div>
            </article>

            <article className="studio-card islamic-card">
              <div className="studio-emoji">🌙</div>
              <div>
                <span className="mini-tag">LEARNING • VALUES • RESPECT</span>
                <h3>{t.islamic}</h3>
                <p>{t.islamicD}</p>
                <button className="text-btn" onClick={() => {
                  setKind('islamic');
                  openModal('signup');
                }}>
                  {t.start}<ArrowRight size={16}/>
                </button>
              </div>
            </article>
          </div>
        </section>

        <section className="security-band">
          <div className="security-icon"><LockKeyhole size={25}/></div>
          <div>
            <h3>{t.approval}</h3>
            <p>{t.approvalD}</p>
          </div>
          <ShieldCheck className="security-check" size={35}/>
        </section>

        <section className="plans section" id="plans">
          <div className="section-heading">
            <span className="eyebrow">MEMBERSHIP</span>
            <h2>{t.plans}</h2>
            <p>{t.plansD}</p>
          </div>

          <div className="plan-grid">
            <article className="plan-card">
              <span className="plan-symbol">✦</span>
              <h3>{t.free}</h3>
              <div className="price">Free</div>
              <p>{t.p1}</p>
              <button className="plan-btn" onClick={() => openModal('signup')}>
                {t.choose}
              </button>
            </article>

            <article className="plan-card featured-plan">
              <span className="popular">CREATOR PICK</span>
              <span className="plan-symbol">✧</span>
              <h3>{t.basic}</h3>
              <div className="price">৳499 <small>{t.month}</small></div>
              <p>{t.p2}</p>
              <button className="primary full" onClick={() => openModal('signup')}>
                {t.choose}
              </button>
            </article>

            <article className="plan-card">
              <span className="plan-symbol">♛</span>
              <h3>{t.premium}</h3>
              <div className="price">৳999 <small>{t.month}</small></div>
              <p>{t.p3}</p>
              <button className="plan-btn" onClick={() => openModal('signup')}>
                {t.choose}
              </button>
            </article>
          </div>

          <p className="price-note">
            * Demo prices only. Final pricing and payment integration will be configured later.
          </p>
        </section>

        <section className="cta">
          <div>
            <span className="eyebrow">MAKE SOMETHING MAGICAL</span>
            <h2>Ready to create your world?</h2>
            <p>Start with a story. Let imagination do the rest.</p>
          </div>
          <button className="white-btn" onClick={() => openModal('signup')}>
            {t.start}<ArrowRight size={18}/>
          </button>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <span className="brand-icon"><Sparkles size={19}/></span>
          TOONORA
        </a>
        <p>{t.footer}</p>
        <small>© {new Date().getFullYear()} TOONORA. All rights reserved.</small>
      </footer>

      <div className="demo-note">
        <Clock3 size={14}/>{t.demo}
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => {
          setModal('');
          setNotice('');
        }}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close" onClick={() => {
              setModal('');
              setNotice('');
            }}>
              <X/>
            </button>

            <div className="modal-icon"><Sparkles/></div>

            <h2>{modal === 'signup' ? t.signupTitle : t.loginTitle}</h2>
            <p>{modal === 'signup' ? t.signupDesc : t.loginDesc}</p>

            <div className="auth-methods">
              <button className="google-auth" type="button" onClick={loginWithGoogle} disabled={loading}>
                <span className="google-g">G</span>
                {lang === 'bn' ? 'Google দিয়ে চালিয়ে যান' : 'Continue with Google'}
              </button>
              <div className="auth-divider"><span>{lang === 'bn' ? 'অথবা' : 'OR'}</span></div>
              <div className="phone-auth">
                <label>{lang === 'bn' ? 'মোবাইল নম্বর দিয়ে লগইন' : 'Login with mobile number'}</label>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+8801XXXXXXXXX" disabled />
                <button className="phone-auth-btn" type="button" disabled>
                  {lang === 'bn' ? 'শীঘ্রই আসছে — SMS OTP সেটআপ বাকি' : 'Coming soon — SMS OTP setup pending'}
                </button>
                <small className="phone-auth-note">
                  {lang === 'bn' ? 'SMS পাঠানোর সার্ভিস প্রস্তুত হলে মোবাইল লগইন চালু হবে। আপাতত Google অথবা Email দিয়ে লগইন করুন।' : 'Mobile login will be enabled when an SMS service is configured. For now, use Google or Email.'}
                </small>
              </div>
              <div className="auth-divider"><span>{lang === 'bn' ? 'ইমেইল দিয়ে' : 'WITH EMAIL'}</span></div>
            </div>

            <form onSubmit={requestAccess}>
              {modal === 'signup' && (
                <label>
                  {t.name}
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder={t.name}
                    required
                  />
                </label>
              )}

              <label>
                {t.email}
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </label>

              <label>
                {t.password}
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  required
                />
              </label>

              <button className="primary full" type="submit" disabled={loading}>
                <Send size={16}/>
                {loading
                  ? 'Please wait...'
                  : modal === 'signup' ? t.signupButton : t.loginButton}
              </button>
            </form>

            {notice && <div className="notice">{notice}</div>}

            <button
              className="text-btn"
              type="button"
              onClick={() => openModal(modal === 'signup' ? 'login' : 'signup')}
            >
              {modal === 'signup' ? t.switchLogin : t.switchSignup}
            </button>

            <small className="modal-foot">
              <ShieldCheck size={14}/>
              TOONORA account security and admin approval will be configured in the next steps.
            </small>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App/>);

