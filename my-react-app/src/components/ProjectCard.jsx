export default function ProjectCard({ title, description }) {
  return (
    <div className="project-card">
      <h3>{title || 'Project Title'}</h3>
      <p>{description || 'Project description goes here.'}</p>
    </div>
  );
}
