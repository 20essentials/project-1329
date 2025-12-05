'use client';
import { Data } from '@/lib/data';
import './Form.css';
import { useRouter } from 'next/navigation';

export function Form() {
  const router = useRouter();

  async function handlesubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const newData: Data = {
      access_key: formData.get('password') as string,
      register_id: crypto.randomUUID(),
      username: formData.get('username') as string
    };

    const res = await fetch('/api/registers/', {
      method: 'POST',
      body: JSON.stringify({ ...newData }),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      alert('Error al crear registro');
      return;
    }

    router.refresh();
    router.push('/');
  }

  return (
    <div className='glitch-form-wrapper'>
      <form className='glitch-card' onSubmit={handlesubmit}>
        <div className='card-header'>
          <div className='card-title'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width={24}
              height={24}
              viewBox='0 0 24 24'
              strokeWidth='1.5'
              stroke='currentColor'
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path stroke='none' d='M0 0h24v24H0z' fill='none' />
              <path d='M14 3v4a1 1 0 0 0 1 1h4' />
              <path d='M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z' />
              <path d='M12 11.5a3 3 0 0 0 -3 2.824v1.176a3 3 0 0 0 6 0v-1.176a3 3 0 0 0 -3 -2.824z' />
            </svg>
            <span>SECURE_DATA</span>
          </div>
          <div className='card-dots'>
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className='card-body'>
          <div className='form-group'>
            <input
              type='text'
              id='username'
              name='username'
              required={true}
              placeholder=''
            />
            <label htmlFor='username' className='form-label' data-text='USERNAME'>
              USERNAME
            </label>
          </div>
          <div className='form-group'>
            <input
              type='text'
              id='password'
              name='password'
              required={true}
              placeholder=''
            />
            <label
              htmlFor='password'
              className='form-label'
              data-text='ACCESS_KEY'
            >
              ACCESS_KEY
            </label>
          </div>
          <button
            data-text='CREATE_CONNECTION'
            type='submit'
            className='submit-btn'
          >
            <span className='btn-text'>CREATE_CONNECTION</span>
          </button>
        </div>
      </form>
    </div>
  );
}
