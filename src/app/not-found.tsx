import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Not found',
};

const NotFoundPage = () => {
  return (
    <main className='container section error-page'>
      <h1>Page not found</h1>
      <p>We couldn&rsquo;t find the page you were looking for.</p>
      <Link className='text-link' href='/'>
        Return home
      </Link>
    </main>
  );
};

export default NotFoundPage;
