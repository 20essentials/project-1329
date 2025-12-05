'use client';
import { Data, PartialData } from '@/lib/data';
import './Form.css';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Delete } from '../button/Delete';

export function Form() {
  const router = useRouter();
  const params = useParams();
  const label = `${params.id ? 'UPDATE' : 'CREATE'}_CONNECTION`;
  const [usernameValue, setUsernameValue] = useState('');
  const [accessKeyValue, setaccesKeyValue] = useState('');

  async function handlesubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (params.id) {
      handleUpdate(e);
      return;
    }

    const newData: Data = {
      access_key: accessKeyValue,
      register_id: crypto.randomUUID(),
      username: usernameValue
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

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newData: PartialData = {
      access_key: accessKeyValue,
      username: usernameValue
    };

    const res = await fetch(`/api/registers/${params.id}`, {
      method: 'PUT',
      body: JSON.stringify({ ...newData }),
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      alert('Error al actualizar registro');
      return;
    }

    router.refresh();
    router.push('/');
  }

  useEffect(() => {
    if (params.id) {
      fetch(`/api/registers/${params.id}`)
        .then(data => data.json())
        .then(data => {
          const { username, access_key } = data as Data;
          setUsernameValue(username);
          setaccesKeyValue(access_key);
        });
    }
  }, [params.id]);

  return (
    <>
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
                value={usernameValue}
                onChange={e => setUsernameValue(e.target.value)}
                placeholder=''
              />
              <label
                htmlFor='username'
                className='form-label'
                data-text='USERNAME'
              >
                USERNAME
              </label>
            </div>
            <div className='form-group'>
              <input
                type='text'
                id='password'
                name='password'
                value={accessKeyValue}
                onChange={e => setaccesKeyValue(e.target.value)}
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
            <button data-text={label} type='submit' className='submit-btn'>
              <span className='btn-text'>{label}</span>
            </button>
          </div>
        </form>
      </div>
      {params.id && <Delete id={params.id as string} />}
    </>
  );
}
