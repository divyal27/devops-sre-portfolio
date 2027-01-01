import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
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

gsap.registerPlugin(ScrollTrigger);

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
  const mainRef = useRef(null);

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

  // GSAP ScrollTrigger architectural blueprint choreography (synced with Lenis)
  useEffect(() => {
    if (typeof window === 'undefined' || !mainRef.current) return undefined;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // 1. Hairline horizontal blueprint rules drawing across sections
      gsap.utils.toArray('[data-bp-line]').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, opacity: 0.35 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            transformOrigin: 'left center',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // 2. Crisp split-line / masked section titles
      gsap.utils.toArray('[data-bp-mask]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 3. Staggered reveals for Skills Matrix, Team Ops, and Experience entries
      gsap.utils.toArray('[data-bp-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-bp-stagger-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.055,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const isOverlayOpen = Boolean(selectedProject) || isResumeOpen;

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider isOverlayOpen={isOverlayOpen}>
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

          <main ref={mainRef} className="flex-1">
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

            <ExperienceSection />

            <SkillsMatrix onSelectProject={handleSelectProject} />

            <TeamOpsSection />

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
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
