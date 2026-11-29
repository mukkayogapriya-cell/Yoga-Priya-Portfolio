import { useEffect, useRef, useState, type FormEvent, type PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Braces,
  Check,
  ChevronRight,
  Code2,
  Download,
  Github,
  GraduationCap,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Send,
  Sparkles,
  Wallet,
  UtensilsCrossed,
  X,
  type LucideIcon,
} from "lucide-react";

const emailAddress = "mukkayogapriya@gmail.com";
const githubSearch =
  "https://github.com/search?q=Yoga+Priya+Mukka&type=users";
const linkedInSearch =
  "https://www.linkedin.com/search/results/people/?keywords=Yoga%20Priya%20Mukka";
const roles = ["Web Developer", "CSE Student", "Creative Problem Solver", "Tech Enthusiast"];
const heroTechnologies = ["HTML", "CSS", "JavaScript · basic", "Python", "MySQL"];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

type RevealProps = PropsWithChildren<{
  className?: string;
  delay?: number;
  id?: string;
}>;

function Reveal({ children, className, delay = 0, id }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      id={id}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading-centered" : ""}`}>
      <span className="eyebrow"><Sparkles size={14} aria-hidden="true" />{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`social-links${compact ? " social-links-compact" : ""}`}>
      <a
        className="social-link"
        href={githubSearch}
        target="_blank"
        rel="noreferrer"
        aria-label="Search GitHub for Yoga Priya Mukka"
        title="Find Yoga Priya Mukka on GitHub"
      >
        <Github size={18} aria-hidden="true" />
        {!compact && <span>GitHub</span>}
      </a>
      <a
        className="social-link"
        href={linkedInSearch}
        target="_blank"
        rel="noreferrer"
        aria-label="Search LinkedIn for Yoga Priya Mukka"
        title="Find Yoga Priya Mukka on LinkedIn"
      >
        <Linkedin size={18} aria-hidden="true" />
        {!compact && <span>LinkedIn</span>}
      </a>
      <a
        className="social-link"
        href={`mailto:${emailAddress}`}
        aria-label={`Email Yoga Priya at ${emailAddress}`}
        title={`Email ${emailAddress}`}
      >
        <Mail size={18} aria-hidden="true" />
        {!compact && <span>Email</span>}
      </a>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Yoga Priya Mukka, home">
        <span className="wordmark-mark">Y<span>.</span></span>
        <span>yoga priya<span className="wordmark-period">.</span></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav
        className={`primary-navigation${menuOpen ? " primary-navigation-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function TypingRole() {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(roles[0]);
      return;
    }

    const word = roles[wordIndex];
    const delay = !deleting && displayed === word ? 1100 : deleting ? 45 : 95;
    const timeout = window.setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === word) setDeleting(true);
      } else {
        const next = word.slice(0, Math.max(0, displayed.length - 1));
        setDisplayed(next);
        if (next.length === 0) {
          setDeleting(false);
          setWordIndex((index) => (index + 1) % roles.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, displayed, reduceMotion, wordIndex]);

  return (
    <span className="typing-line">
      <span className="sr-only">{roles.join(", ")}</span>
      <span className="typing-prefix">I&apos;m a </span>
      <span className="typing-word" aria-hidden="true">{displayed}</span>
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="availability-pill">
            <span className="availability-dot" aria-hidden="true" />
            Open to web development internships
          </div>
          <p className="hero-kicker">COMPUTER SCIENCE · CLASS OF 2028</p>
          <h1 id="hero-title">Hi, I&apos;m <span>Yoga Priya</span><br />Mukka<span className="hero-period">.</span></h1>
          <div className="hero-role"><TypingRole /></div>
          <p className="hero-intro">
            I&apos;m a computer science student who enjoys turning ideas into approachable,
            responsive web experiences. I&apos;m learning by building, one thoughtful project at a time.
          </p>
          <div className="hero-tech" aria-label="Current technologies">
            <span className="hero-tech-label">CURRENT TOOLKIT</span>
            {heroTechnologies.map((technology) => <span className="hero-tech-tag" key={technology}>{technology}</span>)}
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View My Work <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="/resume.pdf" download="Yoga-Priya-Mukka-Resume.pdf">
              Download Resume <Download size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-socials">
            <span>LET&apos;S CONNECT</span>
            <SocialLinks compact />
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-halo" aria-hidden="true" />
          <motion.div
            className="portrait-frame"
            animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
            transition={reduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="portrait-topline"><span /><span /><span /><p>creative / curious / coding</p></div>
            <img
              className="portrait-image"
              src="/images/yoga-priya-illustration.png"
              width="579"
              height="601"
              alt="Illustration of a student developer with glasses and a laptop"
              fetchPriority="high"
            />
            <div className="portrait-caption"><span className="caption-star"><Sparkles size={15} /></span><span>Dream it.<br /><strong>Build it.</strong></span></div>
          </motion.div>
          <motion.div
            className="floating-note note-code"
            animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [0, 3, 0] }}
            transition={reduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="note-icon"><Code2 size={19} /></span>
            <span><strong>Curious by nature</strong><small>Always learning</small></span>
          </motion.div>
          <motion.div
            className="floating-note note-location"
            animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
            transition={reduceMotion ? undefined : { duration: 5.7, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="location-pin"><MapPin size={16} /></span>
            <span><strong>Andhra Pradesh</strong><small>India</small></span>
          </motion.div>
          <div className="visual-sparkle sparkle-one" aria-hidden="true"><Sparkles size={18} /></div>
          <div className="visual-sparkle sparkle-two" aria-hidden="true"><span>✦</span></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17} aria-hidden="true" /></a>
    </section>
  );
}

const stats = [
  { value: "8.2", unit: "/10", label: "Current CGPA" },
  { value: "02", unit: "", label: "Projects built" },
  { value: "2028", unit: "", label: "Graduating" },
];

function About() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-title">
      <div className="about-layout page-width">
        <Reveal className="about-copy">
          <SectionHeading id="about-title" eyebrow="A little about me" title="Curious mind, builder at heart." />
          <p className="about-lead">
            Motivated and hardworking Computer Science Engineering student with a strong
            interest in web development and building user-friendly digital solutions.
          </p>
          <p>
            I&apos;m passionate about learning new technologies, solving problems, and creating
            innovative web applications. I believe the best way to learn is to stay curious,
            make things, and keep improving them.
          </p>
          <a className="text-link" href="#contact">A little more about my journey <ChevronRight size={16} /></a>
        </Reveal>
        <Reveal className="stat-grid" delay={0.12}>
          {stats.map((stat, index) => (
            <motion.article
              className="stat-card"
              key={stat.label}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <span className="stat-index">0{index + 1}</span>
              <p className="stat-value">{stat.value}<span>{stat.unit}</span></p>
              <p className="stat-label">{stat.label}</p>
            </motion.article>
          ))}
          <div className="about-note">
            <span className="about-note-icon"><Lightbulb size={18} /></span>
            <p>Learning by doing, and loving the process.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type SkillGroup = {
  title: string;
  context: string;
  icon: LucideIcon;
  skills: string[];
};

const skillGroups: SkillGroup[] = [
  { title: "Frontend foundations", context: "Web", icon: Braces, skills: ["HTML", "CSS", "JavaScript · Basic"] },
  { title: "Programming", context: "Core", icon: Code2, skills: ["Python", "C Programming"] },
  { title: "Data", context: "Query", icon: Monitor, skills: ["MySQL"] },
  { title: "Tools", context: "Workflow", icon: BriefcaseBusiness, skills: ["Git", "GitHub", "VS Code"] },
  { title: "How I work", context: "People & ideas", icon: BrainCircuit, skills: ["Problem solving", "Team collaboration"] },
];

function Skills() {
  return (
    <section className="section section-skills" id="skills" aria-labelledby="skills-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            eyebrow="What I work with"
            title="A growing toolkit."
            description="Honest foundations, practical projects, and plenty of room to keep learning."
            id="skills-title"
          />
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={index * 0.06}>
                <motion.article className="skill-card" whileHover={{ y: -4 }}>
                  <div className="skill-card-top">
                    <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
                    <span className="skill-context">{group.context}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
        <p className="skills-footnote"><span aria-hidden="true">✳</span> JavaScript is currently at a basic level; the rest reflects skills listed on my resume.</p>
      </div>
    </section>
  );
}

type Project = {
  number: string;
  title: string;
  summary: string;
  details: string[];
  technologies: string[];
  icon: LucideIcon;
  kind: "recipes" | "expenses";
};

const projects: Project[] = [
  {
    number: "01",
    title: "Food Recipe Finder",
    summary: "A responsive recipe-finding website that makes it easier to find something good to cook.",
    details: ["Search for recipes", "Filter by category", "Explore dynamic recipe cards"],
    technologies: ["HTML", "CSS", "JavaScript"],
    icon: UtensilsCrossed,
    kind: "recipes",
  },
  {
    number: "02",
    title: "Personal Expense Tracker",
    summary: "A simple way to track income and expenses, with balances that update as you go.",
    details: ["Add and delete transactions", "Calculate the balance automatically", "Save data in Local Storage"],
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    icon: Wallet,
    kind: "expenses",
  },
];

function RecipeArtwork() {
  return (
    <div className="project-art project-art-recipes" aria-hidden="true">
      <div className="art-browser"><span /><span /><span /><p>recipe finder</p></div>
      <div className="art-recipe-heading"><span>what sounds good?</span><i /></div>
      <div className="art-search"><span /><i /></div>
      <div className="art-recipe-row">
        <div className="art-food art-food-one"><span /></div>
        <div className="art-food art-food-two"><span /></div>
        <div className="art-food art-food-three"><span /></div>
      </div>
      <div className="art-category-row"><span /><span /><span /><span /></div>
    </div>
  );
}

function ExpenseArtwork() {
  return (
    <div className="project-art project-art-expenses" aria-hidden="true">
      <div className="art-browser"><span /><span /><span /><p>my expenses</p></div>
      <div className="art-money-row"><span /><span /><span /></div>
      <div className="art-chart">
        <div className="art-chart-label"><span /><span /></div>
        <div className="art-bars"><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="art-transaction"><span /><i /><i /></div>
      <div className="art-transaction"><span /><i /><i /></div>
    </div>
  );
}

function ProjectCard({ project, onPreview, index }: {
  project: Project;
  onPreview: (project: Project) => void;
  index: number;
}) {
  const Icon = project.icon;
  const search = `https://github.com/search?q=${encodeURIComponent(`"${project.title} Web Application"`)}&type=repositories`;

  return (
    <Reveal delay={index * 0.12}>
      <motion.article className="project-card" whileHover={{ y: -7 }} transition={{ duration: 0.2 }}>
        <div className="project-art-wrap">
          {project.kind === "recipes" ? <RecipeArtwork /> : <ExpenseArtwork />}
          <span className="project-number">{project.number}</span>
          <span className="project-icon"><Icon size={18} aria-hidden="true" /></span>
        </div>
        <div className="project-content">
          <div className="project-heading-row"><h3>{project.title}</h3><span className="project-arrow"><ArrowUpRight size={17} /></span></div>
          <p className="project-summary">{project.summary}</p>
          <ul className="project-features">
            {project.details.map((detail) => (
              <li key={detail}><Check size={14} aria-hidden="true" />{detail}</li>
            ))}
          </ul>
          <div className="project-tags">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="project-actions">
            <button type="button" className="project-button project-button-primary" onClick={() => onPreview(project)}>
              Interactive preview <ArrowRight size={15} />
            </button>
            <a
              className="project-button project-button-secondary"
              href={search}
              target="_blank"
              rel="noreferrer"
              aria-label={`Search GitHub for ${project.title}`}
            >
              <Github size={15} /> GitHub search
            </a>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

function RecipePreview() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const recipes = [
    { name: "Tomato basil pasta", type: "Lunch", time: "25 min" },
    { name: "Avocado toast", type: "Breakfast", time: "10 min" },
    { name: "Roasted veggie bowl", type: "Dinner", time: "35 min" },
  ];
  const categories = ["All", "Breakfast", "Lunch", "Dinner"];
  const matches = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(query.toLowerCase()) &&
    (category === "All" || recipe.type === category),
  );

  return (
    <div className="demo-recipe">
      <label className="demo-search-label" htmlFor="recipe-search">Find a recipe</label>
      <input id="recipe-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search recipes…" />
      <div className="demo-categories" aria-label="Filter recipes">
        {categories.map((item) => (
          <button type="button" className={category === item ? "is-selected" : ""} onClick={() => setCategory(item)} key={item}>
            {item}
          </button>
        ))}
      </div>
      <div className="demo-recipe-list" aria-live="polite">
        {matches.map((recipe, index) => (
          <article className="demo-recipe-card" key={recipe.name}>
            <span className={`demo-recipe-thumb thumb-${index + 1}`}><UtensilsCrossed size={20} /></span>
            <span><strong>{recipe.name}</strong><small>{recipe.type} · {recipe.time}</small></span>
            <ChevronRight size={17} aria-hidden="true" />
          </article>
        ))}
        {matches.length === 0 && <p className="demo-empty">No recipes match that search. Try another name or category.</p>}
      </div>
    </div>
  );
}

type Transaction = { id: number; name: string; amount: number; type: "Income" | "Expense" };

function ExpensePreview() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<Transaction["type"]>("Expense");
  const total = transactions.reduce(
    (balance, transaction) => balance + (transaction.type === "Income" ? transaction.amount : -transaction.amount),
    0,
  );

  function addTransaction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!name.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) return;
    setTransactions((current) => [...current, { id: Date.now(), name: name.trim(), amount: numericAmount, type }]);
    setName("");
    setAmount("");
  }

  return (
    <div className="demo-expense">
      <div className="demo-balance">
        <span>Current balance</span>
        <strong>₹{total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
      </div>
      <form className="demo-transaction-form" onSubmit={addTransaction}>
        <label>
          Description
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Books" required />
        </label>
        <div className="demo-form-row">
          <label>
            Amount (₹)
            <input type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" required />
          </label>
          <label>
            Type
            <select value={type} onChange={(event) => setType(event.target.value as Transaction["type"])}>
              <option>Expense</option>
              <option>Income</option>
            </select>
          </label>
        </div>
        <button className="demo-add-button" type="submit">Add transaction <ArrowRight size={14} /></button>
      </form>
      <div className="demo-transactions" aria-live="polite">
        <span className="demo-list-heading">Transactions</span>
        {transactions.length === 0 ? (
          <p className="demo-empty">Your demo is ready. Add an income or expense to see the balance update.</p>
        ) : transactions.map((transaction) => (
          <div className="demo-transaction" key={transaction.id}>
            <span>{transaction.name}<small>{transaction.type}</small></span>
            <strong className={transaction.type === "Income" ? "amount-income" : "amount-expense"}>
              {transaction.type === "Income" ? "+" : "−"}₹{transaction.amount.toLocaleString("en-IN")}
            </strong>
            <button
              type="button"
              className="demo-delete-button"
              aria-label={`Delete ${transaction.name}`}
              onClick={() => setTransactions((current) => current.filter((item) => item.id !== transaction.id))}
            ><X size={14} /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectPreviewDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!project) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [project]);

  return (
    <dialog
      className="preview-dialog"
      ref={dialogRef}
      aria-labelledby="preview-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {project && (
        <div className="preview-dialog-content">
          <div className="preview-dialog-heading">
            <span className="eyebrow">INTERACTIVE PROJECT PREVIEW</span>
            <button type="button" className="dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close project preview">
              <X size={19} />
            </button>
            <h2 id="preview-title">{project.title}</h2>
            <p>A small, working preview of the features described for this project.</p>
          </div>
          {project.kind === "recipes" ? <RecipePreview /> : <ExpensePreview />}
          <p className="preview-disclaimer">This interactive preview is included in the portfolio; it is not the original project deployment.</p>
        </div>
      )}
    </dialog>
  );
}

