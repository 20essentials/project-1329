export const dynamic = 'force-dynamic';
import { baseUrlServer } from '@/lib/serverUtils';
import { type Data } from '@/lib/data';
import Link from 'next/link';

export default async function Home() {
  const resp = await fetch(baseUrlServer('/api/registers'));
  const data = (await resp.json()) as Data[];
  return (
    <section className='home-cards'>
      {data.map(({ access_key, register_id, username }) => (
        <Link key={register_id} className='card' href={`/update/${register_id}`}>
          <h4>Username: {username}</h4>
          <h4>Access Key: {access_key}</h4>
        </Link>
      ))}
    </section>
  );
}
