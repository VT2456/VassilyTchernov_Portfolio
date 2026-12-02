import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, FileText, Play, ExternalLink } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
}

export function ProjectModal({ project, onClose, onSelectProject, allProjects }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setShowVideo(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;

  const activeImage = project.images[activeImageIndex] || project.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D101D]/80 backdrop-blur-sm p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] bg-[#FFFDFC] rounded-2xl border border-[#DCDEE9] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#DCDEE9] bg-[#F8F8FC]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#4A5073] mb-1.5">
              <span>{project.course}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.date}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[#1A1C2A]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCDEE9] bg-white text-[#1A1C2A] hover:bg-[#EEF0F7] transition-colors shrink-0"
            aria-label="Close project details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            {project.paragraphs.map((para, idx) => (
              <p key={idx} className="text-[15px] leading-relaxed text-[#2C3047]">
                {para}
              </p>
            ))}

            <div className="pt-4 border-t border-[#DCDEE9]">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#4A5073] mb-2.5">
                Key Specifications
              </h3>
              <ul className="space-y-1.5 text-sm text-[#1A1C2A]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span className="text-[#1044FA] font-mono text-xs" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {(project.videoUrl || project.reportUrl) && (
              <div className="pt-4 border-t border-[#DCDEE9] flex flex-wrap gap-3">
                {project.videoUrl && (
                  <button
                    type="button"
                    onClick={() => setShowVideo((v) => !v)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#1044FA] text-white hover:bg-[#0D36C9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    {showVideo ? 'View Schematics' : 'Watch Demo Video'}
                  </button>
                )}

                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-[#DCDEE9] text-[#1A1C2A] hover:bg-[#EEF0F7] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Video File</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.reportUrl && (
                  <a
                    href={project.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#1A1C2A] text-white hover:bg-[#2B2F45] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read Design Report (PDF)</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            {showVideo && project.videoUrl ? (
              <div className="rounded-xl overflow-hidden border border-[#DCDEE9] bg-[#0E111E]">
                <video
                  src={project.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full aspect-video object-contain bg-black"
                >
                  Your browser does not support embedded video playback.
                </video>
                <div className="px-4 py-2.5 bg-[#1A1C2A] text-xs text-[#DCDEE9] flex items-center justify-between gap-4">
                  <span>Hardware Demonstration Recording</span>
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#7EA1FF] hover:underline whitespace-nowrap"
                  >
                    Direct MP4 Link
                  </a>
                </div>
              </div>
            ) : (
              activeImage && (
                <div className="rounded-xl overflow-hidden border border-[#DCDEE9] bg-[#F8F8FC]">
                  <div className="bg-white flex items-center justify-center min-h-[280px] max-h-[460px] p-2">
                    <SafeImage
                      src={activeImage.src}
                      alt={activeImage.caption}
                      className="max-h-[440px] w-auto object-contain rounded"
                    />
                  </div>
                  <div className="px-4 py-3 border-t border-[#DCDEE9] bg-[#F8F8FC] text-xs text-[#4A5073]">
                    {activeImage.caption}
                  </div>
                </div>
              )
            )}

            {project.images.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {project.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => {
                      setShowVideo(false);
                      setActiveImageIndex(idx);
                    }}
                    className={`text-left rounded-lg overflow-hidden border transition-all p-1.5 bg-white ${
                      !showVideo && activeImageIndex === idx
                        ? 'border-[#1044FA] ring-2 ring-[#1044FA]/20'
                        : 'border-[#DCDEE9] hover:border-[#6970A1]'
                    }`}
                  >
                    <SafeImage
                      src={img.src}
                      alt={img.caption}
                      className="w-full h-24 object-contain bg-[#F8F8FC] rounded"
                    />
                    <p className="mt-1.5 px-1 text-[11px] text-[#4A5073] truncate">{img.caption}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[#DCDEE9] bg-[#F8F8FC] flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={!prevProject}
            onClick={() => prevProject && onSelectProject(prevProject)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1C2A] hover:text-[#1044FA] disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span className="truncate max-w-[180px] sm:max-w-xs">
              {prevProject ? prevProject.title : 'First Project'}
            </span>
          </button>

          <button
            type="button"
            disabled={!nextProject}
            onClick={() => nextProject && onSelectProject(nextProject)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1C2A] hover:text-[#1044FA] disabled:opacity-40 disabled:pointer-events-none"
          >
            <span className="truncate max-w-[180px] sm:max-w-xs">
              {nextProject ? nextProject.title : 'Last Project'}
            </span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
