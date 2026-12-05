import { useState } from 'react';
import { EducationSkills } from './components/EducationSkills';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeAndContact } from './components/ResumeAndContact';
import { ResumeModal } from './components/ResumeModal';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#111113]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <EducationSkills />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <ResumeAndContact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
