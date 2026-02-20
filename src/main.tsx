import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Github, 
  Mail, 
  ExternalLink, 
  Code2, 
  BrainCircuit, 
  Layers, 
  Camera, 
  Terminal, 
  ChevronRight, 
  Globe, 
  User,
  Lightbulb,
  Target
} from 'lucide-react';
import './style.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { category: "Programming & Dev", icon: <Code2 className="w-5 h-5" />, items: ["JavaScript", "TypeScript", "Java", "React.js", "Next.js", "Spring Boot", "REST API", "WebSocket", "Express.js", "Node.js", "PHP"] },
    { category: "AI & Research", icon: <BrainCircuit className="w-5 h-5" />, items: ["Machine Learning", "Reinforcement Learning", "Q-Learning", "Intelligent Agents", "ONE Simulator", "DTN Research"] },
    { category: "Tools & Tech", icon: <Terminal className="w-5 h-5" />, items: ["Git", "GitHub", "TailwindCSS", "Material UI", "Formik/Yup", "LM Studio", "phpMyAdmin"] },
    { category: "Design & Creative", icon: <Camera className="w-5 h-5" />, items: ["UI/UX Design", "Web Architecture", "Visual Composition", "Photography"] }
  ];

  const projects = [
    {
      title: "Opportunistic Network Routing Research",
      desc: "Developed routing protocols (PRoPHET, Spray & Focus) with community detection in Delay Tolerant Network simulators.",
      tags: ["Java", "Research", "Networking"],
      category: "research"
    },
    {
      title: "AI Learning Models Implementation",
      desc: "Multi-output classification using Perceptron Rule and adaptive reinforcement learning systems.",
      tags: ["Python", "AI", "Reinforcement Learning"],
      category: "ai"
    },
    {
      title: "Admin Dashboard System",
      desc: "Employee management system with standardized request structures and form validation.",
      tags: ["React", "TypeScript", "MUI"],
      category: "web"
    },
    {
      title: "Explore JIN - Product Experience",
      desc: "Modern product page using Astro + ClientRouter featuring smooth scrolling and high-end animations.",
      tags: ["Astro", "Frontend", "Animation"],
      category: "web"
    },
    {
      title: "Global Popularity Report Module",
      desc: "Analytics feature tracking node interaction statistics every 24 hours in network simulations.",
      tags: ["Java", "Analytics", "Simulation"],
      category: "research"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0c]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-8 flex justify-between items-center">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400">HYPA.</span>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-indigo-400 transition-colors mt-2">About</a>
            <a href="#skills" className="hover:text-indigo-400 transition-colors mt-2">Skills</a>
            <a href="#projects" className="hover:text-indigo-400 transition-colors mt-2">Projects</a>
            <a href="#contact" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>OPEN FOR COLLABORATION</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Herodion Yulis <br />
            <span className="text-white">Putra Anugrah</span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            Computer Science Student • AI Developer • UI/UX Enthusiast.
            I design <span className="text-indigo-400">intelligent systems</span> and craft 
            <span className="text-emerald-400"> elegant digital experiences</span>.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-indigo-600/20 flex items-center group">
              View Projects <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a href="https://github.com/herodiony" target="_blank" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-bold transition-all flex items-center">
              <Github className="mr-2 w-5 h-5" /> GitHub
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-2xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity"></div>
            <div className="relative bg-[#151518] border border-white/10 p-8 rounded-2xl">
              <User className="w-12 h-12 text-indigo-500 mb-6" />
              <h3 className="text-2xl font-bold mb-4">About Me</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                I am a Computer Science student passionate about merging technical logic with visual creativity. Currently working at a startup, I've developed a strong ability to build production-ready systems while meeting tight deadlines.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-2xl font-bold text-indigo-400">100%</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Commitment</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="text-2xl font-bold text-emerald-400">AI/CS</div>
                  <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Specialization</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20">
                <Target className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">My Philosophy</h4>
                <p className="text-slate-400">Analytical Precision + Creative Vision + Real-World Testing. I believe the best tech emerges from this intersection.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                <BrainCircuit className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Current Focus</h4>
                <p className="text-slate-400">Deep diving into Reinforcement Learning, Agentic AI, and Autonomous Intelligent Systems.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section id="skills" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Technical Arsenal</h2>
            <p className="text-slate-500">The technologies and tools I use to bring ideas to life.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="p-6 bg-[#151518] border border-white/5 rounded-2xl hover:border-indigo-500/30 transition-all group">
                <div className="mb-4 p-3 bg-white/5 w-fit rounded-lg group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-colors">
                  {skill.icon}
                </div>
                <h3 className="font-bold mb-4">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-white/5 rounded-md text-slate-400 border border-white/5">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-2">Selected Works</h2>
              <p className="text-slate-500">A showcase of research and development projects.</p>
            </div>
            <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10 self-start">
              {['all', 'research', 'ai', 'web'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.filter(p => activeTab === 'all' || p.category === activeTab).map((project, idx) => (
              <div key={idx} className="group relative bg-[#151518] border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all flex flex-col">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-white/5 rounded-xl text-indigo-400">
                      {project.category === 'research' ? <Layers size={20} /> : project.category === 'ai' ? <BrainCircuit size={20} /> : <Globe size={20} />}
                    </div>
                    <div className="flex gap-2">
                      <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-slate-400 transition-colors">
                        <Github size={18} />
                      </a>
                      <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-slate-400 transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 inline-block p-4 bg-indigo-500/10 rounded-full text-indigo-400">
            <Lightbulb size={32} />
          </div>
          <h2 className="text-3xl font-bold mb-6">The Road Ahead</h2>
          <p className="text-xl text-slate-400 italic leading-relaxed">
            "My goal is to become an engineer capable of designing large-scale autonomous AI systems and contributing to next-generation intelligent technologies."
          </p>
          <div className="mt-12 flex justify-center space-x-12 opacity-50">
             <div className="text-center">
               <div className="text-3xl font-bold text-white">2024+</div>
               <div className="text-xs uppercase font-bold tracking-widest text-slate-500">Autonomous AI</div>
             </div>
             <div className="text-center">
               <div className="text-3xl font-bold text-white">CS</div>
               <div className="text-xs uppercase font-bold tracking-widest text-slate-500">In Progress</div>
             </div>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl"></div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">Let's build something <br/><span className="text-indigo-400">extraordinary.</span></h2>
            <p className="text-slate-500 max-w-sm">Open for collaborations and innovative projects in AI and Software Engineering.</p>
          </div>
          
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <a href="mailto:your-email@example.com" className="flex items-center justify-between px-6 py-4 bg-[#151518] border border-white/10 rounded-2xl hover:border-indigo-500/50 transition-all min-w-[280px]">
              <div className="flex items-center">
                <Mail className="mr-4 text-indigo-400" size={20} />
                <span className="font-medium">Get in Touch</span>
              </div>
              <ChevronRight size={16} />
            </a>
            <a href="https://github.com/herodiony" target="_blank" className="flex items-center justify-between px-6 py-4 bg-[#151518] border border-white/10 rounded-2xl hover:border-emerald-500/50 transition-all">
              <div className="flex items-center">
                <Github className="mr-4 text-emerald-400" size={20} />
                <span className="font-medium">herodiony</span>
              </div>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600 gap-4">
          <p>© {new Date().getFullYear()} Herodion Yulis Putra Anugrah. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Status: Available</span>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        html {
          scroll-behavior: smooth;
        }
      `}} />
    </div>
  );
};

createRoot(document.getElementById('app')!).render(<App />);