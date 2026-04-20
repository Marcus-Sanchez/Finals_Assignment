const fs = require('fs');
const path = require('path');

const tsxContent = {
  'src/components/Modal.tsx': `import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

export default function Modal({ isOpen, onClose, title, message }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 style={{ marginTop: 0 }}>{title}</h2>
        <p>{message}</p>
        <button onClick={onClose} style={{ marginTop: '1rem', width: '100%' }}>Close</button>
      </div>
    </div>
  );
}
`,
  'src/pages/Contact.tsx': `import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { PageHeader, ContentBlock } from '../components/SharedComponents';
import Modal from '../components/Modal';

type Inputs = {
  senderName: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<Inputs>();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    setSubmittedName(data.senderName);
    setIsModalOpen(true);
    reset(); // Clear the form after submission
  };

  return (
    <div>
      <PageHeader title="Contact Us" subtitle="We would love to hear from you." />
      
      <ContentBlock>
        <h2>Contact Details</h2>
        <p><strong>Email:</strong> assignment@react.local</p>
        <p><strong>Location:</strong> University Campus</p>
      </ContentBlock>
      
      <ContentBlock>
        <h2>Send a Message</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
          <div className="form-group">
            <label htmlFor="senderName">Sender Name *</label>
            <input 
              id="senderName"
              {...register("senderName", { required: "Name is required" })} 
              className={errors.senderName ? 'input-error' : ''}
              placeholder="Enter your name"
            />
            {errors.senderName && <span className="error-text">{errors.senderName.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea 
              id="message"
              {...register("message", { required: "Message is required" })} 
              className={errors.message ? 'input-error' : ''}
              rows={5}
              placeholder="Enter your message"
            />
            {errors.message && <span className="error-text">{errors.message.message}</span>}
          </div>

          <button type="submit" style={{ marginTop: '1rem' }}>Submit Message</button>
        </form>
      </ContentBlock>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Message Sent!" 
        message={\`Thank you for reaching out, \${submittedName}. We have received your message and will get back to you soon.\`}
      />
    </div>
  );
}
`,
  'src/index.css': `:root, :root.theme-light {
  --bg-color: #ffffff;
  --text-color: #333333;
  --nav-bg: #f8f9fa;
  --nav-border: #e7e7e7;
  --primary-color: #007bff;
  --primary-hover: #0056b3;
  --card-bg: #ffffff;
  --card-border: #ddd;
  --input-bg: #ffffff;
  --input-border: #ccc;
}

:root.theme-dark {
  --bg-color: #121212;
  --text-color: #e0e0e0;
  --nav-bg: #1f1f1f;
  --nav-border: #333333;
  --primary-color: #bb86fc;
  --primary-hover: #9c64e8;
  --card-bg: #1e1e1e;
  --card-border: #333333;
  --input-bg: #2a2a2a;
  --input-border: #555;
}

:root.theme-ocean {
  --bg-color: #e3f2fd;
  --text-color: #01579b;
  --nav-bg: #bbdefb;
  --nav-border: #90caf9;
  --primary-color: #0288d1;
  --primary-hover: #0277bd;
  --card-bg: #ffffff;
  --card-border: #b3e5fc;
  --input-bg: #e1f5fe;
  --input-border: #81d4fa;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
}

.active-nav {
  font-weight: bold;
  color: var(--primary-color) !important;
  text-decoration: underline;
}

nav {
  padding: 1rem;
  background: var(--nav-bg);
  display: flex;
  gap: 1.5rem;
  align-items: center;
  border-bottom: 1px solid var(--nav-border);
  transition: background-color 0.3s;
}

nav a {
  text-decoration: none;
  color: var(--text-color);
  font-size: 1.1rem;
}

main {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
  border-bottom: 2px solid var(--nav-border);
  padding-bottom: 1rem;
}

.card {
  border: 1px solid var(--card-border);
  background-color: var(--card-bg);
  padding: 1.5rem;
  margin: 1rem 0;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  transition: background-color 0.3s, border-color 0.3s;
}

button {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 0.6rem 1.2rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

button:hover {
  background-color: var(--primary-hover);
}

/* Forms */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: bold;
}

.form-group input, 
.form-group textarea {
  padding: 0.8rem;
  border: 1px solid var(--input-border);
  background-color: var(--input-bg);
  color: var(--text-color);
  border-radius: 4px;
  font-size: 1rem;
  transition: background-color 0.3s, border-color 0.3s, color 0.3s;
}

.form-group input:focus, 
.form-group textarea:focus {
  outline: 2px solid var(--primary-color);
  border-color: transparent;
}

.input-error {
  border-color: #ff4d4f !important;
}

.error-text {
  color: #ff4d4f;
  font-size: 0.9rem;
}

/* Modal Overlay */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5); /* Dimmed background */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: var(--card-bg); /* Applies theme globally */
  color: var(--text-color);
  border: 1px solid var(--card-border);
  padding: 2rem;
  border-radius: 8px;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  text-align: center;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
`
};

for (const [filePath, content] of Object.entries(tsxContent)) {
  fs.writeFileSync(path.join(__dirname, filePath), content);
  console.log('Created/Updated:', filePath);
}
