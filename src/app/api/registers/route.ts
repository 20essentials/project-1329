import { addRegister, Data, getData } from '@/lib/data';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  const data = await getData();
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const { access_key, register_id, username } = (await request.json()) as Data;
  try {
    const newData = { access_key, register_id, username };
    const newRegister = await addRegister({ newData });
    return NextResponse.json(newRegister, {
      status: 200,
      statusText: 'Register created successfully'
    });
  } catch (error) {
    return NextResponse.json(error, {
      status: 400,
      statusText: 'Bad Request'
    });
  }
}
