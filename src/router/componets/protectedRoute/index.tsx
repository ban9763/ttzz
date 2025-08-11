import { ErrorBoundary } from 'react-error-boundary';
import PageError from '../../../components/errorPage';

type Props = {
  children: React.ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
  return <ErrorBoundary FallbackComponent={PageError}>{children}</ErrorBoundary>;
}
