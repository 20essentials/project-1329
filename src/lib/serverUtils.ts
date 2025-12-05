const { BASE_URL } = process.env;

export function baseUrlServer(path: string) {
  return `${BASE_URL}${path}`;
}
