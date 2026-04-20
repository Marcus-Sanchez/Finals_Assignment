import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';

export default function About() {
  return (
    <div>
      <PageHeader title="About Us" subtitle="Learn more about our project." />
      <ContentBlock>
        <h2>Our Mission</h2>
        <p>To successfully build dynamic web applications with clean and beginner-friendly code.</p>
      </ContentBlock>
      <ContentBlock>
        <h2>Our Team</h2>
        <ul>
          <li>Student - Lead Developer</li>
        </ul>
        <ActionButton label="Contact Team" onClick={() => alert("Please go to the contact page.")} />
      </ContentBlock>
    </div>
  );
}
