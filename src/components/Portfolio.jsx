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
  FaNodeJs,
  FaGithub,
  FaLinkedin,
  FaExternalLinkAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGraduationCap,
  FaSchool,
  FaUniversity,
  FaLaptopCode,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaJava,
  FaBootstrap,
  FaPython,
  FaFacebook,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiFigma,
  SiTypescript,
  SiNextdotjs,
  SiJquery,
  SiIntellijidea,
  SiEclipseide,
} from "react-icons/si";
import { DiMysql } from "react-icons/di";

gsap.registerPlugin(ScrollTrigger);

// AWS Custom Icon
const AWSIcon = ({ size = 32, className = "text-orange-500" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L2 7v10l10 5 10-5V7l-10-5zm-1.5 14.25h-3v-1.5h3v1.5zm0-3h-3v-1.5h3v1.5zm0-3h-3v-1.5h3v1.5zm7.5 6h-3v-1.5h3v1.5zm0-3h-3v-1.5h3v1.5zm0-3h-3v-1.5h3v1.5z" />
  </svg>
);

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
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), 100);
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
      { threshold: 0.6, rootMargin: "0px 0px -40% 0px" }
    );

    ["about", "skills", "experience", "projects", "education", "contact"].forEach((id) => {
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
      }
    );
    gsap.from(
      ".tree-line",
      { scaleY: 0, duration: 1, stagger: 0.2, ease: "power3.out" },
      "-=0.6"
    );
  }, []);

  // SKILLS DATA
  const skills = {
    frontend: [
      { Icon: FaHtml5, name: "HTML5", level: 95 },
      { Icon: FaCss3Alt, name: "CSS3", level: 92 },
      { Icon: FaJsSquare, name: "JavaScript", level: 90 },
      { Icon: FaReact, name: "React", level: 88 },
      { Icon: SiTypescript, name: "TypeScript", level: 85 },
      { Icon: SiNextdotjs, name: "Next.js", level: 80 },
      { Icon: FaBootstrap, name: "Bootstrap", level: 75 },
      { Icon: SiJquery, name: "jQuery", level: 70 },
    ],
    backend: [
      { Icon: FaNodeJs, name: "Node.js", level: 90 },
      { Icon: SiExpress, name: "Express", level: 88 },
      { Icon: SiMongodb, name: "MongoDB", level: 85 },
      { Icon: DiMysql, name: "MySQL", level: 80 },
      { Icon: FaJava, name: "Java", level: 78 },
      { Icon: FaPython, name: "Python", level: 82 },
      { Icon: AWSIcon, name: "AWS", level: 75 },
    ],
    design: [
      { Icon: SiFigma, name: "Figma", level: 85 },
      { Icon: FaReact, name: "UI/UX", level: 90 },
      { Icon: FaCss3Alt, name: "Tailwind", level: 80 },
    ],
    tools: [
      { Icon: FaGithub, name: "Git/GitHub", level: 95 },
      { Icon: FaReact, name: "VS Code", level: 92 },
      { Icon: SiIntellijidea, name: "IntelliJ IDEA", level: 88 },
      { Icon: SiEclipseide, name: "Eclipse", level: 85 },
      { Icon: FaLaptopCode, name: "Postman", level: 90 },
    ],
  };

  // PROJECTS DATA
  const projects = [
    {
      title: "OBS Agency",
      desc: "Modern Agency Website with GSAP Animations",
      tech: ["HTML", "CSS", "JavaScript", "GSAP"],
      img: "/assets/Agency.avif",
      live: "https://sumitmishra84.github.io/obys-agency/",
      github: "https://github.com/sumitmishra84/obys-agency",
    },
    {
      title: "Password Generator",
      desc: "Secure & Customizable Password Tool",
      tech: ["React", "Tailwind CSS"],
      img: "/assets/Pass-Generater.avif",
      live: "https://password-generator-sumit.netlify.app",
      github: "https://github.com/sumitmishra84/password-generator",
    },
    {
      title: "Weather Application",
      desc: "Real-time Weather with API",
      tech: ["HTML", "CSS", "JavaScript"],
      img: "/assets/Weather-application.avif",
      live: "https://sumitmishra84.github.io/Weather-Application/",
      github: "https://github.com/sumitmishra84/Weather-Application",
    },
    {
      title: "Cyber Shield-1",
      desc: "Cybersecurity Landing Page",
      tech: ["React", "Tailwind", "Framer Motion"],
      img: "/assets/Cyber Shield-1.avif",
      live: "https://cybershieldtechnologies.com/",
      github: "https://github.com/sumitmishra84/cybershield-1",
    },
    {
      title: "Cyber Shield-2",
      desc: "Advanced Security Dashboard (In Progress)",
      tech: ["React", "Node.js", "MongoDB", "JWT"],
      img: "/assets/Cyber Shield-2.avif",
      live: "#",
      github: "https://github.com/sumitmishra84/cybershield-2",
    },
    {
      title: "CRM System",
      desc: "Customer Relationship Management",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      img: "/assets/CRM.avif",
      live: "#",
      github: "https://github.com/sumitmishra84/crm-system",
    },
  ];

  const experiences = [
    {
      company: "Cybershield",
      role: "Full Stack Developer",
      duration: "Nov 2025 – Present",
      desc: "Building secure MERN dashboards with JWT, OWASP standards & real-time features.",
      icon: "C",
    },
    {
      company: "Webikka, Maharashtra",
      role: "Full Stack Developer",
      duration: "Sep 2025 – Nov 2025",
      desc: "Developed full-stack e-commerce platform with Stripe & UPI integration.",
      icon: "W",
    },
    {
      company: "NIELIT Delhi",
      role: "Full Stack Intern",
      duration: "Jan 2025 – July 2025",
      desc: "Worked on government web portals using MERN stack & REST APIs.",
      icon: "N",
    },
  ];

  const education = [
    {
      degree: "Class 10th",
      institution: "S.K. Inter College, Basani, UP",
      year: "2016",
      grade: "65%",
      Icon: FaSchool,
    },
    {
      degree: "Class 12th – PCM",
      institution: "S.K. Inter College, Basani, UP",
      year: "2018",
      grade: "61%",
      Icon: FaGraduationCap,
    },
    {
      degree: "Bachelor of Arts (BA)",
      institution: "M.G.K.V.P University",
      year: "2021",
      grade: "52%",
      Icon: FaUniversity,
    },
    {
      degree: "PG Diploma in Web Design",
      institution: "Government College Lucknow",
      year: "2023",
      grade: "76%",
      Icon: FaLaptopCode,
    },
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "LNCT University, Bhopal",
      year: "2023 – 2025",
      grade: "8.89 SCGPA",
      Icon: FaLaptopCode,
    },
  ];

  const navItems = ["about", "skills", "experience", "projects", "education", "contact"];

  // EMAILJS SEND FUNCTION
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ubtj4or",           // SERVICE ID
        "template_mf9hrc3",         // TEMPLATE ID
        formRef.current,
        "buS4AOHUQ4QUE3Tq0"     // ← YEH APNA USER ID DAALO (EmailJS Account se)
      )
      .then(
        () => {
          alert("Message Sent! Thank You");
          setForm({ name: "", email: "", subject: "", message: "" });
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("Failed to send. Try again.");
        }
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
            <h1 className="text-xl font-bold text-cyan-400">Sumit</h1>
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

        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 md:w-2 md:h-2 bg-cyan-400/30 rounded-full animate-float"
              style={{
                left: `${15 + Math.random() * 70}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${10 + Math.random() * 10}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Hi, I'm <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Sumit Mishra
                </span>
              </h1>
              <p className="text-3xl md:text-4xl font-bold text-white">
                Full Stack Developer
              </p>
              <p className="text-lg md:text-xl text-cyan-300">
                Web Designer • UI/UX • Problem Solver
              </p>
              <p className="text-gray-300 text-base md:text-lg max-w-xl">
                I build{" "}
                <span className="text-cyan-400 font-bold">
                  fast, secure, beautiful
                </span>{" "}
                web apps using{" "}
                <span className="text-cyan-300 font-bold">MERN Stack</span>.
              </p>

              <div className="grid grid-cols-3 gap-4 max-w-sm">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-cyan-500/20">
                  <h3 className="text-3xl font-bold text-cyan-400">1+</h3>
                  <p className="text-xs text-gray-300">Years</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-cyan-500/20">
                  <h3 className="text-3xl font-bold text-cyan-400">20+</h3>
                  <p className="text-xs text-gray-300">Projects</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-cyan-500/20">
                  <h3 className="text-3xl font-bold text-cyan-400">100%</h3>
                  <p className="text-xs text-gray-300">Satisfaction</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition"
                >
                  <span className="relative z-10">View Work</span>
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
                <div className="absolute -inset-3 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition duration-700" />
                <img
                  src="/assets/Sumit.png"
                  alt="Sumit"
                  className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-6 border-cyan-500/50 object-cover shadow-2xl animate-float-slow"
                  onError={(e) => (e.target.style.display = "none")}
                />
                <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce">
                  Available
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-14 border-2 border-cyan-400 rounded-full flex justify-center">
            <div className="w-2 h-6 bg-cyan-400 rounded-full mt-2 animate-pulse" />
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
            Skills
          </h2>
          <p className="text-gray-400">Hover to see proficiency</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
          {Object.entries(skills).map(([cat, list]) => (
            <div key={cat} className="group perspective-1000">
              <div
                className="relative preserve-3d group-hover:rotate-y-180 transition-all duration-700"
                style={{ minHeight: "580px" }}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-cyan-900/20 to-blue-900/20 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30 shadow-2xl overflow-y-auto">
                  <h3 className="text-2xl font-bold text-cyan-300 text-center mb-6 capitalize">
                    {cat}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {list.map(({ Icon, name }) => (
                      <div
                        key={name}
                        className="flex flex-col items-center p-3 rounded-xl bg-white/5 hover:bg-cyan-500/10 transition min-h-[80px] justify-center"
                      >
                        <Icon size={32} className="text-cyan-400 mb-2" />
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
          Projects
        </h2>
        <p className="text-center text-gray-400 mb-12">Click to explore live</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((proj, i) => (
            <div
              key={i}
              id={`box-proj-${i}`}
              className="group relative transform-gpu"
              style={{ transformStyle: "preserve-3d" }}
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const { left, top, width, height } =
                  card.getBoundingClientRect();
                const x = (e.clientX - left) / width - 0.5;
                const y = (e.clientY - top) / height - 0.5;
                card.style.transform = `perspective(1000px) rotateY(${
                  x * 20
                }deg) rotateX(${-y * 20}deg) scale(1.05)`;
              }}
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform =
                  "perspective(1000px) rotateY(0) rotateX(0) scale(1)")
              }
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
                        "https://via.placeholder.com/400x200/1e293b/06b6d4?text=No+Image")
                    }
                  />
                  {proj.live !== "#" && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg"
                      onClick={(e) => e.stopPropagation()}
                    >
                      LIVE
                    </a>
                  )}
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
                      Live Demo
                    </a>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border-2 border-cyan-500 text-cyan-300 py-2.5 rounded-xl text-center font-bold text-sm hover:bg-cyan-500 hover:text-white transition flex items-center justify-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Code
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
          Let's build something amazing!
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
                      sm0141136@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <FaPhone className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white font-medium">+91 8429081169</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                    <FaMapMarkerAlt className="text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white font-medium">Noida, Delhi</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              {[
                { Icon: FaGithub, href: "https://github.com/sumitmishra84" },
                {
                  Icon: FaLinkedin,
                  href: "https://www.linkedin.com/in/sumit-mishra-918813262/",
                },
                {
                  Icon: FaFacebook,
                  href: "https://www.facebook.com/profile.php?id=100053516353949",
                },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center hover:scale-110 transition shadow-lg"
                >
                  <Icon size={20} className="text-white" />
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
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-32"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="#0f172a"
              fillOpacity="0.8"
              d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,133.3C672,117,768,139,864,170.7C960,203,1056,245,1152,245.3C1248,245,1344,203,1392,181.3L1440,160L1440,320L0,320Z"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center">
          <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-2">
            Sumit Mishra
          </h3>
          <p className="text-gray-400 mb-8">
            Full Stack Developer • UI/UX • Problem Solver
          </p>

          <div className="flex justify-center gap-6 mb-8">
            {[
              {
                Icon: FaFacebookF,
                color: "from-blue-500 to-blue-700",
                href: "https://www.facebook.com/profile.php?id=100053516353949",
              },
              {
                Icon: FaTwitter,
                color: "from-cyan-400 to-blue-600",
                href: "#",
              },
              {
                Icon: FaInstagram,
                color: "from-pink-500 to-purple-600",
                href: "#",
              },
              {
                Icon: FaLinkedin,
                color: "from-blue-600 to-cyan-500",
                href: "https://www.linkedin.com/in/sumit-mishra-918813262/",
              },
              {
                Icon: FaGithub,
                color: "from-gray-400 to-gray-600",
                href: "https://github.com/sumitmishra84",
              },
            ].map(({ Icon, color, href }, i) => (
              <a
                key={i}
                href={href || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center shadow-lg hover:scale-125 transition-all duration-500 group`}
              >
                <Icon
                  size={20}
                  className="text-white group-hover:animate-spin"
                />
              </a>
            ))} 
          </div>

          <div className="flex justify-center mb-8">
            <a
              href="mailto:sm0141136@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Message Me
            </a>
          </div>

          <p className="text-sm text-gray-500">
            © 2025 Sumit Mishra. Crafted with love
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