import {
  type Data,
  deleteRegister,
  getRegister,
  PartialData,
  updateRegister
} from '@/lib/data';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  _: NextRequest,
  { params }: RouteContext<'/api/registers/[registerId]'>
) {
  const { registerId } = await params;
  const register = await getRegister({ registerId });
  return NextResponse.json(register);
}

export async function PUT(
  request: NextRequest,
  { params }: RouteContext<'/api/registers/[registerId]'>
) {
  const { registerId } = await params;
  const newData = (await request.json()) as PartialData;
  try {
    await updateRegister({ newData, registerId });
    return NextResponse.json('Register Updated correctly');
  } catch (err) {
    return NextResponse.json(`Error updating ${err}`, { status: 400 });
  }
}
export async function DELETE(
  _: NextRequest,
  { params }: RouteContext<'/api/registers/[registerId]'>
) {
  const { registerId } = await params;
  try {
    await deleteRegister({ registerId });
    return NextResponse.json('Register deleted correctly');
  } catch (_) {
    return NextResponse.json(`Error deleting`, { status: 500 });
  }
}
