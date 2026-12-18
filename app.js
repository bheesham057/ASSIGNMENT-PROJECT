/**
     * =========================================================================
     * CREATIVE AGENCY — NEXT-LEVEL JS-DRIVEN APPLICATION (90%+ JavaScript)
     * Built & Upgraded for: bheesham057
     * =========================================================================
     */

(function () {
    'use strict';

    /* -----------------------------------------------------------------------
     * 1. STRUCTURED APPLICATION DATA
     * ----------------------------------------------------------------------- */
    const APP_DATA = {
        brand: {
            name: 'Creative Agency',
            short: 'C',
            tagline: 'Make your business more powerful with us',
            email: 'info@yourdomain.com',
            phone: '+62 (0) 000 0000 00',
            addressLine1: 'Jl KH Samanhudi Metro Atom Plaza Bl AKS',
            addressLine2: '1/11, Dki Jakarta',
            year: new Date().getFullYear(),
            about: 'We are a multidisciplinary digital agency blending bold strategy, expressive design, and high-performance engineering to help ambitious brands scale faster.'
        },

        themes: [
            { id: 'midnight', label: 'Midnight', icon: 'moon' },
            { id: 'light', label: 'Clean Light', icon: 'sun' },
            { id: 'sunset', label: 'Cyber Sunset', icon: 'flame' }
        ],

        navLinks: [
            { label: 'Home', href: '#home' },
            { label: 'Services', href: '#services' },
            { label: 'Showcase', href: '#showcase' },
            { label: 'About', href: '#about' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Testimonials', href: '#testimonials' }
        ],

        hero: {
            badge: 'Trusted by 70K+ businesses worldwide',
            titleStart: 'Make your business',
            titleAccent: 'more powerful',
            titleEnd: 'with us',
            lead: 'We provide various services to make your business grow and get bigger. Your satisfaction is our first priority.',
            image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
            imageAlt: 'Creative agency team collaborating on a modern digital project'
        },

        services: [
            {
                id: 'ideate',
                title: 'Ideate',
                category: 'Strategy',
                icon: 'lightbulb',
                accent: '#5858ff',
                bgSoft: 'rgba(88, 88, 255, 0.14)',
                summary: 'We help you develop creative ideas so that your business can grow more rapidly.',
                details: 'Our discovery workshops, competitive research, and product roadmapping turn rough concepts into validated strategies built for measurable market impact.',
                deliverables: ['Brand & Product Discovery', 'User Journey Mapping', 'Market Opportunity Research', 'Go-to-Market Strategy']
            },
            {
                id: 'design',
                title: 'Design',
                category: 'Creative',
                icon: 'pen-tool',
                accent: '#ec4899',
                bgSoft: 'rgba(236, 72, 153, 0.14)',
                summary: 'We provide services with the best designs from our designer team for your business.',
                details: 'From timeless brand identities to high-converting design systems, we craft visual experiences that captivate audiences across every screen.',
                deliverables: ['UI/UX Interface Design', 'Design Systems & Tokens', 'Brand Identity & Logo', 'Interactive Prototyping']
            },
            {
                id: 'web-dev',
                title: 'Web Development',
                category: 'Engineering',
                icon: 'code-2',
                accent: '#10b981',
                bgSoft: 'rgba(16, 185, 129, 0.14)',
                summary: 'We help develop company websites to be more professional and attractive.',
                details: 'Lightning-fast, accessible, and SEO-ready web applications engineered with modern frameworks and fluid motion interactions.',
                deliverables: ['Custom Web Applications', 'E-Commerce Platforms', 'Performance & SEO Audits', 'CMS & API Integrations']
            },
            {
                id: 'app-dev',
                title: 'App Development',
                category: 'Engineering',
                icon: 'smartphone',
                accent: '#f59e0b',
                bgSoft: 'rgba(245, 158, 11, 0.14)',
                summary: 'We help develop company mobile apps to be more professional and attractive.',
                details: 'Intuitive iOS and Android experiences engineered for smooth 60fps interactions, offline resilience, and seamless cloud sync.',
                deliverables: ['iOS & Android Apps', 'Cross-Platform Builds', 'Push & Analytics Setup', 'App Store Launch Support']
            },
            {
                id: 'growth',
                title: 'Business Growth',
                category: 'Strategy',
                icon: 'trending-up',
                accent: '#06b6d4',
                bgSoft: 'rgba(6, 182, 212, 0.14)',
                summary: 'We also provide input and guidance to help your business grow.',
                details: 'Data-backed conversion rate optimization, funnel diagnostics, and executive advisory to unlock sustainable revenue growth.',
                deliverables: ['Conversion Optimization', 'Growth Experimentation', 'KPI Dashboard Setup', 'Quarterly Advisory']
            },
            {
                id: 'marketing',
                title: 'Digital Marketing',
                category: 'Growth',
                icon: 'megaphone',
                accent: '#f97316',
                bgSoft: 'rgba(249, 115, 22, 0.14)',
                summary: 'We also help you market your products through online marketplaces.',
                details: 'Full-funnel paid acquisition, social storytelling, and marketplace optimization designed to turn attention into loyal customers.',
                deliverables: ['Paid Social & Search Ads', 'Marketplace Optimization', 'Content & Copy Strategy', 'Email Lifecycle Campaigns']
            }
        ],

        showcase: {
            eyebrow: 'Our Documentation',
            title: 'See what our profile is like and how we work for your business',
            coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85',
            duration: '02:45',
            highlights: [
                { label: 'Discovery Sprint', value: 'Week 1', icon: 'compass' },
                { label: 'Design & Prototype', value: 'Week 2–3', icon: 'layers' },
                { label: 'Build & QA', value: 'Week 4–6', icon: 'cpu' },
                { label: 'Launch & Scale', value: 'Ongoing', icon: 'rocket' }
            ]
        },

        stats: [
            { target: 70, suffix: 'K+', label: 'Happy customers', color: '#5858ff', icon: 'smile' },
            { target: 100, suffix: '+', label: 'Projects we have completed', color: '#ff6800', icon: 'briefcase' },
            { target: 10, suffix: 'M+', label: 'People helped by our hard work', color: '#ff2d59', icon: 'users' },
            { target: 200, suffix: '+', label: 'Support from world-renowned companies', color: '#10b981', icon: 'globe' }
        ],

        promises: [
            'Providing idea support from our creative team',
            'Providing attractive and professional design services',
            'Support for service 24 hours a day',
            'Helping our customers grow their business',
            'Supporting product marketing through online marketplaces'
        ],

        partners: [
            { name: 'Google', icon: 'chrome' },
            { name: 'PayPal', icon: 'credit-card' },
            { name: 'Microsoft', icon: 'grid' },
            { name: 'Stripe', icon: 'zap' },
            { name: 'Figma', icon: 'figma' },
            { name: 'Vercel', icon: 'triangle' },
            { name: 'Slack', icon: 'slack' },
            { name: 'Notion', icon: 'file-text' }
        ],

        quote: {
            text: 'We are serious about providing our best service to all the customers we help. Customer satisfaction is our number one priority.',
            author: 'Donart Redzepi',
            role: 'CEO & Head of Product'
        },

        faqs: [
            {
                q: 'What services do you provide to customers?',
                a: 'We provide various services to help your business grow: ideas, designs, websites and mobile applications, business growth support, and help marketing your products online through marketplaces.'
            },
            {
                q: 'How can I submit a cooperation proposal?',
                a: 'Use the Contact Us button or email us directly. Tell us about your business and goals, and our team will reply with next steps within 24 hours.'
            },
            {
                q: "I'm from a faraway place. Can we collaborate fully online through meeting apps?",
                a: 'Yes. We can work with you entirely online through video meetings and shared tools, wherever you are in the world.'
            },
            {
                q: 'How do I complete the payment?',
                a: 'Payments can be made through online money transfer services. You can track your transaction with the service you use, and we will confirm once it arrives.'
            },
            {
                q: 'How long can the collaboration last?',
                a: 'It depends on the project. We work on one-off projects as well as long-term partnerships tailored to your roadmap.'
            }
        ],

        testimonials: [
            {
                name: 'Ronald Richards',
                company: 'Google Inc.',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80',
                quote: 'Their strategic approach transformed our product launch. The team delivered crisp UI and rock-solid engineering ahead of schedule.'
            },
            {
                name: 'Guy Hawkins',
                company: 'PayPal Inc.',
                avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80',
                quote: 'Working with Creative Agency felt like adding an elite in-house squad. Our conversion rate jumped 42% right after the redesign.'
            },
            {
                name: 'Kirstan Watson',
                company: 'Microsoft Inc.',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80',
                quote: 'Exceptionally responsive and detail-obsessed. Every animation and interaction feels intentional, fast, and effortless to use.'
            },
            {
                name: 'Robert Fox',
                company: 'Facebook Inc.',
                avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&q=80',
                quote: 'From initial brainstorming to deployment, communication was transparent and crystal clear. Easily our favorite creative partner.'
            },
            {
                name: 'Savannah Nguyen',
                company: 'Twitter Inc.',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=240&q=80',
                quote: 'They turned a complex idea into a sleek, memorable digital experience that our users immediately fell in love with.'
            },
            {
                name: 'Courtney Henry',
                company: 'Apple Inc.',
                avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
                quote: 'Minimal, bold, and refined. Their design taste and technical execution are genuinely on another level.'
            }
        ],

        mapImage: 'https://images.unsplash.com/photo-1555899434-94d1368aa7af?auto=format&fit=crop&w=700&q=80',

        developer: {
            handle: 'bheesham057',
            name: 'Bheesham',
            role: 'Full-Stack Developer & UI/UX Creator',
            bio: 'Passionate about crafting high-motion, JavaScript-driven web experiences, clean design systems, and next-level interactive interfaces.',
            avatar: 'assets/images/profile.jpeg',
            email: 'bheesham057@gmail.com',
            skills: ['JavaScript ES6+', 'UI/UX Motion', 'React / Web Apps', 'Creative CSS', 'Node.js'],
            socials: [
                { name: 'GitHub', url: 'https://github.com/bheesham057', icon: 'github', label: 'github.com/bheesham057' },
                { name: 'Instagram', url: 'https://instagram.com/bheesham057', icon: 'instagram', label: '@bheesham057' },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/bheesham057', icon: 'linkedin', label: 'in/bheesham057' },
                { name: 'X / Twitter', url: 'https://x.com/bheesham057', icon: 'twitter', label: '@bheesham057' },
                { name: 'Gmail', url: 'mailto:bheesham057@gmail.com', icon: 'mail', label: 'bheesham057@gmail.com' }
            ]
        }
    };

    /* -----------------------------------------------------------------------
     * 2. DYNAMIC STYLESHEET INJECTION (THEMES, GLASSMORPHISM, ANIMATIONS)
     * ----------------------------------------------------------------------- */
    function injectStyles() {
        const css = `
          /* --- Theme Variables --- */
          html[data-theme="midnight"] {
            --bg: #070b14;
            --bg-elevated: #0f172a;
            --bg-card: rgba(17, 25, 44, 0.72);
            --bg-glass: rgba(7, 11, 20, 0.78);
            --text: #f8fafc;
            --muted: #94a3b8;
            --border: rgba(148, 163, 184, 0.14);
            --primary: #6366f1;
            --primary-2: #06b6d4;
            --accent: #f97316;
            --pink: #ec4899;
            --shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
            --glow: rgba(99, 102, 241, 0.25);
            --footer-bg: #04070e;
          }

          html[data-theme="light"] {
            --bg: #f6f7fb;
            --bg-elevated: #ffffff;
            --bg-card: rgba(255, 255, 255, 0.9);
            --bg-glass: rgba(255, 255, 255, 0.82);
            --text: #0f172a;
            --muted: #475569;
            --border: rgba(15, 23, 42, 0.09);
            --primary: #3b3bf6;
            --primary-2: #7c3aed;
            --accent: #ff6800;
            --pink: #e11d48;
            --shadow: 0 20px 50px rgba(39, 39, 239, 0.08);
            --glow: rgba(59, 59, 246, 0.14);
            --footer-bg: #00113b;
          }

          html[data-theme="sunset"] {
            --bg: #120612;
            --bg-elevated: #1f0a1d;
            --bg-card: rgba(38, 13, 35, 0.76);
            --bg-glass: rgba(18, 6, 18, 0.82);
            --text: #fff7ed;
            --muted: #d6b4c8;
            --border: rgba(251, 146, 60, 0.18);
            --primary: #f97316;
            --primary-2: #ec4899;
            --accent: #facc15;
            --pink: #fb7185;
            --shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
            --glow: rgba(249, 115, 22, 0.28);
            --footer-bg: #0a030a;
          }

          body {
            background: var(--bg);
            color: var(--text);
            transition: background 0.4s ease, color 0.4s ease;
            line-height: 1.6;
          }

          a { color: inherit; text-decoration: none; }
          ul { list-style: none; }
          img { max-width: 100%; display: block; }
          button { font-family: inherit; cursor: pointer; border: none; background: none; color: inherit; }

          .container { width: min(1200px, 100% - 40px); margin-inline: auto; }
          .container-narrow { width: min(840px, 100% - 40px); margin-inline: auto; }
          .section { padding-block: clamp(64px, 9vw, 110px); position: relative; }

          /* Ambient background orbs */
          .bg-orb {
            position: fixed; border-radius: 50%; filter: blur(110px);
            pointer-events: none; z-index: -1; opacity: 0.45;
            animation: floatOrb 18s ease-in-out infinite alternate;
          }
          .bg-orb-1 { width: 420px; height: 420px; top: -100px; left: -120px; background: var(--primary); }
          .bg-orb-2 { width: 380px; height: 380px; bottom: 10%; right: -100px; background: var(--primary-2); animation-delay: -6s; }
          @keyframes floatOrb {
            0% { transform: translate(0, 0) scale(1); }
            100% { transform: translate(40px, 30px) scale(1.12); }
          }

          /* Scroll Progress Bar */
          #scroll-progress {
            position: fixed; top: 0; left: 0; height: 3px; width: 0%;
            background: linear-gradient(90deg, var(--primary), var(--pink), var(--primary-2));
            z-index: 1000; transition: width 0.08s linear;
          }

          /* Header / Navbar */
          .site-header {
            position: sticky; top: 0; z-index: 50;
            background: var(--bg-glass); backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            border-bottom: 1px solid var(--border);
            transition: box-shadow 0.3s ease, background 0.3s ease;
          }
          .site-header.scrolled { box-shadow: 0 10px 30px rgba(0, 0, 0, 0.16); }
          .header-inner {
            display: flex; align-items: center; justify-content: space-between;
            gap: 16px; padding-block: 14px;
          }
          .logo-wrap { display: flex; align-items: center; gap: 10px; }
          .logo-badge {
            width: 44px; height: 44px; border-radius: 14px;
            display: grid; place-items: center;
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            color: #fff; font: 700 24px/1 var(--font-display);
            box-shadow: 0 10px 24px var(--glow);
            transition: transform 0.3s ease;
          }
          .logo-wrap:hover .logo-badge { transform: rotate(-6deg) scale(1.06); }
          .logo-text { font: 700 1.1rem/1 var(--font-display); letter-spacing: -0.02em; }

          .nav-links { display: flex; align-items: center; gap: 6px; }
          .nav-links a {
            padding: 8px 14px; border-radius: 10px; font-size: 0.94rem;
            font-weight: 500; color: var(--muted); transition: all 0.25s ease;
            position: relative;
          }
          .nav-links a:hover, .nav-links a.active {
            color: var(--text); background: var(--glow);
          }

          .header-actions { display: flex; align-items: center; gap: 10px; }

          /* Theme Switcher Pill */
          .theme-switcher {
            display: inline-flex; align-items: center; gap: 4px;
            padding: 4px; border-radius: 999px;
            background: var(--bg-card); border: 1px solid var(--border);
          }
          .theme-btn {
            width: 32px; height: 32px; border-radius: 50%;
            display: grid; place-items: center; color: var(--muted);
            transition: all 0.25s ease;
          }
          .theme-btn:hover { color: var(--text); }
          .theme-btn.active {
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            color: #fff; box-shadow: 0 4px 12px var(--glow);
          }

          /* Buttons */
          .btn {
            display: inline-flex; align-items: center; justify-content: center; gap: 8px;
            padding: 13px 24px; border-radius: 12px; font-weight: 600; font-size: 0.96rem;
            transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
            white-space: nowrap;
          }
          .btn:hover { transform: translateY(-2px); }
          .btn-primary {
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            color: #fff; box-shadow: 0 12px 28px var(--glow);
          }
          .btn-primary:hover { box-shadow: 0 16px 36px var(--glow); }
          .btn-ghost {
            background: var(--bg-card); border: 1px solid var(--border); color: var(--text);
          }
          .btn-ghost:hover { border-color: var(--primary); }
          .btn-sm { padding: 10px 18px; font-size: 0.9rem; }

          .mobile-toggle {
            display: none; width: 40px; height: 40px; border-radius: 10px;
            align-items: center; justify-content: center;
            background: var(--bg-card); border: 1px solid var(--border);
          }

          /* Mobile Menu */
          .mobile-menu {
            display: none; flex-direction: column; gap: 8px;
            padding: 16px 20px 24px; border-top: 1px solid var(--border);
            background: var(--bg-elevated);
          }
          .mobile-menu.open { display: flex; }
          .mobile-menu a { padding: 10px 14px; border-radius: 10px; font-weight: 500; color: var(--muted); }
          .mobile-menu a:hover { background: var(--glow); color: var(--text); }

          /* Hero Section */
          .hero {
            padding-block: clamp(48px, 7vw, 96px);
            display: grid; grid-template-columns: 1.1fr 0.95fr;
            gap: clamp(32px, 5vw, 64px); align-items: center;
          }
          .hero-badge {
            display: inline-flex; align-items: center; gap: 8px;
            padding: 8px 16px; border-radius: 999px;
            background: var(--bg-card); border: 1px solid var(--border);
            font-size: 0.86rem; font-weight: 600; color: var(--muted);
            margin-bottom: 22px; backdrop-filter: blur(10px);
          }
          .hero-badge .dot {
            width: 8px; height: 8px; border-radius: 50%; background: #10b981;
            box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.25);
          }
          .hero h1 {
            font-family: var(--font-display);
            font-size: clamp(2.6rem, 5.4vw, 4.4rem);
            line-height: 1.06; letter-spacing: -0.03em; font-weight: 700;
          }
          .gradient-text {
            background: linear-gradient(90deg, var(--primary), var(--pink), var(--accent), var(--primary-2));
            background-size: 250% auto;
            -webkit-background-clip: text; background-clip: text; color: transparent;
            animation: shimmer 6s linear infinite;
          }
          @keyframes shimmer { to { background-position: 250% center; } }
          .hero .lead {
            margin: 22px 0 32px; max-width: 48ch;
            font-size: 1.12rem; color: var(--muted);
          }
          .hero-btns { display: flex; flex-wrap: wrap; gap: 14px; }

          .hero-visual {
            position: relative; border-radius: 26px; padding: 10px;
            background: linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.02));
            border: 1px solid var(--border); box-shadow: var(--shadow);
            transform-style: preserve-3d; transition: transform 0.2s ease-out;
          }
          .hero-visual img {
            width: 100%; aspect-ratio: 4/3; object-fit: cover;
            border-radius: 18px;
          }
          .float-chip {
            position: absolute; display: flex; align-items: center; gap: 10px;
            padding: 12px 16px; border-radius: 16px;
            background: var(--bg-glass); backdrop-filter: blur(16px);
            border: 1px solid var(--border); box-shadow: var(--shadow);
            animation: bob 4.5s ease-in-out infinite;
          }
          .float-chip-1 { top: -18px; left: -18px; }
          .float-chip-2 { bottom: -18px; right: -12px; animation-delay: -2.2s; }
          .float-chip .chip-icon {
            width: 36px; height: 36px; border-radius: 10px;
            display: grid; place-items: center; color: #fff;
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
          }
          .float-chip strong { display: block; font-size: 0.95rem; line-height: 1.2; }
          .float-chip span { font-size: 0.78rem; color: var(--muted); }
          @keyframes bob {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }

          /* Section Heading */
          .section-head { text-align: center; margin-bottom: 48px; }
          .eyebrow {
            display: inline-block; font-size: 0.88rem; font-weight: 700;
            text-transform: uppercase; letter-spacing: 0.12em;
            color: var(--pink); margin-bottom: 10px;
          }
          .section-title {
            font-family: var(--font-display);
            font-size: clamp(1.9rem, 4vw, 3rem);
            line-height: 1.15; letter-spacing: -0.02em;
            max-width: 22ch; margin-inline: auto;
          }

          /* Filter Pills */
          .filter-bar {
            display: flex; flex-wrap: wrap; justify-content: center;
            gap: 10px; margin-bottom: 36px;
          }
          .filter-pill {
            padding: 9px 18px; border-radius: 999px; font-size: 0.9rem; font-weight: 600;
            background: var(--bg-card); border: 1px solid var(--border); color: var(--muted);
            transition: all 0.25s ease;
          }
          .filter-pill:hover { color: var(--text); border-color: var(--primary); }
          .filter-pill.active {
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            color: #fff; border-color: transparent; box-shadow: 0 8px 20px var(--glow);
          }

          /* Cards & Grid */
          .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 24px; }
          .card {
            background: var(--bg-card); border: 1px solid var(--border);
            border-radius: 22px; backdrop-filter: blur(14px);
            box-shadow: var(--shadow); transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          }
          .service-card {
            padding: 32px 26px; display: flex; flex-direction: column;
            align-items: flex-start; gap: 14px; cursor: pointer;
            position: relative; overflow: hidden;
          }
          .service-card:hover {
            transform: translateY(-8px); border-color: var(--primary);
            box-shadow: 0 28px 60px var(--glow);
          }
          .service-icon {
            width: 58px; height: 58px; border-radius: 16px;
            display: grid; place-items: center; transition: transform 0.3s ease;
          }
          .service-card:hover .service-icon { transform: scale(1.08) rotate(-4deg); }
          .service-card h3 { font-family: var(--font-display); font-size: 1.35rem; }
          .service-card p { color: var(--muted); font-size: 0.96rem; flex: 1; }
          .service-cta {
            display: inline-flex; align-items: center; gap: 6px;
            font-size: 0.9rem; font-weight: 600; color: var(--primary); margin-top: 6px;
          }
          .service-card:hover .service-cta i { transform: translateX(4px); }

          /* Showcase Band */
          .showcase-box {
            position: relative; border-radius: 28px; overflow: hidden;
            border: 1px solid var(--border); box-shadow: var(--shadow);
            cursor: pointer; group: true;
          }
          .showcase-box img {
            width: 100%; aspect-ratio: 16/8; object-fit: cover;
            transition: transform 0.6s ease;
          }
          .showcase-box:hover img { transform: scale(1.04); }
          .showcase-overlay {
            position: absolute; inset: 0;
            background: linear-gradient(180deg, rgba(7,11,20,0.18), rgba(7,11,20,0.72));
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            gap: 16px; color: #fff; text-align: center; padding: 20px;
          }
          .play-btn {
            width: 82px; height: 82px; border-radius: 50%;
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            display: grid; place-items: center; color: #fff;
            box-shadow: 0 0 0 0 var(--glow);
            animation: pulseRing 2.2s infinite;
            transition: transform 0.25s ease;
          }
          .showcase-box:hover .play-btn { transform: scale(1.1); }
          @keyframes pulseRing {
            0% { box-shadow: 0 0 0 0 rgba(99,102,241,0.55); }
            70% { box-shadow: 0 0 0 24px rgba(99,102,241,0); }
            100% { box-shadow: 0 0 0 0 rgba(99,102,241,0); }
          }
          .highlights-row {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px; margin-top: 24px;
          }
          .highlight-item {
            display: flex; align-items: center; gap: 14px;
            padding: 18px 20px; border-radius: 16px;
            background: var(--bg-card); border: 1px solid var(--border);
          }
          .highlight-item strong { display: block; font-size: 0.95rem; }
          .highlight-item span { font-size: 0.82rem; color: var(--muted); }

          /* Stats + Promise */
          .split {
            display: grid; grid-template-columns: 1fr 1fr;
            gap: clamp(32px, 6vw, 72px); align-items: center;
          }
          .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
          .stat-card { padding: 30px 22px; text-align: center; }
          .stat-card:nth-child(even) { transform: translateY(22px); }
          .stat-num {
            display: block; font-family: var(--font-display);
            font-size: clamp(2.1rem, 4vw, 3.2rem); font-weight: 700; line-height: 1.1;
            margin: 10px 0 6px;
          }
          .stat-card p { color: var(--muted); font-size: 0.92rem; }
          .promise h2 {
            font-family: var(--font-display);
            font-size: clamp(2rem, 4vw, 3.2rem); line-height: 1.12; margin-bottom: 18px;
          }
          .promise p { color: var(--muted); font-size: 1.05rem; margin-bottom: 24px; }
          .tick-list { display: grid; gap: 14px; }
          .tick-list li {
            display: flex; align-items: center; gap: 12px;
            padding: 12px 16px; border-radius: 12px;
            background: var(--bg-card); border: 1px solid var(--border);
            font-weight: 500;
          }
          .tick-icon {
            width: 26px; height: 26px; border-radius: 50%;
            display: grid; place-items: center; flex: none;
            background: rgba(16, 185, 129, 0.16); color: #10b981;
          }

          /* Partner Marquee */
          .marquee-wrap {
            overflow: hidden; border-block: 1px solid var(--border);
            padding-block: 36px; background: var(--bg-card);
            mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
          }
          .marquee-track {
            display: flex; align-items: center; gap: 56px;
            width: max-content; animation: marquee 28s linear infinite;
          }
          .marquee-wrap:hover .marquee-track { animation-play-state: paused; }
          @keyframes marquee { to { transform: translateX(-50%); } }
          .partner-item {
            display: inline-flex; align-items: center; gap: 10px;
            font-family: var(--font-display); font-size: 1.3rem; font-weight: 700;
            color: var(--muted); opacity: 0.82; transition: color 0.25s, opacity 0.25s;
          }
          .partner-item:hover { color: var(--text); opacity: 1; }

          /* Quote Band */
          .quote-band {
            padding-block: clamp(56px, 8vw, 96px);
            background: linear-gradient(135deg, var(--primary), var(--pink));
            color: #fff; text-align: center; position: relative; overflow: hidden;
          }
          .quote-band blockquote {
            font-family: var(--font-display);
            font-size: clamp(1.35rem, 3vw, 2.2rem); line-height: 1.38;
            margin: 20px auto; max-width: 30ch;
          }
          .quote-author { font-size: 1.05rem; opacity: 0.92; }

          /* FAQ Accordion */
          .faq-item {
            background: var(--bg-card); border: 1px solid var(--border);
            border-radius: 16px; margin-bottom: 14px; overflow: hidden;
            transition: border-color 0.25s ease, box-shadow 0.25s ease;
          }
          .faq-item.open { border-color: var(--primary); box-shadow: 0 14px 36px var(--glow); }
          .faq-trigger {
            width: 100%; display: flex; align-items: center; justify-content: space-between;
            gap: 16px; padding: 22px 26px; text-align: left;
            font-size: 1.05rem; font-weight: 600;
          }
          .faq-chevron { transition: transform 0.3s ease; color: var(--primary); flex: none; }
          .faq-item.open .faq-chevron { transform: rotate(180deg); }
          .faq-content {
            max-height: 0; overflow: hidden; opacity: 0;
            transition: max-height 0.35s ease, opacity 0.3s ease;
          }
          .faq-content-inner { padding: 0 26px 22px; color: var(--muted); }

          /* Testimonials */
          .testimonial-card { padding: 28px; display: flex; flex-direction: column; gap: 16px; }
          .testimonial-card:hover { transform: translateY(-6px); border-color: var(--primary); }
          .t-head { display: flex; align-items: center; gap: 14px; }
          .t-avatar {
            width: 54px; height: 54px; border-radius: 50%; object-fit: cover;
            border: 2px solid var(--primary);
          }
          .t-head strong { display: block; font-size: 1.05rem; }
          .t-head span { font-size: 0.84rem; color: var(--muted); }
          .t-quote { color: var(--muted); font-size: 0.96rem; flex: 1; }
          .t-stars { display: flex; gap: 4px; color: #f59e0b; }

          /* CTA Grid */
          .cta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
          .cta-box {
            border-radius: 26px; padding: clamp(32px, 5vw, 52px) 28px;
            display: flex; flex-direction: column; align-items: center;
            justify-content: center; text-align: center; gap: 14px;
          }
          .cta-yellow {
            background: linear-gradient(135deg, #facc15, #f97316);
            color: #111827;
          }
          .cta-blue {
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            color: #fff;
          }
          .cta-box h2 { font-family: var(--font-display); font-size: clamp(1.9rem, 3.6vw, 2.7rem); }
          .subscribe-form {
            display: flex; align-items: center; gap: 8px;
            width: min(440px, 100%); background: #fff;
            border-radius: 999px; padding: 6px 6px 6px 20px; margin-top: 8px;
          }
          .subscribe-form input {
            flex: 1; min-width: 0; border: 0; outline: 0;
            font-size: 0.98rem; color: #0f172a; background: none;
          }
          .subscribe-form button {
            width: 44px; height: 44px; border-radius: 50%;
            background: linear-gradient(135deg, var(--primary), var(--primary-2));
            color: #fff; display: grid; place-items: center; flex: none;
            transition: transform 0.2s ease;
          }
          .subscribe-form button:hover { transform: scale(1.06); }

          /* Footer */
          .site-footer {
            background: var(--footer-bg); color: #e2e8f0;
            padding-block: 76px 28px; margin-top: 60px;
            border-top: 1px solid rgba(255,255,255,0.08);
          }
          .footer-top { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 42px; }
          .footer-about p { color: #94a3b8; margin-top: 18px; max-width: 42ch; font-size: 0.95rem; }
          .site-footer h3 { font-family: var(--font-display); font-size: 1.2rem; margin-bottom: 16px; color: #fff; }
          .office-card {
            position: relative; border-radius: 16px; overflow: hidden;
            border: 1px solid rgba(255,255,255,0.12);
          }
          .office-card img { width: 100%; height: 150px; object-fit: cover; }
          .office-card-overlay {
            position: absolute; inset: 0;
            background: linear-gradient(180deg, transparent, rgba(0,0,0,0.82));
            display: flex; align-items: flex-end; gap: 8px; padding: 14px;
            font-size: 0.85rem; color: #fff;
          }
          .footer-contact { display: grid; gap: 12px; }
          .footer-contact a {
            display: inline-flex; align-items: center; gap: 10px;
            color: #cbd5e1; font-size: 0.94rem; transition: color 0.2s;
          }
          .footer-contact a:hover { color: #fff; }

          .footer-bottom {
            display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
            gap: 18px; margin-top: 52px; padding-top: 24px;
            border-top: 1px solid rgba(255,255,255,0.1);
            font-size: 0.9rem; color: #94a3b8;
          }
          .footer-nav { display: flex; flex-wrap: wrap; gap: 20px; }
          .footer-nav a:hover { color: #fff; }
          .social-row { display: flex; gap: 10px; }
          .social-btn {
            width: 38px; height: 38px; border-radius: 10px;
            display: grid; place-items: center;
            background: rgba(255,255,255,0.08); color: #fff;
            transition: all 0.25s ease;
          }
          .social-btn:hover { background: var(--primary); transform: translateY(-3px); }

          /* Developer Credit Badge */
          .dev-credit-bar {
            margin-top: 22px; padding-top: 18px;
            border-top: 1px dashed rgba(255,255,255,0.12);
            display: flex; justify-content: center;
          }
          .dev-badge {
            display: inline-flex; align-items: center; gap: 8px;
            padding: 8px 18px; border-radius: 999px;
            background: rgba(99, 102, 241, 0.14);
            border: 1px solid rgba(99, 102, 241, 0.45);
            color: #e0e7ff; font-size: 0.9rem; font-weight: 600;
            transition: all 0.25s ease;
          }
          .dev-badge:hover {
            background: linear-gradient(135deg, var(--primary), var(--pink));
            color: #fff; transform: translateY(-2px);
            box-shadow: 0 10px 24px rgba(99, 102, 241, 0.35);
          }

          /* Modals */
          .modal-backdrop {
            position: fixed; inset: 0; z-index: 200;
            background: rgba(0, 0, 0, 0.72); backdrop-filter: blur(10px);
            display: flex; align-items: center; justify-content: center;
            padding: 20px; opacity: 0; pointer-events: none;
            transition: opacity 0.28s ease;
          }
          .modal-backdrop.open { opacity: 1; pointer-events: auto; }
          .modal-panel {
            width: min(560px, 100%); max-height: 90vh; overflow-y: auto;
            background: var(--bg-elevated); color: var(--text);
            border: 1px solid var(--border); border-radius: 26px;
            padding: 32px; box-shadow: 0 32px 80px rgba(0,0,0,0.55);
            transform: translateY(24px) scale(0.96);
            transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
            position: relative;
          }
          .modal-backdrop.open .modal-panel { transform: translateY(0) scale(1); }
          .modal-close {
            position: absolute; top: 18px; right: 18px;
            width: 38px; height: 38px; border-radius: 50%;
            display: grid; place-items: center;
            background: var(--bg-card); border: 1px solid var(--border);
            color: var(--muted); transition: all 0.2s ease;
          }
          .modal-close:hover { color: var(--text); background: var(--glow); }

          /* Developer Profile Modal specific */
          .dev-modal-header {
            display: flex; flex-direction: column; align-items: center;
            text-align: center; gap: 10px; margin-bottom: 22px;
          }
          .dev-avatar {
            width: 92px; height: 92px; border-radius: 50%; object-fit: cover;
            border: 3px solid var(--primary);
            box-shadow: 0 0 0 6px var(--glow);
          }
          .dev-handle {
            display: inline-flex; align-items: center; gap: 6px;
            font-size: 0.86rem; font-weight: 600; color: var(--primary);
            padding: 4px 12px; border-radius: 999px; background: var(--glow);
          }
          .dev-skills {
            display: flex; flex-wrap: wrap; justify-content: center;
            gap: 8px; margin-bottom: 22px;
          }
          .skill-tag {
            padding: 5px 12px; border-radius: 8px; font-size: 0.8rem; font-weight: 600;
            background: var(--bg-card); border: 1px solid var(--border); color: var(--muted);
          }
          .dev-links-grid { display: grid; gap: 10px; }
          .dev-link-item {
            display: flex; align-items: center; justify-content: space-between;
            gap: 12px; padding: 12px 16px; border-radius: 14px;
            background: var(--bg-card); border: 1px solid var(--border);
            transition: all 0.2s ease;
          }
          .dev-link-item:hover { border-color: var(--primary); transform: translateX(4px); }
          .dev-link-left { display: flex; align-items: center; gap: 12px; }
          .dev-link-left strong { display: block; font-size: 0.94rem; }
          .dev-link-left span { font-size: 0.82rem; color: var(--muted); }
          .copy-btn {
            padding: 6px 12px; border-radius: 8px; font-size: 0.78rem; font-weight: 600;
            background: var(--primary); color: #fff;
            transition: transform 0.15s ease;
          }
          .copy-btn:hover { transform: scale(1.05); }

          /* Contact Form inside Modal */
          .form-group { margin-bottom: 16px; }
          .form-group label { display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; }
          .form-group input, .form-group textarea, .form-group select {
            width: 100%; padding: 12px 14px; border-radius: 12px;
            background: var(--bg-card); border: 1px solid var(--border);
            color: var(--text); font-family: inherit; font-size: 0.95rem;
            outline: none; transition: border-color 0.2s ease;
          }
          .form-group input:focus, .form-group textarea:focus { border-color: var(--primary); }

          /* Toast Notifications */
          #toast-container {
            position: fixed; bottom: 24px; right: 24px; z-index: 300;
            display: flex; flex-direction: column; gap: 10px;
          }
          .toast {
            display: flex; align-items: center; gap: 10px;
            padding: 14px 20px; border-radius: 14px;
            background: var(--bg-elevated); color: var(--text);
            border: 1px solid var(--primary);
            box-shadow: 0 16px 40px rgba(0,0,0,0.35);
            font-size: 0.92rem; font-weight: 600;
            animation: slideToast 0.35s ease;
          }
          @keyframes slideToast {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
          }

          /* Scroll Reveal Animations */
          .reveal {
            opacity: 0; transform: translateY(28px);
            transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .reveal.visible { opacity: 1; transform: translateY(0); }

          /* Responsive */
          @media (max-width: 960px) {
            .nav-links, .header-cta { display: none; }
            .mobile-toggle { display: inline-flex; }
            .hero, .split, .cta-grid, .footer-top { grid-template-columns: 1fr; }
            .hero { text-align: center; }
            .hero .lead { margin-inline: auto; }
            .hero-btns { justify-content: center; }
            .float-chip-1 { left: 10px; top: -14px; }
            .float-chip-2 { right: 10px; bottom: -14px; }
            .stat-card:nth-child(even) { transform: none; }
          }
          @media (max-width: 560px) {
            .stats-grid { grid-template-columns: 1fr; }
            .footer-bottom { flex-direction: column; text-align: center; }
            .logo-text { display: none; }
          }
        `;

        const styleEl = document.createElement('style');
        styleEl.id = 'dynamic-app-styles';
        styleEl.textContent = css;
        document.head.appendChild(styleEl);
    }

    /* -----------------------------------------------------------------------
     * 3. RENDER ENTIRE APPLICATION DOM FROM JS DATA
     * ----------------------------------------------------------------------- */
    function renderApp() {
        const app = document.getElementById('app');
        const d = APP_DATA;

        const marqueeItems = [...d.partners, ...d.partners]
            .map(p => `<div class="partner-item"><i data-lucide="${p.icon}"></i><span>${p.name}</span></div>`)
            .join('');

        app.innerHTML = `
          <!-- Ambient & Scroll UI -->
          <div id="scroll-progress"></div>
          <div class="bg-orb bg-orb-1"></div>
          <div class="bg-orb bg-orb-2"></div>

          <!-- Header -->
          <header class="site-header" id="site-header">
            <div class="container header-inner">
              <a href="#home" class="logo-wrap" aria-label="Home">
                <div class="logo-badge">${d.brand.short}</div>
                <span class="logo-text">${d.brand.name}</span>
              </a>

              <nav class="nav-links" aria-label="Main Navigation">
                ${d.navLinks.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
              </nav>

              <div class="header-actions">
                <div class="theme-switcher" role="group" aria-label="Theme Switcher">
                  ${d.themes.map(t => `
                    <button class="theme-btn" data-theme-set="${t.id}" title="${t.label}" aria-label="${t.label} theme">
                      <i data-lucide="${t.icon}" style="width:16px;height:16px;"></i>
                    </button>
                  `).join('')}
                </div>
                <button class="btn btn-primary btn-sm header-cta" data-open-modal="contact">
                  Contact Us
                </button>
                <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle Menu">
                  <i data-lucide="menu"></i>
                </button>
              </div>
            </div>

            <div class="mobile-menu" id="mobile-menu">
              ${d.navLinks.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
              <button class="btn btn-primary btn-sm" data-open-modal="contact" style="margin-top:6px;">Contact Us</button>
            </div>
          </header>

          <main>
            <!-- Hero -->
            <section class="hero container" id="home">
              <div class="reveal visible">
                <div class="hero-badge">
                  <span class="dot"></span>
                  <span>${d.hero.badge}</span>
                </div>
                <h1>
                  ${d.hero.titleStart}
                  <span class="gradient-text">${d.hero.titleAccent}</span>
                  ${d.hero.titleEnd}
                </h1>
                <p class="lead">${d.hero.lead}</p>
                <div class="hero-btns">
                  <button class="btn btn-primary" data-open-modal="contact">
                    Get Started <i data-lucide="arrow-right" style="width:18px;height:18px;"></i>
                  </button>
                  <button class="btn btn-ghost" data-open-modal="showcase">
                    <i data-lucide="play-circle" style="width:18px;height:18px;"></i> Watch Showcase
                  </button>
                </div>
              </div>

              <div class="hero-visual reveal visible" id="hero-tilt">
                <img src="${d.hero.image}" alt="${d.hero.imageAlt}" loading="eager">
                <div class="float-chip float-chip-1">
                  <div class="chip-icon"><i data-lucide="trending-up" style="width:18px;height:18px;"></i></div>
                  <div><strong>+180%</strong><span>Average Growth</span></div>
                </div>
                <div class="float-chip float-chip-2">
                  <div class="chip-icon" style="background:linear-gradient(135deg,#10b981,#06b6d4);"><i data-lucide="shield-check" style="width:18px;height:18px;"></i></div>
                  <div><strong>99.9%</strong><span>Client Satisfaction</span></div>
                </div>
              </div>
            </section>

            <!-- Services -->
            <section class="section container" id="services">
              <div class="section-head reveal">
                <span class="eyebrow">Our Services</span>
                <h2 class="section-title">The various services we provide to make your business more powerful</h2>
              </div>

              <div class="filter-bar reveal" id="service-filters">
                ${['All', 'Strategy', 'Creative', 'Engineering', 'Growth'].map((cat, idx) => `
                  <button class="filter-pill ${idx === 0 ? 'active' : ''}" data-filter="${cat}">${cat}</button>
                `).join('')}
              </div>

              <div class="grid-3" id="services-grid"></div>
            </section>

            <!-- Showcase / Documentation -->
            <section class="section container" id="showcase">
              <div class="section-head reveal">
                <span class="eyebrow">${d.showcase.eyebrow}</span>
                <h2 class="section-title">${d.showcase.title}</h2>
              </div>

              <div class="showcase-box reveal" data-open-modal="showcase">
                <img src="${d.showcase.coverImage}" alt="Agency showcase preview" loading="lazy">
                <div class="showcase-overlay">
                  <div class="play-btn"><i data-lucide="play" style="width:34px;height:34px;margin-left:4px;"></i></div>
                  <strong style="font-size:1.3rem;">Watch Our Creative Process (${d.showcase.duration})</strong>
                </div>
              </div>

              <div class="highlights-row">
                ${d.showcase.highlights.map((h, i) => `
                  <div class="highlight-item reveal" style="transition-delay:${i * 70}ms;">
                    <div class="service-icon" style="width:44px;height:44px;background:var(--glow);color:var(--primary);">
                      <i data-lucide="${h.icon}" style="width:20px;height:20px;"></i>
                    </div>
                    <div><strong>${h.label}</strong><span>${h.value}</span></div>
                  </div>
                `).join('')}
              </div>
            </section>

            <!-- Stats + Promise -->
            <section class="section container split" id="about">
              <div class="stats-grid">
                ${d.stats.map((s, i) => `
                  <div class="card stat-card reveal" style="transition-delay:${i * 80}ms;">
                    <i data-lucide="${s.icon}" style="width:26px;height:26px;color:${s.color};margin-inline:auto;"></i>
                    <strong class="stat-num" style="color:${s.color};" data-target="${s.target}" data-suffix="${s.suffix}">0${s.suffix}</strong>
                    <p>${s.label}</p>
                  </div>
                `).join('')}
              </div>

              <div class="promise reveal">
                <span class="eyebrow">Why Choose Us</span>
                <h2>Customer satisfaction is our first priority</h2>
                <p>We serve many customers, from small businesses and medium entrepreneurs to world-renowned companies. Their satisfaction is our pleasure. We strive to provide the best service by:</p>
                <ul class="tick-list">
                  ${d.promises.map(item => `
                    <li>
                      <span class="tick-icon"><i data-lucide="check" style="width:15px;height:15px;"></i></span>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </section>

            <!-- Partner Marquee -->
            <section class="section" style="padding-block: 30px;">
              <div class="section-head reveal" style="margin-bottom: 28px;">
                <span class="eyebrow">Some of Our Great Customers</span>
                <h2 class="section-title">Some of the companies we have worked with</h2>
              </div>
              <div class="marquee-wrap">
                <div class="marquee-track">${marqueeItems}</div>
              </div>
            </section>

            <!-- Quote Band -->
            <section class="quote-band reveal">
              <div class="container-narrow">
                <i data-lucide="quote" style="width:48px;height:48px;opacity:0.75;margin-inline:auto;"></i>
                <blockquote>"${d.quote.text}"</blockquote>
                <p class="quote-author"><strong>${d.quote.author}</strong> &mdash; ${d.quote.role}</p>
              </div>
            </section>

            <!-- FAQ Accordion -->
            <section class="section container-narrow" id="faq">
              <div class="section-head reveal">
                <span class="eyebrow">Frequently Asked Questions</span>
                <h2 class="section-title">Some of our frequently asked questions</h2>
              </div>
              <div id="faq-list">
                ${d.faqs.map((f, i) => `
                  <div class="faq-item reveal ${i === 0 ? 'open' : ''}">
                    <button class="faq-trigger" aria-expanded="${i === 0}">
                      <span>${f.q}</span>
                      <i data-lucide="chevron-down" class="faq-chevron"></i>
                    </button>
                    <div class="faq-content" style="${i === 0 ? 'max-height:240px;opacity:1;' : ''}">
                      <div class="faq-content-inner">${f.a}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>

            <!-- Testimonials -->
            <section class="section container" id="testimonials">
              <div class="section-head reveal">
                <span class="eyebrow">Testimonials</span>
                <h2 class="section-title">Some testimonials from our customers</h2>
              </div>
              <div class="grid-3">
                ${d.testimonials.map((t, i) => `
                  <figure class="card testimonial-card reveal" style="transition-delay:${i * 70}ms;">
                    <div class="t-head">
                      <img class="t-avatar" src="${t.avatar}" alt="${t.name}" loading="lazy">
                      <figcaption>
                        <strong>${t.name}</strong>
                        <span>${t.company}</span>
                      </figcaption>
                    </div>
                    <blockquote class="t-quote">"${t.quote}"</blockquote>
                    <div class="t-stars" aria-label="5 out of 5 stars">
                      ${Array(5).fill('<i data-lucide="star" style="width:16px;height:16px;fill:currentColor;"></i>').join('')}
                    </div>
                  </figure>
                `).join('')}
              </div>
            </section>

            <!-- CTA + Subscribe -->
            <section class="section container" id="contact">
              <div class="cta-grid">
                <div class="cta-box cta-yellow reveal">
                  <span style="font-weight:600;">Are you ready for</span>
                  <h2>Start a New Project</h2>
                  <button class="btn" style="background:#111827;color:#fff;margin-top:8px;" data-open-modal="contact">
                    Get Started <i data-lucide="arrow-right" style="width:18px;height:18px;"></i>
                  </button>
                </div>

                <form class="cta-box cta-blue reveal" id="subscribe-form" novalidate>
                  <span style="font-weight:600;opacity:0.9;">Get notified about projects</span>
                  <h2>Subscribe Now</h2>
                  <div class="subscribe-form">
                    <input type="email" id="subscribe-email" placeholder="Enter your email..." aria-label="Email address" required>
                    <button type="submit" aria-label="Subscribe">
                      <i data-lucide="send" style="width:18px;height:18px;"></i>
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </main>

          <!-- Footer -->
          <footer class="site-footer">
            <div class="container">
              <div class="footer-top">
                <div class="footer-about">
                  <a href="#home" class="logo-wrap">
                    <div class="logo-badge">${d.brand.short}</div>
                    <span class="logo-text" style="color:#fff;">${d.brand.name}</span>
                  </a>
                  <p>${d.brand.about}</p>
                </div>

                <div>
                  <h3>Our Office</h3>
                  <div class="office-card">
                    <img src="${d.mapImage}" alt="Jakarta office cityscape" loading="lazy">
                    <div class="office-card-overlay">
                      <i data-lucide="map-pin" style="width:18px;height:18px;color:#f97316;flex:none;"></i>
                      <span>${d.brand.addressLine1}, ${d.brand.addressLine2}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3>Contact</h3>
                  <div class="footer-contact">
                    <a href="#contact"><i data-lucide="map-pin" style="width:16px;height:16px;"></i><span>${d.brand.addressLine2}</span></a>
                    <a href="mailto:${d.brand.email}"><i data-lucide="mail" style="width:16px;height:16px;"></i><span>${d.brand.email}</span></a>
                    <a href="tel:+620000000000"><i data-lucide="phone" style="width:16px;height:16px;"></i><span>${d.brand.phone}</span></a>
                  </div>
                </div>
              </div>

              <div class="footer-bottom">
                <p>&copy; ${d.brand.year} ${d.brand.name}. All rights reserved.</p>
                <nav class="footer-nav" aria-label="Footer">
                  ${d.navLinks.slice(0, 4).map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
                </nav>
                <div class="social-row">
                  <a href="#" class="social-btn" aria-label="Facebook"><i data-lucide="facebook" style="width:17px;height:17px;"></i></a>
                  <a href="#" class="social-btn" aria-label="Instagram"><i data-lucide="instagram" style="width:17px;height:17px;"></i></a>
                  <a href="#" class="social-btn" aria-label="LinkedIn"><i data-lucide="linkedin" style="width:17px;height:17px;"></i></a>
                  <a href="#" class="social-btn" aria-label="Twitter"><i data-lucide="twitter" style="width:17px;height:17px;"></i></a>
                </div>
              </div>

              <!-- Developer Credit Trigger -->
              <div class="dev-credit-bar">
                <button class="dev-badge" data-open-modal="developer" aria-label="Open developer profile for bheesham057">
                  <i data-lucide="code" style="width:16px;height:16px;"></i>
                  <span>Developer: <strong>${d.developer.handle}</strong></span>
                  <i data-lucide="external-link" style="width:14px;height:14px;opacity:0.8;"></i>
                </button>
              </div>
            </div>
          </footer>

          <!-- Universal Modal Shell -->
          <div class="modal-backdrop" id="modal-backdrop" aria-hidden="true">
            <div class="modal-panel" role="dialog" aria-modal="true" id="modal-panel">
              <button class="modal-close" id="modal-close" aria-label="Close modal">
                <i data-lucide="x" style="width:18px;height:18px;"></i>
              </button>
              <div id="modal-body"></div>
            </div>
          </div>

          <!-- Toast Container -->
          <div id="toast-container"></div>
        `;

        renderServices('All');
        refreshIcons();
    }

    function renderServices(filter) {
        const grid = document.getElementById('services-grid');
        const list = filter === 'All'
            ? APP_DATA.services
            : APP_DATA.services.filter(s => s.category === filter);

        grid.innerHTML = list.map((s, i) => `
          <article class="card service-card reveal visible" data-service-id="${s.id}" style="transition-delay:${i * 50}ms;">
            <div class="service-icon" style="background:${s.bgSoft};color:${s.accent};">
              <i data-lucide="${s.icon}" style="width:28px;height:28px;"></i>
            </div>
            <h3>${s.title}</h3>
            <p>${s.summary}</p>
            <span class="service-cta">
              Learn More <i data-lucide="arrow-right" style="width:16px;height:16px;transition:transform 0.2s;"></i>
            </span>
          </article>
        `).join('');

        grid.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('click', () => {
                const service = APP_DATA.services.find(x => x.id === card.dataset.serviceId);
                if (service) openServiceModal(service);
            });
        });

        refreshIcons();
    }

    function refreshIcons() {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }

    /* -----------------------------------------------------------------------
     * 4. TOAST NOTIFICATION HELPER
     * ----------------------------------------------------------------------- */
    function showToast(message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i data-lucide="check-circle-2" style="width:18px;height:18px;color:#10b981;"></i><span>${message}</span>`;
        container.appendChild(toast);
        refreshIcons();
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(12px)';
            toast.style.transition = 'all 0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, 3200);
    }

    /* -----------------------------------------------------------------------
     * 5. THEME ENGINE (PERSISTED IN localStorage)
     * ----------------------------------------------------------------------- */
    function initThemeEngine() {
        const saved = localStorage.getItem('ca_theme') || 'midnight';
        applyTheme(saved);

        document.querySelectorAll('[data-theme-set]').forEach(btn => {
            btn.addEventListener('click', () => {
                const next = btn.dataset.themeSet;
                applyTheme(next);
                localStorage.setItem('ca_theme', next);
                showToast(`Theme switched to ${btn.title}`);
            });
        });
    }

    function applyTheme(themeId) {
        document.documentElement.setAttribute('data-theme', themeId);
        document.querySelectorAll('[data-theme-set]').forEach(b => {
            b.classList.toggle('active', b.dataset.themeSet === themeId);
        });
    }

    /* -----------------------------------------------------------------------
     * 6. MODAL CONTROLLERS (SERVICE, SHOWCASE, CONTACT, DEVELOPER PROFILE)
     * ----------------------------------------------------------------------- */
    const backdrop = () => document.getElementById('modal-backdrop');
    const modalBody = () => document.getElementById('modal-body');

    function openModal(html) {
        modalBody().innerHTML = html;
        backdrop().classList.add('open');
        backdrop().setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        refreshIcons();
    }

    function closeModal() {
        backdrop().classList.remove('open');
        backdrop().setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function openServiceModal(service) {
        openModal(`
          <div class="service-icon" style="background:${service.bgSoft};color:${service.accent};margin-bottom:16px;">
            <i data-lucide="${service.icon}" style="width:28px;height:28px;"></i>
          </div>
          <span class="eyebrow" style="margin-bottom:6px;">${service.category}</span>
          <h2 style="font-family:var(--font-display);font-size:1.9rem;margin-bottom:12px;">${service.title}</h2>
          <p style="color:var(--muted);margin-bottom:20px;">${service.details}</p>
          <h4 style="margin-bottom:12px;font-size:0.95rem;">Key Deliverables:</h4>
          <ul class="tick-list" style="margin-bottom:24px;">
            ${service.deliverables.map(item => `
              <li>
                <span class="tick-icon"><i data-lucide="check" style="width:14px;height:14px;"></i></span>
                <span>${item}</span>
              </li>
            `).join('')}
          </ul>
          <button class="btn btn-primary" style="width:100%;" id="service-inquire-btn">
            Start a ${service.title} Project <i data-lucide="arrow-right" style="width:18px;height:18px;"></i>
          </button>
        `);
        document.getElementById('service-inquire-btn').addEventListener('click', () => openContactModal(service.title));
    }

    function openShowcaseModal() {
        openModal(`
          <span class="eyebrow">Agency Showcase</span>
          <h2 style="font-family:var(--font-display);font-size:1.7rem;margin-bottom:16px;">How We Craft Digital Experiences</h2>
          <div style="position:relative;border-radius:18px;overflow:hidden;border:1px solid var(--border);margin-bottom:16px;">
            <img src="${APP_DATA.showcase.coverImage}" alt="Showcase preview" style="width:100%;aspect-ratio:16/9;object-fit:cover;">
            <div style="position:absolute;inset:0;background:rgba(0,0,0,0.45);display:grid;place-items:center;color:#fff;text-align:center;padding:16px;">
              <div>
                <i data-lucide="sparkles" style="width:40px;height:40px;margin-inline:auto;margin-bottom:8px;color:#facc15;"></i>
                <strong style="display:block;font-size:1.1rem;">Interactive Reel Preview</strong>
                <span style="font-size:0.86rem;opacity:0.9;">Strategy &rarr; Design &rarr; Motion &rarr; Launch</span>
              </div>
            </div>
          </div>
          <p style="color:var(--muted);font-size:0.94rem;">From initial discovery sprints to full-scale product launches, our team combines modern design systems with high-speed JavaScript architecture.</p>
        `);
    }

    function openContactModal(defaultService = 'Web Development') {
        openModal(`
          <span class="eyebrow">Let's Collaborate</span>
          <h2 style="font-family:var(--font-display);font-size:1.8rem;margin-bottom:18px;">Start Your Project</h2>
          <form id="contact-modal-form">
            <div class="form-group">
              <label for="c-name">Your Name</label>
              <input id="c-name" type="text" placeholder="John Doe" required>
            </div>
            <div class="form-group">
              <label for="c-email">Email Address</label>
              <input id="c-email" type="email" placeholder="you@company.com" required>
            </div>
            <div class="form-group">
              <label for="c-service">Service Needed</label>
              <select id="c-service">
                ${APP_DATA.services.map(s => `<option value="${s.title}" ${s.title === defaultService ? 'selected' : ''}>${s.title}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="c-msg">Project Details</label>
              <textarea id="c-msg" rows="3" placeholder="Tell us about your goals and timeline..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">
              Send Inquiry <i data-lucide="send" style="width:17px;height:17px;"></i>
            </button>
          </form>
        `);

        document.getElementById('contact-modal-form').addEventListener('submit', e => {
            e.preventDefault();
            closeModal();
            showToast('Inquiry sent! Our team will reply within 24 hours.');
        });
    }

    function openDeveloperModal() {
        const dev = APP_DATA.developer;
        openModal(`
          <div class="dev-modal-header">
            <img class="dev-avatar" src="${dev.avatar}" alt="${dev.handle}">
            <h2 style="font-family:var(--font-display);font-size:1.8rem;">${dev.handle}</h2>
            <span class="dev-handle"><i data-lucide="badge-check" style="width:15px;height:15px;"></i> ${dev.role}</span>
            <p style="color:var(--muted);font-size:0.93rem;max-width:44ch;margin-top:4px;">${dev.bio}</p>
          </div>

          <div class="dev-skills">
            ${dev.skills.map(sk => `<span class="skill-tag">${sk}</span>`).join('')}
          </div>

          <div class="dev-links-grid">
            ${dev.socials.map(s => {
            const isEmail = s.name === 'Gmail';
            return `
                <div class="dev-link-item">
                  <a href="${s.url}" ${isEmail ? '' : 'target="_blank" rel="noopener noreferrer"'} class="dev-link-left" style="flex:1;">
                    <div class="service-icon" style="width:40px;height:40px;border-radius:10px;background:var(--glow);color:var(--primary);">
                      <i data-lucide="${s.icon}" style="width:18px;height:18px;"></i>
                    </div>
                    <div>
                      <strong>${s.name}</strong>
                      <span>${s.label}</span>
                    </div>
                  </a>
                  ${isEmail
                    ? `<button class="copy-btn" data-copy-email="${dev.email}">Copy</button>`
                    : `<a href="${s.url}" target="_blank" rel="noopener noreferrer" style="color:var(--muted);"><i data-lucide="arrow-up-right" style="width:18px;height:18px;"></i></a>`
                }
                </div>
              `;
        }).join('')}
          </div>
        `);

        const copyBtn = document.querySelector('[data-copy-email]');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const email = copyBtn.dataset.copyEmail;
                const temp = document.createElement('input');
                temp.value = email;
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                temp.remove();
                showToast(`Copied: ${email}`);
            });
        }
    }

    /* -----------------------------------------------------------------------
     * 7. INTERACTIONS, SCROLL ANIMATIONS & COUNTERS
     * ----------------------------------------------------------------------- */
    function initInteractions() {
        // Global modal triggers
        document.addEventListener('click', e => {
            const trigger = e.target.closest('[data-open-modal]');
            if (!trigger) return;
            const type = trigger.dataset.openModal;
            if (type === 'contact') openContactModal();
            if (type === 'showcase') openShowcaseModal();
            if (type === 'developer') openDeveloperModal();
        });

        document.getElementById('modal-close').addEventListener('click', closeModal);
        backdrop().addEventListener('click', e => {
            if (e.target === backdrop()) closeModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && backdrop().classList.contains('open')) closeModal();
        });

        // Mobile menu
        const mobileBtn = document.getElementById('mobile-toggle');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));
        mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

        // Service Filter Pills
        document.querySelectorAll('#service-filters .filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('#service-filters .filter-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                renderServices(pill.dataset.filter);
            });
        });

        // FAQ Accordion
        document.querySelectorAll('.faq-trigger').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.faq-item');
                const content = item.querySelector('.faq-content');
                const isOpen = item.classList.contains('open');

                document.querySelectorAll('.faq-item').forEach(el => {
                    el.classList.remove('open');
                    el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
                    el.querySelector('.faq-content').style.maxHeight = null;
                    el.querySelector('.faq-content').style.opacity = '0';
                });

                if (!isOpen) {
                    item.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                    content.style.maxHeight = content.scrollHeight + 'px';
                    content.style.opacity = '1';
                }
            });
        });

        // Subscribe form validation + toast
        document.getElementById('subscribe-form').addEventListener('submit', e => {
            e.preventDefault();
            const input = document.getElementById('subscribe-email');
            const val = input.value.trim();
            const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
            if (!emailOk) {
                showToast('Please enter a valid email address.');
                input.focus();
                return;
            }
            input.value = '';
            showToast('Subscribed! You will now receive project updates.');
        });

        // Subtle Hero 3D Tilt
        const tiltEl = document.getElementById('hero-tilt');
        if (tiltEl) {
            tiltEl.addEventListener('mousemove', e => {
                const rect = tiltEl.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                tiltEl.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
            });
            tiltEl.addEventListener('mouseleave', () => {
                tiltEl.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
            });
        }

        // Scroll Progress Bar + Sticky Header Shadow + Active Nav Highlight
        const progress = document.getElementById('scroll-progress');
        const header = document.getElementById('site-header');
        const navAnchors = document.querySelectorAll('.nav-links a');
        const sections = document.querySelectorAll('main section[id]');

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            progress.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
            header.classList.toggle('scrolled', scrollTop > 20);

            let currentId = 'home';
            sections.forEach(sec => {
                if (scrollTop >= sec.offsetTop - 160) currentId = sec.id;
            });
            navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
        }, { passive: true });

        // Intersection Observer for Reveal Animations & Animated Counters
        const countersAnimated = new Set();
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');

                const counter = entry.target.querySelector('[data-target]');
                if (counter && !countersAnimated.has(counter)) {
                    countersAnimated.add(counter);
                    animateCounter(counter);
                }
            });
        }, { threshold: 0.16 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    /* -----------------------------------------------------------------------
     * 8. BOOTSTRAP APPLICATION
     * ----------------------------------------------------------------------- */
    function init() {
        injectStyles();
        renderApp();
        initThemeEngine();
        initInteractions();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();