import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectList = [
    {
      title: 'Mimic — Feynman AI Learning App',
      description: 'Interactive Figma prototype and UX research concept built around the Feynman Technique.',
      tags: ['UI/UX', 'Figma', 'Product Design'],
    },
    {
      title: 'Inprola — Java GUI Quiz Application',
      description: 'Desktop quiz application featuring multiple categories, real-time validation, and score history.',
      tags: ['Java', 'OOP', 'GUI'],
    },
    {
      title: 'Personal Portfolio Website',
      description: 'Modular React web app using CSS Modules, Context API, Portals, and Suspense.',
      tags: ['React', 'Vite', 'Vercel'],
    },
  ];

  return (
    <section style={{ textAlign: 'left', maxWidth: '720px', margin: '0 auto' }}>
      <h2>My Projects</h2>
      {projectList.map((proj, idx) => (
        <ProjectCard
          key={idx}
          title={proj.title}
          description={proj.description}
          tags={proj.tags}
          onSelect={() => setSelectedProject(proj)}
        />
      ))}

      <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <>
            <h3 style={{ color: '#22c55e', marginTop: 0 }}>{selectedProject.title}</h3>
            <p>{selectedProject.description}</p>
          </>
        )}
      </Modal>
    </section>
  );
}
