import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, FileText, Mail, Play } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import { ProjectModal } from './components/ProjectModal';
import { CodeExportModal } from './components/CodeExportModal';
import { PROFILE, Project, ProjectCategory, PROJECTS } from './data/portfolioData';

type FilterOption = 'All' | 'Featured' | ProjectCategory;

const FILTER_OPTIONS: { label: string; value: FilterOption }[] = [
  { label: 'All Projects (11)', value: 'All' },
  { label: 'Featured (4)', value: 'Featured' },
  { label: 'Power & Signals', value: 'Power & Signals' },
  { label: 'Robotics & Embedded', value: 'Robotics & Embedded' },
  { label: 'Hardware & PCB', value: 'Hardware & PCB' },
  { label: 'Analog & VLSI', value: 'Analog & VLSI' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    if (activeFilter === 'Featured') return PROJECTS.filter((p) => p.featured);
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8FC] text-[#1A1C2A]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Split */}
        <section id="home" className="relative bg-[#0E111E] text-white overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={PROFILE.heroBgImage}
            className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
          >
            <source src={PROFILE.heroBgVideo} type="video/mp4" />
          </video>
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#0E111E]/90 via-[#0E111E]/75 to-[#101836]/88 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="font-mono text-xs tracking-wider uppercase text-[#9FB3FF] mb-4">
                  Expected Graduation · {PROFILE.expectedGraduation}
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white [text-wrap:balance] mb-5">
                  {PROFILE.name}
                </h1>

                <p className="text-base sm:text-lg text-[#DCDEE9] leading-relaxed max-w-xl mb-8">
                  {PROFILE.heroSubtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#1044FA] rounded-lg hover:bg-[#0D36C9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    View Projects
                  </a>
                  <button
                    type="button"
                    onClick={() => setExportOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white border border-white/25 rounded-lg hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                    <span>Export Site Code</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <button
                  type="button"
                  onClick={() => setSelectedProject(PROJECTS.find((p) => p.id === 'custom-pcb') || PROJECTS[0])}
                  className="group w-full text-left rounded-2xl border border-white/15 bg-[#16192B]/85 p-4 flex flex-col justify-between hover:border-[#587DFF] transition-colors duration-150"
                >
                  <div className="w-full flex-1 rounded-xl overflow-hidden bg-[#1D241C] flex items-center justify-center">
                    <SafeImage
                      src={PROFILE.heroImage}
                      alt="Custom 4-layer RF amplifier and impedance matching PCB layout"
                      className="w-full h-full max-h-[340px] object-contain"
                    />
                  </div>
                  <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">
                        4-Layer RF Amplifier & Matching Network
                      </p>
                      <p className="text-[11px] font-mono text-[#9FB3FF] truncate">
                        KiCad PCB · EECS 3604 · Inspect Case Study
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9FB3FF] group-hover:text-white shrink-0" aria-hidden="true" />
                  </div>
                </button>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="font-display text-2xl font-semibold text-white tabular-nums">11</div>
                <div className="text-xs text-[#9FB3FF] mt-0.5">Documented Engineering Builds</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-white tabular-nums">4</div>
                <div className="text-xs text-[#9FB3FF] mt-0.5">Hardware, Power, VLSI & Robotics</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-white">York University</div>
                <div className="text-xs text-[#9FB3FF] mt-0.5">B.Eng. Electrical Engineering</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-white">{PROFILE.location}</div>
                <div className="text-xs text-[#9FB3FF] mt-0.5">Seeking Full-Time EE Roles</div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A1C2A]">
                Projects
              </h2>
              <p className="text-[#4A5073] text-[15px] mt-2 max-w-2xl">
                Select any project to inspect schematics, simulation metrics, lab test results, and hardware demonstration videos.
              </p>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEEF6] rounded-xl mb-10 w-fit max-w-full"
            role="tablist"
            aria-label="Filter projects by engineering discipline"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(opt.value)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#1A1C2A] shadow-sm'
                      : 'text-[#4A5073] hover:text-[#1A1C2A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => {
              const isLeadFeature = activeFilter === 'All' && index === 0;
              return (
                <article
                  key={project.id}
                  className={`group bg-[#FFFDFC] rounded-2xl border border-[#DCDEE9] overflow-hidden flex flex-col hover:border-[#1044FA] transition-colors duration-150 ${
                    isLeadFeature ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left flex-1 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1044FA]"
                  >
                    <div
                      className={`w-full bg-white border-b border-[#DCDEE9] flex items-center justify-center p-4 overflow-hidden ${
                        isLeadFeature ? 'h-64 sm:h-72' : 'h-52'
                      }`}
                    >
                      <SafeImage
                        src={project.images[0].src}
                        alt={project.images[0].caption}
                        className="max-h-full w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#4A5073] mb-2">
                        <span>{project.course.split(' - ')[0]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.date}</span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#1A1C2A] group-hover:text-[#1044FA] transition-colors duration-150 mb-2">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#4A5073] leading-relaxed mb-5 flex-1">
                        {project.summary}
                      </p>

                      <div className="pt-4 border-t border-[#ECEEF6] flex items-center justify-between gap-4 text-xs font-medium">
                        <span className="text-[#1044FA] inline-flex items-center gap-1">
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>

                        <span className="text-[#4A5073] font-mono inline-flex items-center gap-2">
                          {project.videoUrl && (
                            <span className="inline-flex items-center gap-1">
                              <Play className="w-3 h-3" aria-hidden="true" />
                              Demo
                            </span>
                          )}
                          {project.reportUrl && (
                            <span className="inline-flex items-center gap-1">
                              <FileText className="w-3 h-3" aria-hidden="true" />
                              PDF
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-[#FFFDFC] border-y border-[#DCDEE9]">
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4">
                <div className="rounded-2xl overflow-hidden border border-[#DCDEE9] bg-[#F8F8FC]">
                  <SafeImage
                    src={PROFILE.portraitImage}
                    alt="Portrait of Vassily Tchernov"
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
                <div className="mt-4 text-xs font-mono text-[#4A5073] flex items-center gap-2">
                  <span>{PROFILE.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.university}</span>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[#4A5073] mb-2">
                  About
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A1C2A] mb-6">
                  Who am I?
                </h2>

                <div className="space-y-4 text-[15px] leading-relaxed text-[#2C3047] max-w-2xl">
                  {PROFILE.aboutParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-[#DCDEE9] grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {PROFILE.focusAreas.map((area) => (
                    <div key={area.title}>
                      <h3 className="font-display text-base font-semibold text-[#1A1C2A] mb-1">
                        {area.title}
                      </h3>
                      <p className="text-sm text-[#4A5073] leading-relaxed">{area.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
          <div className="bg-[#FFFDFC] rounded-2xl border border-[#DCDEE9] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#4A5073] mb-2">
                Contact
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1A1C2A] mb-3">
                Get in touch
              </h2>
              <p className="text-[15px] text-[#4A5073] leading-relaxed mb-4">
                Open to full-time electrical engineering roles and hands-on engineering opportunities in power systems, hardware architecture, embedded electronics, and control systems.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-sm font-mono text-[#1A1C2A]">
                <span>{PROFILE.email}</span>
                <span className="text-[#DCDEE9]" aria-hidden="true">·</span>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1044FA] hover:underline"
                >
                  {PROFILE.linkedinLabel}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1044FA] rounded-lg hover:bg-[#0D36C9] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1A1C2A] border border-[#DCDEE9] rounded-lg hover:bg-[#EEF0F7] transition-colors whitespace-nowrap"
              >
                {emailCopied ? (
                  <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{emailCopied ? 'Copied Email' : 'Copy Email'}</span>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#1A1C2A] border border-[#DCDEE9] rounded-lg hover:bg-[#EEF0F7] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#1A1C2A] border border-[#DCDEE9] rounded-lg hover:bg-[#EEF0F7] transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DCDEE9] bg-[#FFFDFC]">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A5073]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-[#1A1C2A]">Home</a>
            <a href="#about" className="hover:text-[#1A1C2A]">About</a>
            <a href="#projects" className="hover:text-[#1A1C2A]">Projects</a>
            <a href="#contact" className="hover:text-[#1A1C2A]">Contact</a>
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="text-[#1044FA] font-medium hover:underline"
            >
              Export Standalone HTML / JSON
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        allProjects={PROJECTS}
      />

      <CodeExportModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
