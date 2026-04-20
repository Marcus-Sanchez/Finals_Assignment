import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';

export default function Contact() {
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
        <p><em>(A functional form will be implemented here in Assignment A3)</em></p>
        <ActionButton label="Submit Dummy Form" onClick={() => alert("Form submission will be added in A3")} />
      </ContentBlock>
    </div>
  );
}
