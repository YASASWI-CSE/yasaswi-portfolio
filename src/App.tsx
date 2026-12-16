import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const EMAIL = "yasaswimaddi@gmail.com";
const projects = [
  { n: "01", title: "Banking Management System", status: "In progress", stack: ["React.js", "Java", "Spring Boot", "MySQL"],
    points: ["Full-stack banking app: React.js frontend on Spring Boot services.", "RESTful APIs powering banking operations between frontend and backend.", "MySQL for structured storage of banking information.", "Application architecture, database connectivity and integration."] },
  { n: "02", title: "Campus Event Management Portal", status: "Built", stack: ["React.js", "Java", "Spring Boot", "MySQL"],
    points: ["Separate student and administrator experiences.", "REST APIs for events, student registrations and participant data.", "MySQL holding event details, student info and registration records.", "Authentication and event management wired through React.js."] },
  { n: "03", title: "Bank Loan Approval Prediction", status: "Built", stack: ["Python", "Scikit-Learn", "Streamlit"],
    points: ["ML app predicting loan approval from applicant financial data.", "Preprocessing, feature engineering and classification models.", "Logistic Regression, Random Forest and Gradient Boosting compared with cross-validation.", "Interactive Streamlit interface for live predictions."] },
];
const skills: [string, string[]][] = [
  ["Programming", ["Java", "Python", "JavaScript", "SQL"]],
  ["Frontend", ["React.js", "HTML5", "CSS3"]],
  ["Backend", ["Spring Boot", "Node.js", "Express.js", "REST APIs"]],
  ["Databases", ["MySQL", "MongoDB"]],
  ["Core concepts", ["OOP", "Data Structures", "DBMS", "CRUD", "SDLC"]],
  ["Machine learning", ["Scikit-Learn", "Preprocessing", "Classification", "Model evaluation"]],
  ["Tools", ["Git", "GitHub", "VS Code", "Eclipse", "Postman", "Cursor", "Claude Code"]],
];
const Reveal = ({ children, d = 0 }: { children: React.ReactNode; d?: number }) => (
  <motion.div initial={{ y: 28 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: d, ease: "easeOut" }}>{children}</motion.div>
);
const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-sm font-bold uppercase tracking-[0.14em] text-(--color-accent)">{children}</p>
);
function Magnetic({ href, children, dark }: { href: string; children: React.ReactNode; dark?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current!, r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  return (
    <a ref={ref} href={href} onMouseMove={move} onMouseLeave={() => (ref.current!.style.transform = "")}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold transition-[transform,background-color] duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--color-accent) ${dark ? "bg-(--color-ink) text-(--color-canvas) hover:bg-(--color-accent)" : "bg-(--color-accent) text-white hover:bg-(--color-ink)"}`}>
      {children}
    </a>
  );
}

export default function App() {
  useEffect(() => {
    const l = new Lenis();
    let id = requestAnimationFrame(function f(t) { l.raf(t); id = requestAnimationFrame(f); });
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  const words = ["Java", "Spring Boot", "React.js", "MySQL", "Python", "Machine Learning", "REST APIs", "Node.js"];
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 backdrop-blur bg-(--color-canvas)/80">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-xl font-extrabold">MY<span className="text-(--color-accent)">.</span></a>
          <div className="flex gap-5 text-sm font-medium sm:gap-8">
            {["Work", "Toolbox", "Wins", "Contact"].map((x) => (
              <a key={x} href={`#${x.toLowerCase()}`} className="py-2 hover:text-(--color-accent) focus-visible:ring-2 focus-visible:ring-(--color-accent)">{x}</a>
            ))}
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-32 md:grid-cols-[1.5fr_1fr] md:items-end md:pt-40">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 text-sm font-bold uppercase tracking-[0.14em]">Chennai · B.Tech CSE · Class of 2027</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
              className="font-display text-[clamp(3.4rem,11vw,8.5rem)] font-extrabold leading-[0.9] tracking-tight">
              Maddi<br />Yasaswi<span className="text-(--color-accent)">.</span>
            </motion.h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed opacity-80">
              I build full-stack software — Java and Spring Boot behind, React in front — and I like problems where the code has to be reliable, like banking and loans.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic href="#work">See my work <ArrowUpRight size={18} /></Magnetic>
              <Magnetic href={`mailto:${EMAIL}`} dark>Say hello</Magnetic>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative mx-auto w-full max-w-sm">
            <div className="absolute -right-3 -bottom-3 h-full w-full rounded-[2rem] bg-(--color-accent)" />
            <img src="/img/portrait.jpg" alt="Portrait of Maddi Yasaswi" width={900} height={1137} className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
          </motion.div>
        </section>

        <div className="rule overflow-hidden border-b-[1.5px] border-(--color-ink) bg-(--color-ink) py-4 text-(--color-canvas)" aria-hidden>
          <div className="marq flex w-max gap-10 whitespace-nowrap font-display text-2xl font-bold">
            {[...words, ...words, ...words, ...words].map((w, i) => <span key={i}>{w} <span className="text-(--color-accent)">✦</span></span>)}
          </div>
        </div>

        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 sm:grid-cols-2 md:grid-cols-4">
          {[["9.1", "CGPA out of 10"], ["Top 7", "Accentra Hackforge AI Hackathon"], ["SIH", "Smart India Hackathon, college-selected"], ["3", "Projects, full-stack and ML"]].map(([a, b], i) => (
            <Reveal key={a} d={i * 0.08}>
              <p className="font-display text-6xl font-extrabold text-(--color-accent)">{a}</p>
              <p className="mt-2 max-w-[16rem] font-medium">{b}</p>
            </Reveal>
          ))}
        </section>

        <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-16">
          <Reveal><Label>Selected work</Label><h2 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">Things I've built</h2></Reveal>
          <div className="mt-12">
            {projects.map((p) => (
              <Reveal key={p.n}>
                <article className="rule grid gap-6 py-10 md:grid-cols-[6rem_1fr_1.2fr]">
                  <p className="font-display text-5xl font-extrabold text-(--color-accent)">{p.n}</p>
                  <div>
                    <h3 className="font-display text-3xl font-extrabold leading-tight">{p.title}</h3>
                    <span className="mt-3 inline-block rounded-full border-[1.5px] border-(--color-ink) px-3 py-1 text-sm font-bold">{p.status}</span>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((s) => <span key={s} className="rounded-full bg-(--color-ink) px-3 py-1 text-sm font-medium text-(--color-canvas)">{s}</span>)}
                    </div>
                  </div>
                  <ul className="space-y-3 text-lg leading-snug opacity-85">
                    {p.points.map((x) => <li key={x} className="flex gap-3"><span className="text-(--color-accent)">▸</span>{x}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="toolbox" className="scroll-mt-16 bg-(--color-ink) py-20 text-(--color-canvas)">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal><Label>Toolbox</Label><h2 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">What I work with</h2></Reveal>
            <dl className="mt-12">
              {skills.map(([k, v]) => (
                <Reveal key={k}>
                  <div className="grid gap-2 border-t border-white/25 py-5 md:grid-cols-[14rem_1fr]">
                    <dt className="font-display text-xl font-bold text-(--color-accent)">{k}</dt>
                    <dd className="flex flex-wrap gap-x-6 gap-y-1 text-lg">{v.map((s) => <span key={s}>{s}</span>)}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
            <p className="mt-8 opacity-70">Also: problem-solving, teamwork, communication, adaptability.</p>
          </div>
        </section>

        <section id="wins" className="mx-auto grid max-w-6xl scroll-mt-16 gap-14 px-6 py-24 md:grid-cols-2">
          <Reveal>
            <Label>Wins</Label>
            <h2 className="mt-3 font-display text-4xl font-extrabold">Hackathons</h2>
            <ul className="mt-6 space-y-4 text-lg">
              <li className="rule pt-4">Top 7 finish at the <b>Accentra Hackforge AI Hackathon</b>.</li>
              <li className="rule pt-4">Selected by the college for the <b>Smart India Hackathon</b>, working on a real-world problem statement.</li>
            </ul>
            <h2 className="mt-12 font-display text-4xl font-extrabold">Certificates</h2>
            <ul className="mt-6 space-y-4 text-lg">
              {["HackerRank — Java", "HackerRank — SQL", "STEP — Business English Certificate (BEC)"].map((c) => <li key={c} className="rule pt-4">{c}</li>)}
            </ul>
          </Reveal>
          <Reveal d={0.1}>
            <Label>Education</Label>
            <h2 className="mt-3 font-display text-4xl font-extrabold">B.Tech, Computer Science</h2>
            <div className="mt-6 rounded-3xl border-[1.5px] border-(--color-ink) p-8">
              <p className="font-display text-6xl font-extrabold text-(--color-accent)">9.1<span className="text-2xl text-(--color-ink)"> / 10</span></p>
              <p className="mt-4 text-xl font-bold">Vel Tech Rangarajan Dr. Sagunthala R&amp;D Institute of Science and Technology</p>
              <p className="mt-1 opacity-75">Chennai · Expected 2027</p>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="mx-4 mb-4 scroll-mt-16 rounded-[2rem] bg-(--color-accent) px-6 py-20 text-white md:mx-6">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] font-extrabold leading-[0.95]">Looking for an intern or a first role? Let's talk.</h2>
              <div className="mt-10 flex flex-wrap gap-4">
                <Magnetic href={`mailto:${EMAIL}`} dark><Mail size={18} /> {EMAIL}</Magnetic>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium">
                <a className="inline-flex items-center gap-2 py-1 hover:underline" href="tel:+918688565588"><Phone size={18} /> +91 86885 65588</a>
                <a className="inline-flex items-center gap-2 py-1 hover:underline" href="https://github.com/YASASWI-CSE" target="_blank" rel="noreferrer"><Github size={18} /> YASASWI-CSE</a>
                <a className="inline-flex items-center gap-2 py-1 hover:underline" href="https://linkedin.com/in/yasaswi-maddi-b19765364" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
                <span className="inline-flex items-center gap-2 py-1"><MapPin size={18} /> Chennai, India</span>
              </div>
            </Reveal>
          </div>
        </section>
        <footer className="px-6 py-8 text-center text-sm opacity-70">© 2026 Maddi Yasaswi</footer>
      </main>
    </>
  );
}