const interests: { label: string; icon: LucideIcon }[] = [
  { label: "Web development", icon: Code2 },
  { label: "Learning new technologies", icon: Lightbulb },
  { label: "Problem solving", icon: BrainCircuit },
  { label: "Logical thinking", icon: Braces },
  { label: "Building projects", icon: BriefcaseBusiness },
  { label: "Continuous learning", icon: Sparkles },
  { label: "Cooking", icon: UtensilsCrossed },
];

function Projects({ onPreview }: { onPreview: (project: Project) => void }) {
  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            eyebrow="A few things I've made"
            title="Small ideas, made useful."
            description="Hands-on web projects that helped me practice the fundamentals and build for real use."
            id="projects-title"
          />
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} onPreview={onPreview} index={index} />
          ))}
        </div>
        <p className="projects-note"><Github size={15} aria-hidden="true" /> GitHub search opens a search for the project name; direct repository URLs weren&apos;t included in the supplied materials.</p>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-education" id="education" aria-labelledby="education-title">
      <div className="page-width education-layout">
        <Reveal>
          <SectionHeading
            eyebrow="Where I'm learning"
            title="Education &amp; momentum."
            description="Building a strong foundation in computer science while exploring the craft of the web."
            id="education-title"
          />
        </Reveal>
        <Reveal className="education-timeline" delay={0.08}>
          <article className="education-card">
            <div className="timeline-marker"><GraduationCap size={19} aria-hidden="true" /></div>
            <div className="education-content">
              <div className="education-topline"><span className="education-label">BACHELOR OF TECHNOLOGY</span><span className="education-dates">2024 — 2028</span></div>
              <h3>B.Tech — Computer Science and Engineering</h3>
              <p className="education-college">Annamacharya Institute of Science and Technology, Tirupati</p>
              <div className="education-meta">
                <span><MapPin size={14} aria-hidden="true" /> Andhra Pradesh, India</span>
                <span className="cgpa-chip"><GraduationCap size={14} aria-hidden="true" /> 8.2 / 10 CGPA <i>(till 2-2)</i></span>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function LearningJourney() {
  const steps = [
    { number: "01", title: "Building for the web", description: "Practising responsive interfaces with HTML and CSS.", icon: Monitor },
    { number: "02", title: "Making pages interactive", description: "Learning JavaScript through search, filters, transaction flows, and local storage.", icon: Braces },
    { number: "03", title: "Growing as an engineer", description: "Pairing hands-on projects with an ongoing Computer Science education.", icon: GraduationCap },
  ];

  return (
    <section className="section section-journey" aria-labelledby="journey-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            id="journey-title"
            eyebrow="Still learning, always building"
            title="My learning journey."
            description="Growing through curiosity, coursework, and practical projects that help me learn."
          />
        </Reveal>
        <div className="journey-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 0.07}>
                <article className="journey-card">
                  <div className="journey-card-top">
                    <span className="journey-icon"><Icon size={18} aria-hidden="true" /></span>
                    <span className="journey-number">{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section className="section section-interests" aria-labelledby="interests-title">
      <div className="page-width">
        <Reveal className="interests-layout">
          <div>
            <span className="eyebrow"><Heart size={14} aria-hidden="true" /> Beyond the screen</span>
            <h2 id="interests-title">Things that keep me curious.</h2>
          </div>
          <div className="interest-list">
            {interests.map((interest) => {
              const Icon = interest.icon;
              return (
                <motion.span className="interest-chip" key={interest.label} whileHover={{ y: -3 }}>
                  <Icon size={15} aria-hidden="true" />{interest.label}
                </motion.span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const senderEmail = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !senderEmail || !message) {
      setStatus("Please complete each field before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${senderEmail}\n\n${message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message ready to send.");
  }

  return (
    <section className="section section-contact" id="contact" aria-labelledby="contact-title">
      <div className="page-width contact-layout">
        <Reveal className="contact-copy">
          <SectionHeading
            eyebrow="Say hello"
            title="Have an opportunity in mind?"
            description="I'm looking forward to connecting about web development internships, software opportunities, or a good idea."
            id="contact-title"
          />
          <a className="contact-email" href={`mailto:${emailAddress}`}>
            <span className="contact-email-icon"><Mail size={19} /></span>
            <span><small>DROP ME AN EMAIL</small><strong>{emailAddress}</strong></span>
            <ArrowUpRight size={18} className="contact-email-arrow" aria-hidden="true" />
          </a>
          <p className="contact-location"><MapPin size={16} aria-hidden="true" /> Andhra Pradesh, India</p>
          <SocialLinks />
        </Reveal>
        <Reveal delay={0.12}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>LET&apos;S START A CONVERSATION</span><Send size={17} aria-hidden="true" /></div>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows={4} placeholder="Tell me a little about what you have in mind…" required maxLength={3000} />
            <button className="button button-primary form-submit" type="submit">Send message <ArrowRight size={16} /></button>
            <p className="form-note" role="status" aria-live="polite">{status || "Your email app will open with the message ready to send."}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <a className="footer-brand" href="#home">
          <span className="wordmark-mark">Y<span>.</span></span>
          <span><strong>Yoga Priya Mukka</strong><small>STUDENT · ASPIRING WEB DEVELOPER</small></span>
        </a>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <SocialLinks compact />
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} Yoga Priya Mukka. Made with care.</span>
        <a href="#home">Back to top <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects onPreview={setActiveProject} />
        <Education />
        <LearningJourney />
        <Interests />
        <Contact />
      </main>
      <Footer />
      <ProjectPreviewDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}

export default App;
