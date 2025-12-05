export interface Data {
  register_id: string;
  username: string;
  access_key: string;
}

export type PartialData = Partial<Data>;

export let data: Data[] = [
  {
    register_id: '3986190d-b906-42ae-9bf3-0e583ee58bbe',
    access_key: 'AK-001-XY92',
    username: 'Daniel Smith'
  },
  {
    register_id: 'a1c3e9b2-5f47-4c35-92a4-1e8b7b0a1111',
    access_key: 'AK-002-QP77',
    username: 'Maria Johnson'
  },
  {
    register_id: 'b29df2a4-0ce5-4c61-94a7-2d47f2dd2222',
    access_key: 'AK-003-LM54',
    username: 'Carlos Lopez'
  },
  {
    register_id: 'c38ab913-4827-4ed9-b0e8-4e1535ee3333',
    access_key: 'AK-004-ZA10',
    username: 'Emily Davis'
  },
  {
    register_id: 'd47cc1fa-931e-4f1a-b894-9c74e7ff4444',
    access_key: 'AK-005-VB33',
    username: 'Michael Thompson'
  },
  {
    register_id: 'e56de2fb-8129-49f5-a329-0fa57d005555',
    access_key: 'AK-006-TR81',
    username: 'Sofía Hernández'
  },
  {
    register_id: 'f67ef3cc-3c29-4b77-9a53-f2c09e006666',
    access_key: 'AK-007-WQ18',
    username: 'James Wilson'
  },
  {
    register_id: 'a78ff4dd-2e10-4f98-b8e1-0d415e007777',
    access_key: 'AK-008-GH29',
    username: 'Laura Martínez'
  },
  {
    register_id: 'b89aa5e1-1754-4034-8085-d9321f008888',
    access_key: 'AK-009-NK72',
    username: 'Robert Brown'
  },
  {
    register_id: 'c90bb6f2-2fc9-48d3-9fce-b0fdbe009999',
    access_key: 'AK-010-FR56',
    username: 'Ana Torres'
  },
  {
    register_id: 'd01cc7a3-6b14-4b4f-8c4a-1220bc010000',
    access_key: 'AK-011-SD44',
    username: 'William Garcia'
  },
  {
    register_id: 'e12dd8b4-9c22-46bb-9a1d-3eb1ad011111',
    access_key: 'AK-012-KJ90',
    username: 'Paula Fernández'
  }
];

export async function getData() {
  return data;
}

export async function getRegister({
  registerId
}: {
  registerId: Data['register_id'];
}) {
  return data.find(obj => obj.register_id === registerId);
}

export async function addRegister({ newData }: { newData: Data }) {
  data.push(newData);
  return newData;
}

export async function updateRegister({
  newData,
  registerId
}: {
  newData: PartialData;
  registerId: Data['register_id'];
}) {
  data = data.map(obj => {
    if (obj.register_id === registerId) return ({ ...obj, ...newData });
    return obj;
  });
  return true
}
export async function deleteRegister({
  registerId
}: {
  registerId: Data['register_id'];
}) {
  data = data.filter(obj => (obj.register_id !== registerId));
  return true
}
