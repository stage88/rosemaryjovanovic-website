import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Access Denied',
};

const AccessDenied = () => {
  return (
    <main className='container section error-page'>
      <h1>Access denied</h1>
      <p>You don&rsquo;t have access to this page.</p>
      <Link className='text-link' href='/'>
        Return home
      </Link>
    </main>
  );
};

export default AccessDenied;
