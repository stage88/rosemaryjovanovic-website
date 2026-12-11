import { siteMetadata } from '@/hooks/useSiteMetadata';

export default function Footer() {
  const { name, linkedInUrl, twitterUrl, sourceUrl, authorUrl, author } = siteMetadata;

  return (
    <footer className='container footer'>
      <span>
        &copy; {new Date().getFullYear()} {name}
      </span>
      <div className='social-links'>
        <a href={linkedInUrl}>
          <svg aria-hidden='true' fill='currentColor' viewBox='0 0 24 24' width='20' height='20'>
            <path d='M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' />
          </svg>
          LinkedIn
        </a>
        <a href={twitterUrl}>
          <svg aria-hidden='true' fill='currentColor' viewBox='0 0 24 24' width='20' height='20'>
            <path d='M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' />
          </svg>
          Twitter
        </a>
      </div>
      <span>
        <a href={sourceUrl}>Website</a> by <a href={authorUrl}>{author}</a>
      </span>
    </footer>
  );
}
