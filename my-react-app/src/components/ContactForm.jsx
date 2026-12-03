import { useRef, useState } from 'react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted by ${name} (${emailRef.current.value})`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input type="email" placeholder="Your Email" ref={emailRef} />
      <button type="submit">Send</button>
    </form>
  );
}
