import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';

export default function Home() {
  return (
    <div>
      <PageHeader title="Welcome to Home" subtitle="This is the home page of our A1 Assignment." />
      <ContentBlock>
        <h2>Featured Content</h2>
        <p>This assignment uses Vite, React, TypeScript, and React Router to build a solid foundation.</p>
      </ContentBlock>
      <ContentBlock>
        <h2>Get Started</h2>
        <p>Click the button below to see interactivity in action.</p>
        <ActionButton label="Explore Features" onClick={() => alert("Ready to explore!")} />
      </ContentBlock>
    </div>
  );
}
