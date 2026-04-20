import { PageHeader, ContentBlock, ActionButton } from '../components/SharedComponents';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader title="404 - Page Not Found" subtitle="The page you are looking for does not exist." />
      <ContentBlock>
        <p>Please check the URL or return to the safety of the homepage.</p>
      </ContentBlock>
      <div style={{ marginTop: '1rem' }}>
        <ActionButton label="Go Back Home" onClick={() => navigate('/')} />
      </div>
    </div>
  );
}
