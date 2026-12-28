import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FlaskConical,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI,
  type Lang,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';

const FILTER_KEYS: ProjectCategory[] = [
  'all',
  'research-genai',
  'ml-data',
  'ai-products',
];

export function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setContactModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleContactSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          message: formMessage,
          _subject: `Nouveau message portfolio — ${formName}`,
        }),
      });
      if (!response.ok) {
        throw new Error('Request failed');
      }
      setFormStatus('success');
      setFormName('');
      setFormEmail('');
      setFormMessage('');
    } catch {
      setFormStatus('error');
    }
  };

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">{PROFILE.initials}</span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="nav" aria-label="Primary">
            <a href="#projects">{UI.nav.projects[lang]}</a>
            <a href="#experience">{UI.nav.experience[lang]}</a>
            <a href="#skills">{UI.nav.skills[lang]}</a>
            <a href="#education">{UI.nav.education[lang]}</a>
            <a href="#contact">{UI.nav.contact[lang]}</a>
          </nav>

          <div className="header-actions">
            <div className="lang-toggle" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${lang === 'fr' ? 'active' : ''}`}
                onClick={() => setLang('fr')}
              >
                FR
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <nav
          className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}
          aria-label="Mobile"
        >
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>
            {UI.nav.projects[lang]}
          </a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)}>
            {UI.nav.experience[lang]}
          </a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>
            {UI.nav.skills[lang]}
          </a>
          <a href="#education" onClick={() => setMobileMenuOpen(false)}>
            {UI.nav.education[lang]}
          </a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
            {UI.nav.contact[lang]}
          </a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availability[lang]}</span>
            </div>

            <p className="hero-eyebrow">{PROFILE.roleSubtitle[lang]}</p>
            <h1 className="hero-title">{PROFILE.headline[lang]}</h1>
            <p className="hero-bio">{PROFILE.bio[lang]}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                {UI.hero.primaryCta[lang]}
                <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={16} />
                {UI.hero.secondaryCta[lang]}
              </a>
              <div className="icon-links">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            <div className="hero-meta">
              {UI.stats.map((stat) => (
                <div key={stat.value}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label[lang]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{UI.sections.projects.eyebrow[lang]}</span>
              <h2 className="section-title">{UI.sections.projects.title[lang]}</h2>
              <p className="section-description">
                {UI.sections.projects.description[lang]}
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Project categories">
              {FILTER_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === key}
                  className={`filter-btn ${activeFilter === key ? 'active' : ''}`}
                  onClick={() => setActiveFilter(key)}
                >
                  {UI.sections.projects.filters[key][lang]}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div>
                    <div className="project-top">
                      <span className="project-category">
                        {project.categoryLabel[lang]}
                      </span>
                      <span className="project-year">{project.year}</span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle[lang]}</p>
                    <p className="project-summary">{project.summary[lang]}</p>
                    <div className="tag-list">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > 5 && (
                        <span className="tag">+{project.stack.length - 5}</span>
                      )}
                    </div>
                  </div>

                  <div className="project-footer">
                    <span className="project-status">{project.status[lang]}</span>
                    <span className="project-link-text">
                      {UI.sections.projects.viewDetails[lang]}
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{UI.sections.experience.eyebrow[lang]}</span>
              <h2 className="section-title">{UI.sections.experience.title[lang]}</h2>
              <p className="section-description">
                {UI.sections.experience.description[lang]}
              </p>
            </div>

            <div className="experience-list">
              {EXPERIENCES.map((exp) => (
                <article key={exp.id} className="experience-item">
                  <div className="experience-period">{exp.period[lang]}</div>
                  <div>
                    <h3 className="experience-role">{exp.role[lang]}</h3>
                    <div className="experience-company">{exp.company}</div>
                    <ul className="experience-bullets">
                      {exp.bullets[lang].map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="tag-list">
                      {exp.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{UI.sections.skills.eyebrow[lang]}</span>
              <h2 className="section-title">{UI.sections.skills.title[lang]}</h2>
              <p className="section-description">
                {UI.sections.skills.description[lang]}
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="skill-card">
                  <h3 className="skill-card-title">{group.title[lang]}</h3>
                  <div className="tag-list">
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{UI.sections.education.eyebrow[lang]}</span>
              <h2 className="section-title">{UI.sections.education.title[lang]}</h2>
            </div>

            <div className="education-grid">
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="edu-card">
                  <div className="edu-period">{edu.period[lang]}</div>
                  <h3 className="edu-degree">{edu.degree[lang]}</h3>
                  <div className="edu-school">
                    {edu.school} · {edu.location[lang]}
                  </div>
                  {edu.status && <span className="edu-status">{edu.status[lang]}</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="contact-card">
              <span className="section-eyebrow">{UI.sections.contact.eyebrow[lang]}</span>
              <h2 className="section-title" style={{ marginTop: 8 }}>
                {UI.sections.contact.title[lang]}
              </h2>
              <p className="section-description" style={{ maxWidth: '58ch' }}>
                {UI.sections.contact.description[lang]}
              </p>

              <div className="contact-email">{PROFILE.email}</div>

              <div className="contact-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setFormStatus('idle');
                    setContactModalOpen(true);
                  }}
                >
                  <Mail size={16} />
                  {UI.sections.contact.sendEmail[lang]}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied
                    ? UI.sections.contact.copied[lang]
                    : UI.sections.contact.copyEmail[lang]}
                </button>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>

              <div className="location-note">
                <MapPin size={15} />
                <span>{PROFILE.location[lang]}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. {UI.footer.rights[lang]}
          </span>
          <span>{UI.footer.builtWith[lang]}</span>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="project-top" style={{ justifyContent: 'flex-start', marginBottom: 10 }}>
                  <span className="project-category">
                    {selectedProject.categoryLabel[lang]}
                  </span>
                  <span className="project-year">{selectedProject.year}</span>
                </div>
                <h3 id="project-modal-title" className="project-title" style={{ fontSize: '1.45rem' }}>
                  {selectedProject.title}
                </h3>
                <p className="project-subtitle" style={{ marginBottom: 0 }}>
                  {selectedProject.subtitle[lang]}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label={UI.sections.projects.closeModal[lang]}
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <p className="project-summary" style={{ marginBottom: 0, color: 'var(--ink-secondary)' }}>
              {selectedProject.summary[lang]}
            </p>

            {selectedProject.testingNote && (
              <div className="testing-banner">
                <FlaskConical size={16} />
                <span>{selectedProject.testingNote[lang]}</span>
              </div>
            )}

            <h4 className="modal-section-title">
              {UI.sections.projects.keyFeatures[lang]}
            </h4>
            <ul className="modal-list">
              {selectedProject.highlights[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 className="modal-section-title">
              {UI.sections.projects.stackLabel[lang]}
            </h4>
            <div className="tag-list">
              {selectedProject.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-footer">
              <span className="project-status">{selectedProject.status[lang]}</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <ExternalLink size={16} />
                    {selectedProject.liveLabel
                      ? selectedProject.liveLabel[lang]
                      : 'Demo'}
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={selectedProject.liveUrl ? 'btn btn-secondary' : 'btn btn-primary'}
                  >
                    <Github size={16} />
                    {UI.sections.projects.githubLink[lang]}
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(null)}
                >
                  {UI.sections.projects.closeModal[lang]}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Contact Modal */}
      {contactModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setContactModalOpen(false)}
        >
          <div
            className="modal-panel"
            style={{ maxWidth: 520 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3 id="contact-modal-title" className="project-title" style={{ fontSize: '1.35rem' }}>
                  {UI.sections.contact.form.title[lang]}
                </h3>
                <p className="project-subtitle" style={{ marginBottom: 0 }}>
                  {PROFILE.email}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label={UI.sections.projects.closeModal[lang]}
                onClick={() => setContactModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="contact-name">
                  {UI.sections.contact.form.nameLabel[lang]}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="form-input"
                  placeholder={UI.sections.contact.form.namePlaceholder[lang]}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-email">
                  {UI.sections.contact.form.emailLabel[lang]}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="form-input"
                  placeholder={UI.sections.contact.form.emailPlaceholder[lang]}
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="contact-message">
                  {UI.sections.contact.form.messageLabel[lang]}
                </label>
                <textarea
                  id="contact-message"
                  required
                  className="form-textarea"
                  placeholder={UI.sections.contact.form.messagePlaceholder[lang]}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                />
              </div>

              {formStatus === 'success' && (
                <div className="form-status success">
                  {UI.sections.contact.form.success[lang]}
                </div>
              )}

              {formStatus === 'error' && (
                <div className="form-status error">
                  {UI.sections.contact.form.error[lang]}
                </div>
              )}

              <div className="modal-footer" style={{ marginTop: 8 }}>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <ExternalLink size={15} />
                  {UI.sections.contact.form.openGmail[lang]}
                </a>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={formStatus === 'sending'}
                >
                  <Mail size={16} />
                  {formStatus === 'sending'
                    ? UI.sections.contact.form.sending[lang]
                    : UI.sections.contact.form.submit[lang]}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
