import LegacyBadge from '../components/LegacyBadge';
import ContactForm from '../components/ContactForm';

export default function Home() {
  const skills = ['Problem Solving', 'Prompting', 'React & JavaScript', 'Python & Java', 'UI/UX Prototyping'];

  return (
    <section style={{ textAlign: 'left', maxWidth: '720px', margin: '0 auto' }}>
      <h2>About Me</h2>
      <LegacyBadge role="2nd-Year BSIT Student" school="Asia Pacific College" />

      <p style={{ lineHeight: 1.6 }}>
        Hi! I&apos;m <strong>John Bernard S. Cabras</strong>, an Information Technology student passionate about
        building clean web applications, solving coding challenges, and exploring AI-assisted workflows.
        Outside of coding, I enjoy watching films and playing competitive esports.
      </p>

      <h3 style={{ color: '#22c55e', marginTop: '1.5rem' }}>Core Skills</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
        {skills.map((skill) => (
          <span
            key={skill}
            style={{
              backgroundColor: '#111827',
              color: '#22c55e',
              border: '1px solid #22c55e',
              padding: '6px 12px',
              borderRadius: '999px',
              fontSize: '0.9rem',
            }}
          >
            {skill}
          </span>
        ))}
      </div>

      <div
        style={{
          borderTop: '1px solid #1f2937',
          paddingTop: '1.5rem',
        }}
      >
        <ContactForm />
      </div>
    </section>
  );
}
