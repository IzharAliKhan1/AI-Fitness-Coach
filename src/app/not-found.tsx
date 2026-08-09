import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
      <h1>404 - Page Not Found</h1>
      <p style={{ margin: '20px 0', color: 'var(--text-secondary)' }}>
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="btn btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
        Return Home
      </Link>
    </div>
  );
}
