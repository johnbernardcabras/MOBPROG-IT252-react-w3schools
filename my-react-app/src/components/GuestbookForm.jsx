import React, { useState, useRef, forwardRef } from 'react';

const TerminalInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '0.6rem',
      marginBottom: '0.85rem',
      background: '#12171d',
      color: '#f3f4f6',
      border: '1px solid #374151'
    }}
  />
));

const GuestbookForm = () => {
  const [formData, setFormData] = useState({
    visitorName: '',
    topic: 'Internship',
    rating: 'Clean UI',
    comment: '',
    requestResume: false
  });
  const [submittedNote, setSubmittedNote] = useState(null);
  const nameRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedNote(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '540px', marginTop: '1.5rem' }}>
      <h2>Guestbook &amp; Site Survey</h2>
      <button type="button" onClick={() => nameRef.current.focus()} style={{ margin: '0.75rem 0' }}>
        Focus Name Field
      </button>

      <TerminalInput
        ref={nameRef}
        type="text"
        name="visitorName"
        placeholder="Your Name / Handle"
        value={formData.visitorName}
        onChange={handleChange}
        required
      />

      <label>Reason for Visit: </label>
      <select name="topic" value={formData.topic} onChange={handleChange}>
        <option value="Internship">OJT / Makati Tech Recruiter</option>
        <option value="APC-Peer">APC IT252 Classmate / Peer</option>
        <option value="Collab">CTF / Hackathon Collaboration</option>
      </select>

      <div style={{ margin: '1rem 0' }}>
        <span>Design Feedback: </span>
        <label>
          <input type="radio" name="rating" value="Clean UI" checked={formData.rating === 'Clean UI'} onChange={handleChange} /> Clean UI
        </label>
        <label style={{ marginLeft: '1rem' }}>
          <input type="radio" name="rating" value="Great Palette" checked={formData.rating === 'Great Palette'} onChange={handleChange} /> Great Palette
        </label>
      </div>

      <textarea
        name="comment"
        rows="4"
        placeholder="Leave a comment or suggestion..."
        value={formData.comment}
        onChange={handleChange}
        style={{ width: '100%', padding: '0.6rem', background: '#12171d', color: '#f3f4f6', border: '1px solid #374151' }}
      />

      <div style={{ margin: '0.85rem 0' }}>
        <label>
          <input type="checkbox" name="requestResume" checked={formData.requestResume} onChange={handleChange} />
          {' '}Request GitHub &amp; Azure/SC-900 Portfolio Links
        </label>
      </div>

      <button type="submit">Preview Guestbook Entry</button>

      {submittedNote && (
        <div style={{ marginTop: '1rem', padding: '0.75rem', borderLeft: '3px solid #22c55e' }}>
          <strong>Preview Output (Not Saved):</strong> {submittedNote.visitorName} ({submittedNote.topic}) — "{submittedNote.comment}"
        </div>
      )}
    </form>
  );
};

export default GuestbookForm;
