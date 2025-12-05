'use client';
import Link from 'next/link';
import './navbar.css';
import { usePathname } from 'next/navigation';

export function Navbar() {
  const pathName = usePathname();
  const btnClassName = (path: string) =>
    `button ${pathName === path ? 'active' : ''}`;

  return (
    <div className='button-container'>
      <Link className={btnClassName('/')} href={'/'}>
        <svg
          className='icon'
          stroke='currentColor'
          fill='currentColor'
          strokeWidth={0}
          viewBox='0 0 1024 1024'
          height='1em'
          width='1em'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path d='M946.5 505L560.1 118.8l-25.9-25.9a31.5 31.5 0 0 0-44.4 0L77.5 505a63.9 63.9 0 0 0-18.8 46c.4 35.2 29.7 63.3 64.9 63.3h42.5V940h691.8V614.3h43.4c17.1 0 33.2-6.7 45.3-18.8a63.6 63.6 0 0 0 18.7-45.3c0-17-6.7-33.1-18.8-45.2zM568 868H456V664h112v204zm217.9-325.7V868H632V640c0-22.1-17.9-40-40-40H432c-22.1 0-40 17.9-40 40v228H238.1V542.3h-96l370-369.7 23.1 23.1L882 542.3h-96.1z' />
        </svg>
      </Link>
      <Link className={btnClassName('/create')} href={'/create'}>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          width={24}
          height={24}
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          className='icon icon-tabler icons-tabler-outline icon-tabler-square-rounded-plus'
        >
          <path stroke='none' d='M0 0h24v24H0z' fill='none' />
          <path d='M12 3c7.2 0 9 1.8 9 9s-1.8 9 -9 9s-9 -1.8 -9 -9s1.8 -9 9 -9z' />
          <path d='M15 12h-6' />
          <path d='M12 9v6' />
        </svg>
      </Link>
    </div>
  );
}
