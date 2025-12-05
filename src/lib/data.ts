import { createClient } from '@libsql/client';

export interface Data {
  register_id: string;
  username: string;
  access_key: string;
}

export type PartialData = Partial<Data>;

// 🔹 Cliente Turso
export const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!
});

/* ──────────────────────────────────────────
   GET ALL: getData()
────────────────────────────────────────── */
export async function getData(): Promise<Data[]> {
  const result = await db.execute('SELECT * FROM registers;');
  return result.rows.map(row => ({
    register_id: row.register_id as string,
    username: row.username as string,
    access_key: row.access_key as string
  }));
}

/* ──────────────────────────────────────────
   GET ONE: getRegister(registerId)
────────────────────────────────────────── */
export async function getRegister({
  registerId
}: {
  registerId: Data['register_id'];
}): Promise<Data | undefined> {
  const result = await db.execute({
    sql: 'SELECT * FROM registers WHERE register_id = ?;',
    args: [registerId]
  });

  const row = result.rows[0];
  if (!row) return undefined;

  return {
    register_id: row.register_id as string,
    username: row.username as string,
    access_key: row.access_key as string
  };
}

/* ──────────────────────────────────────────
   ADD NEW: addRegister(newData)
────────────────────────────────────────── */
export async function addRegister({ newData }: { newData: Data }): Promise<Data> {
  await db.execute({
    sql: `
      INSERT INTO registers (register_id, username, access_key)
      VALUES (?, ?, ?);
    `,
    args: [newData.register_id, newData.username, newData.access_key]
  });

  return newData;
}

/* ──────────────────────────────────────────
   UPDATE: updateRegister(registerId, newData)
   (actualiza parcialmente)
────────────────────────────────────────── */
export async function updateRegister({
  newData,
  registerId
}: {
  newData: PartialData;
  registerId: Data['register_id'];
}): Promise<boolean> {
  await db.execute({
    sql: `
      UPDATE registers
      SET 
        username = COALESCE(?, username),
        access_key = COALESCE(?, access_key)
      WHERE register_id = ?;
    `,
    args: [newData.username ?? null, newData.access_key ?? null, registerId]
  });

  return true;
}

/* ──────────────────────────────────────────
   DELETE: deleteRegister(registerId)
────────────────────────────────────────── */
export async function deleteRegister({
  registerId
}: {
  registerId: Data['register_id'];
}): Promise<boolean> {
  await db.execute({
    sql: 'DELETE FROM registers WHERE register_id = ?;',
    args: [registerId]
  });

  return true;
}
