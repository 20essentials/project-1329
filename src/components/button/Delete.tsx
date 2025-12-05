'use client';
import { Data } from '@/lib/data';
import './Delete.css';
import { useRouter } from 'next/navigation';

export function Delete({ id }: { id?: Data['register_id'] }) {
  const router = useRouter();

  async function handleDelete() {
    if (!id) return;
    const resp = await fetch(`/api/registers/${id}`, {
      method: 'DELETE'
    });

    if (!resp.ok) {
      alert('Delete failed!!!');
      return;
    }

    router.refresh();
    router.push('/');
  }

  return (
    <aside className='container-btn-delete' onClick={handleDelete}>
      <button className='btn'>
        <span className='btn__inner'>DELETE</span>
      </button>
    </aside>
  );
}
