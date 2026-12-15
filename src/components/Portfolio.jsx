// src/components/Portfolio.jsx
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";

import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaGraduationCap,
  FaSchool,
  FaUniversity,
  FaLaptopCode,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBullhorn,
  FaChartLine,
  FaSearch,
  FaShareAlt,
  FaAmazon,
  FaSpotify,
  FaGlobe,
  FaWhatsapp,
  FaServer,

  // SEO & Digital Marketing Icons
  FaImage,
  FaFileAlt,
  FaSpellCheck,
  FaCopy,
  FaPenNib,
  FaSitemap,
  FaTachometerAlt,
} from "react-icons/fa";
import {
  SiFigma,
  SiGoogleads,
  SiMeta,
  SiSemrush,
  SiGoogleanalytics,
  SiCanva,
  SiClickup,
  SiGooglesearchconsole,
  SiHubspot, // CRM Management
  SiSalesforce, // Lead Management
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [clickedBox, setClickedBox] = useState(null);
  const formRef = useRef();

  const heroRef = useRef(null);
  const treeRef = useRef(null);

  // Hash Navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "") || "about";
      setActiveSection(hash);
      setTimeout(
        () =>
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }),
        100,
      );
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Mobile Detection
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Scroll Spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            window.history.replaceState(null, "", `#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.6, rootMargin: "0px 0px -40% 0px" },
    );

    [
      "about",
      "skills",
      "experience",
      "projects",
      "education",
      "contact",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    window.location.hash = id;
    setMenuOpen(false);
  };

  // Tree Animation
  useEffect(() => {
    gsap.fromTo(
      ".tree-node",
      { opacity: 0, y: 80, scale: 0.85 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: treeRef.current, start: "top 80%" },
      },
    );
  }, []);

  // SKILLS DATA (Performance Marketing me WhatsApp Marketing aur Hostinger add kiya gaya hai)
  const skills = {
    performanceMarketing: [
      { Icon: SiMeta, name: "Meta Ads (FB/IG)", level: 95 },
      { Icon: SiGoogleads, name: "Google Ads", level: 90 },
      { Icon: FaWhatsapp, name: "WhatsApp Marketing", level: 95 },
      { Icon: FaServer, name: "Hostinger Setup & Ads", level: 88 },
    ],
    seoMastery: [
      { Icon: FaSearch, name: "On-Page & Off-Page SEO", level: 95 },
      { Icon: FaGlobe, name: "Technical SEO & Website Audits", level: 94 },
      { Icon: SiSemrush, name: "Semrush & Ubersuggest", level: 92 },
      { Icon: SiGooglesearchconsole, name: "Google Search Console", level: 95 },
      { Icon: FaImage, name: "Favicon & Image SEO Optimization", level: 90 },
      { Icon: FaFileAlt, name: "Content SEO & Optimization", level: 92 },
      {
        Icon: FaSpellCheck,
        name: "Grammarly – Content Proofreading",
        level: 90,
      },
      { Icon: FaCopy, name: "Duplichecker – Plagiarism Checking", level: 90 },
      { Icon: FaPenNib, name: "SEO Content Writing & Optimization", level: 90 },
      {
        Icon: FaChartLine,
        name: "Keyword Research & Competitor Analysis",
        level: 93,
      },
      { Icon: FaSitemap, name: "XML Sitemap & Robots.txt", level: 92 },
      { Icon: FaTachometerAlt, name: "Core Web Vitals & PageSpeed", level: 88 },
    ],
    socialMediaHandling: [
      { Icon: SiGoogleanalytics, name: "GA4 Traffic & Analytics", level: 92 },
      { Icon: FaShareAlt, name: "Social Media Strategy", level: 95 },
      { Icon: SiCanva, name: "Canva Creatives & Ads", level: 90 },
      { Icon: FaBullhorn, name: "Brand Growth & Engagement", level: 90 },
      {
        Icon: FaInstagram,
        name: "Instagram Reels & Content Management",
        level: 92,
      },
      {
        Icon: FaLinkedin,
        name: "Facebook, Instagram & LinkedIn Management",
        level: 90,
      },
    ],
    toolsAndTech: [
      { Icon: FaServer, name: "Hostinger Domain & DNS Management", level: 92 },
      { Icon: SiClickup, name: "ClickUp Project Management", level: 85 },
      { Icon: SiFigma, name: "Figma UI/UX Design", level: 80 },
      { Icon: FaGithub, name: "Git, GitHub & Deployment", level: 82 },
      { Icon: SiHubspot, name: "HubSpot CRM Management", level: 85 },
      {
        Icon: FaChartLine,
        name: "Lead Tracking & Performance Reporting",
        level: 90,
      },
      { Icon: FaBullhorn, name: "Meta Ads & Campaign Management", level: 90 },
      { Icon: SiCanva, name: "Canva – Social Media Creatives", level: 90 },
    ],
  };

  // PROJECTS DATA
  const projects = [
    {
      title: "Money King – Website Development & Complete SEO",
      desc: "Developed and professionally optimized the company website by implementing technical SEO, on-page and off-page SEO, keyword research, competitor analysis, website audits, metadata optimization, structured data, sitemap, robots.txt, and Core Web Vitals improvements. Followed modern web development and SEO best practices to improve website performance and organic search visibility.",
      tech: [
        "Technical SEO",
        "On-Page SEO",
        "Off-Page SEO",
        "Google Search Console",
        "GA4",
        "SEMrush",
        "Screaming Frog",
        "Next.js",
        "TypeScript",
      ],
      img: "/assets/Agency.avif",
      live: "https://moneykingfinancial.com",
      github: "#",
    },
    {
      title: "Money King – Meta Ads & Social Media Management",
      desc: "Managed the company's digital marketing and social media presence across Facebook, Instagram, and LinkedIn. Worked on Meta Ads campaigns, audience targeting, lead generation, content planning, social media optimization, Instagram Reels management, and brand engagement to strengthen the company's online presence.",
      tech: [
        "Meta Ads",
        "Facebook Marketing",
        "Instagram Marketing",
        "LinkedIn Management",
        "Instagram Reels",
        "Canva",
        "Lead Generation",
        "Social Media Strategy",
      ],
      img: "/assets/Pass-Generater.avif",
      live: "https://moneykingfinancial.com",
      github: "#",
    },
    {
      title: "Money King – CRM & Business Operations Management",
      desc: "Handled CRM management, lead tracking, customer data management, sales pipeline monitoring, team coordination, and follow-up activities. Supported daily business operations, maintained lead records, generated reports, and coordinated with internal teams to improve workflow efficiency and customer relationship management.",
      tech: [
        "CRM Management",
        "Lead Management",
        "Customer Data Management",
        "Sales Operations",
        "MIS Reporting",
        "Team Coordination",
        "Data Management",
      ],
      img: "/assets/CRM.avif",
      live: "https://moneykingfinancial.com",
      github: "#",
    },
  ];
  // EXPERIENCE DATA
  const experiences = [
    {
      company: "Money King Financial Services Pvt. Ltd.",
      role: "SEO & Digital Marketing Executive",
      duration: "Aug 2025 – Present",
      desc: "Managing end-to-end SEO activities, including technical SEO, on-page and off-page optimization, keyword research, website audits, and performance tracking using Google Search Console, GA4, SEMrush, and Screaming Frog. Handling Meta Ads campaigns, Facebook, Instagram and LinkedIn management, Instagram Reels, lead generation, and CRM operations, including lead tracking, customer data management, and sales team coordination.",
      icon: "M",
    },
    {
      company: "Tech Helper Technology Pvt. Ltd., Bhopal",
      role: "Frontend Developer & SEO Optimisation",
      duration: "Mar 2025 – Jun 2025",
      desc: "Developed responsive and user-friendly web interfaces using React.js, JavaScript, HTML, CSS, and Tailwind CSS. Worked on website optimization, on-page SEO, keyword implementation, metadata optimization, responsive design, and website performance improvements. Collaborated with the development team to build and maintain web applications while following modern frontend development and SEO best practices.",
      icon: "T",
    },
    {
      company: "Freelance",
      role: "SEO & Digital Marketing Specialist",
      duration: "Freelance",
      desc: "Providing freelance SEO and digital marketing services, including keyword research, on-page SEO, technical website audits, content optimization, social media management, and digital marketing strategy. Helping businesses improve online visibility, website performance, search engine rankings, and audience engagement.",
      icon: "F",
    },
  ];
  // EDUCATION DATA
  const education = [
    {
      degree: "Class 10th",
      institution: "DJMBSS LUXMANPATTI,BHADOHI, UP",
      year: "2016",
      grade: "84.5%",
      Icon: FaSchool,
    },
    {
      degree: "Class 12th – PCM",
      institution: "VN GIC GYANPUR , BHADOHI , UP",
      year: "2018",
      grade: "68.2%",
      Icon: FaGraduationCap,
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Om Uchcha Shiksha Sansthan, Gopiganj, Bhadohi",
      year: "2019 - 2022",
      grade: "73.6%",
      Icon: FaUniversity,
    },
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "LNCT University, Bhopal",
      year: "2023 – 2025",
      grade: "8.6 CGPA",
      Icon: FaLaptopCode,
    },
  ];

  const navItems = [
    "about",
    "skills",
    "experience",
    "projects",
    "education",
    "contact",
  ];

  // EMAILJS SEND FUNCTION
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ubtj4or",
        "template_mf9hrc3",
        formRef.current,
        "buS4AOHUQ4QUE3Tq0",
      )
      .then(
        () => {
          alert("Message Sent! Thank You");
          setForm({ name: "", email: "", subject: "", message: "" });
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("Failed to send. Try again.");
        },
      );
  };

  const handleBoxClick = (id) => {
    setClickedBox(id);
    gsap.to(`#box-${id}`, {
      scale: 1.08,
      boxShadow: "0 0 40px rgba(6, 182, 212, 0.8)",
      duration: 0.4,
      yoyo: true,
      repeat: 1,
      onComplete: () => setClickedBox(null),
    });
  };

  return (
    <>
      {/* Desktop Nav */}
      {!isMobile && (
        <nav className="fixed right-6 top-6 z-50 bg-[#0F172A]/95 backdrop-blur-xl rounded-full px-6 py-4 border border-cyan-500/30 shadow-xl">
          <div className="flex gap-3">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`px-5 py-2 rounded-full font-bold uppercase text-xs tracking-wider transition-all ${
                  activeSection === item
                    ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/50"
                    : "text-cyan-300 hover:bg-cyan-500/20 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* Mobile Nav */}
      {isMobile && (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/95 backdrop-blur-xl border-b border-cyan-500/30">
          <div className="flex justify-between items-center px-5 py-4">
            <h1 className="text-xl font-bold text-cyan-400">Kishan</h1>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-cyan-400"
            >
              <div
                className={`w-7 h-0.5 bg-cyan-400 transition-all ${
                  menuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <div
                className={`w-7 h-0.5 bg-cyan-400 my-1.5 transition-all ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <div
                className={`w-7 h-0.5 bg-cyan-400 transition-all ${
                  menuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </button>
          </div>
          {menuOpen && (
            <div className="bg-[#0F172A]/98 pb-4">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-6 py-3 text-base font-medium text-cyan-300 hover:bg-cyan-500/20"
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
          )}
        </nav>
      )}

      {/* HERO SECTION */}
      <section
        id="about"
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] pt-16 md:pt-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/60 to-transparent" />
        <div className="absolute inset-0">
          <img
            src="/assets/hero-bg.jpg"
            alt="bg"
            className="w-full h-full object-cover opacity-40"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Hi, I'm <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Kishan Baranwal
                </span>
              </h1>
              <p className="text-3xl md:text-4xl font-bold text-white">
                SEO & Digital Marketing Executive
              </p>
              <p className="text-lg md:text-xl text-cyan-300">
                SEO Executive • Technical SEO • Keyword Research • Performance
                Marketing • WhatsApp Marketing • GA4
              </p>
              <p className="text-gray-300 text-base md:text-lg max-w-xl">
                Specializing in{" "}
                <span className="text-cyan-400 font-bold">
                  'SEO Optimization, Keyword Research, Technical SEO Audits,
                  Content Marketing, Social Media Marketing, and Google Ads
                  Management'
                </span>{" "}
                to drive high-converting leads.
              </p>

              <div className="grid grid-cols-3 gap-4 max-w-sm">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-cyan-500/20">
                  <h3 className="text-3xl font-bold text-cyan-400">2+</h3>
                  <p className="text-xs text-gray-300">Years Experience</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-cyan-500/20">
                  <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
                  <p className="text-xs text-gray-300">Campaigns</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-cyan-500/20">
                  <h3 className="text-3xl font-bold text-cyan-400">100%</h3>
                  <p className="text-xs text-gray-300">Dedication</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition"
                >
                  <span className="relative z-10">View Campaigns</span>
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-400 hover:text-white transition"
                >
                  Hire Me
                </button>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-[50%] blur-3xl opacity-50 group-hover:opacity-80 transition duration-700" />

                <img
                  src="/assets/MyProfessionalPic.png"
                  alt="Kishan"
                  className="relative w-80 h-[420px] md:w-[400px] md:h-[520px] rounded-[50%] border-6 border-cyan-500/50 object-contain object-center shadow-2xl animate-float-slow"
                />
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
                  Available
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        ref={treeRef}
        className="py-20 px-6 bg-gradient-to-br from-[#0a0e17] via-[#0f172a] to-[#1e293b] text-white overflow-hidden"
      >
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-3">
            Expertise & Skills
          </h2>
          <p className="text-gray-400">
            SEO Executive • Technical SEO • Keyword Research • Performance
            Marketing • WhatsApp Marketing • GA4
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([cat, list]) => (
            <div key={cat} className="group perspective-1000">
              <div
                className="relative preserve-3d group-hover:rotate-y-180 transition-all duration-700"
                style={{ minHeight: "520px" }}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-cyan-900/20 to-blue-900/20 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30 shadow-2xl overflow-y-auto">
                  <h3 className="text-2xl font-bold text-cyan-300 text-center mb-6 capitalize">
                    {cat.replace(/([A-Z])/g, " $1")}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {list.map(({ Icon, name }) => (
                      <div
                        key={name}
                        className="flex flex-col items-center p-3 rounded-xl bg-white/5 hover:bg-cyan-500/10 transition min-h-[80px] justify-center"
                      >
                        <Icon className="text-cyan-400 mb-2" size={32} />
                        <span className="text-xs text-gray-300 text-center">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 rotate-y-180 backface-hidden bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/40 shadow-2xl overflow-y-auto">
                  <h3 className="text-xl font-bold text-cyan-300 text-center mb-6">
                    Proficiency
                  </h3>
                  <div className="space-y-4">
                    {list.map(({ name, level }) => (
                      <div key={name}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-300">{name}</span>
                          <span className="text-cyan-400">{level}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full transition-all duration-1000"
                            style={{ width: `${level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="py-20 px-6 bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white relative"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent" />
        <h2 className="text-5xl md:text-6xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-16">
          Experience
        </h2>
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-cyan-500/50 via-cyan-400 to-transparent h-full hidden md:block" />
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`flex items-center mb-12 ${
                i % 2 === 0 ? "justify-start" : "justify-end"
              } md:justify-center relative`}
            >
              <div className="hidden md:block absolute left-1/2 w-5 h-5 bg-cyan-400 rounded-full -translate-x-1/2 shadow-lg shadow-cyan-400/50 animate-pulse" />
              <div
                className={`w-full md:w-96 p-6 rounded-2xl bg-gradient-to-r ${
                  i % 2 === 0
                    ? "from-cyan-900/20 to-blue-900/10"
                    : "from-blue-900/20 to-cyan-900/10"
                } backdrop-blur-xl border border-cyan-500/30 shadow-xl hover:shadow-cyan-400/30 transition-all duration-500 ${
                  i % 2 === 0 ? "md:mr-12" : "md:ml-12"
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-cyan-300">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-white">{exp.company}</p>
                  </div>
                </div>
                <p className="text-xs text-cyan-400 mb-2">{exp.duration}</p>
                <p className="text-sm text-gray-300">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="py-20 px-6 bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white"
      >
        <h2 className="text-5xl md:text-6xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-4">
          Campaigns & Projects
        </h2>
        <p className="text-center text-gray-400 mb-12">Click to explore work</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((proj, i) => (
            <div
              key={i}
              id={`box-proj-${i}`}
              className="group relative transform-gpu"
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => handleBoxClick(`proj-${i}`)}
            >
              <div className="relative h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl transition-all duration-500 group-hover:border-cyan-400">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) =>
                      (e.target.src =
                        "https://via.placeholder.com/400x200/1e293b/06b6d4?text=Marketing+Campaign")
                    }
                  />
                  <span className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    LIVE
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-cyan-300 mb-2">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                    {proj.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.tech?.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs font-medium border border-cyan-500/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-2.5 rounded-xl text-center font-bold text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition flex items-center justify-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Link
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        className="py-20 px-6 bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white"
      >
        <h2 className="text-5xl md:text-6xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-16">
          Education
        </h2>

        <div className="max-w-3xl mx-auto space-y-8">
          {education.map((edu, i) => (
            <div key={i} className="group relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition">
                <edu.Icon size={24} />
              </div>
              <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/30 shadow-xl hover:shadow-cyan-400/30 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-cyan-300">
                    {edu.degree}
                  </h3>
                  <span className="text-sm text-cyan-400">{edu.year}</span>
                </div>
                <p className="text-gray-300 mb-2">{edu.institution}</p>
                <span className="inline-block px-4 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full text-sm font-bold">
                  {edu.grade}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-20 px-6 bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white"
      >
        <h2 className="text-5xl md:text-6xl font-black text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-4">
          Get In Touch
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Let's grow your brand together!
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30">
              <h3 className="text-2xl font-bold text-cyan-300 mb-6">
                Contact Info
              </h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <FaEnvelope className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white font-medium">
                      kishanbaranwal7521@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <FaPhone className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white font-medium">+91 7521881896</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <FaMapMarkerAlt className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white font-medium">
                      Noida, Uttar Pradesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              {[
                {
                  Icon: FaGithub,
                  href: "https://github.com/KishanBaranwal01  ",
                },
                {
                  Icon: FaLinkedin,
                  href: "https://linkedin.com/in/kishan-baranwal-720a62222",
                },
                {
                  Icon: FaFacebook,
                  href: "https://www.facebook.com/krisna.baranwal.3",
                },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center hover:scale-110 transition shadow-lg"
                >
                  <Icon className="text-white" size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* CONTACT FORM WITH EMAILJS */}
          <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                name="name"
                placeholder=" "
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-6 py-5 bg-white/10 backdrop-blur-xl rounded-2xl border border-cyan-500/30 focus:border-cyan-400 focus:outline-none text-white placeholder-transparent peer transition"
              />
              <label className="absolute left-6 top-5 text-gray-400 peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-400 transition-all duration-300">
                Your Name
              </label>
            </div>

            <div className="relative">
              <input
                type="email"
                name="email"
                placeholder=" "
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-6 py-5 bg-white/10 backdrop-blur-xl rounded-2xl border border-cyan-500/30 focus:border-cyan-400 focus:outline-none text-white placeholder-transparent peer transition"
              />
              <label className="absolute left-6 top-5 text-gray-400 peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-400 transition-all duration-300">
                Your Email
              </label>
            </div>

            <div className="relative">
              <input
                type="text"
                name="subject"
                placeholder=" "
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-6 py-5 bg-white/10 backdrop-blur-xl rounded-2xl border border-cyan-500/30 focus:border-cyan-400 focus:outline-none text-white placeholder-transparent peer transition"
              />
              <label className="absolute left-6 top-5 text-gray-400 peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-400 transition-all duration-300">
                Subject
              </label>
            </div>

            <div className="relative">
              <textarea
                name="message"
                placeholder=" "
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-6 py-5 bg-white/10 backdrop-blur-xl rounded-2xl border border-cyan-500/30 focus:border-cyan-400 focus:outline-none text-white placeholder-transparent peer transition resize-none"
              />
              <label className="absolute left-6 top-5 text-gray-400 peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-focus:-top-3 peer-focus:text-xs peer-focus:text-cyan-400 transition-all duration-300">
                Your Message
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-cyan-500/50 transform hover:scale-105 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="relative py-20 px-6 bg-[#0a0e17] text-white overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f172a] to-transparent" />
        <div className="relative z-10 text-center">
          <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
            Kishan Baranwal
          </h3>
          <p className="text-gray-400 mb-8">
            SEO Executive • Technical SEO • Keyword Research • Performance
            Marketing • WhatsApp Marketing • GA4
          </p>
          <p className="text-sm text-gray-500">
            © 2026 Kishan Baranwal. All rights reserved.
          </p>
        </div>
      </footer>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-25px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float 8s ease-in-out infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </>
  );
};

export default Portfolio;
