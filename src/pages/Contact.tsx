import { useState } from 'react';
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
        message={`Thank you for reaching out, ${submittedName}. We have received your message and will get back to you soon.`}
      />
    </div>
  );
}
