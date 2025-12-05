import { getData } from '@/lib/data';
import { NextResponse } from 'next/server';

export async function GET() {
  const data = await getData();
  return NextResponse.json(data);
}
