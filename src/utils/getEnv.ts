export default function getEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`${key} is missing`);
  }
  return value;
}

