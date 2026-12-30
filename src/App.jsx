import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import TopSpecBar from './components/TopSpecBar';
import Hero from './components/Hero';
import CompartmentSwitcher from './components/CompartmentSwitcher';
import SkillsMatrix from './components/SkillsMatrix';
import TeamOpsSection from './components/TeamOpsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import ProjectSpecDrawer from './components/ProjectSpecDrawer';
import ResumeModal from './components/ResumeModal';
import Footer from './components/Footer';
import { projects } from './data/projects';

function getProjectFromUrl() {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/project\/([^/]+)\/?$/);
  if (!match) return null;
  return projects.find((p) => p.id === match[1]) || null;
}

export default function App() {
  const [activeTrack, setActiveTrack] = useState('all');
  const [selectedProject, setSelectedProject] = useState(() => getProjectFromUrl());
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
    if (typeof window !== 'undefined') {
      const nextUrl = project ? `/project/${project.id}` : '/';
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({ projectId: project?.id || null }, '', nextUrl);
      }
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState({ projectId: null }, '', '/');
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(getProjectFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F3EE] text-[#141413] flex flex-col">
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#141413',
              color: '#FAF9F5',
              border: '1px solid #141413',
              borderRadius: '0px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '12px',
            },
          }}
        />

        <TopSpecBar onOpenResume={() => setIsResumeOpen(true)} />

        <main className="flex-1">
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            activeTrack={activeTrack}
            onSelectTrack={setActiveTrack}
          />

          <CompartmentSwitcher
            activeTrack={activeTrack}
            onSelectTrack={setActiveTrack}
            onSelectProject={handleSelectProject}
          />

          <SkillsMatrix onSelectProject={handleSelectProject} />

          <TeamOpsSection />

          <ExperienceSection />

          <CertificationsSection />
        </main>

        <Footer />

        <ProjectSpecDrawer
          project={selectedProject}
          onClose={handleCloseProject}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
