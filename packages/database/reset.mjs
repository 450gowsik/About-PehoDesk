import { drizzle } from 'drizzle-orm/node-postgres';
import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function main() {
  await client.connect();
  console.log('Connected to DB');
  
  // Drop the public schema and recreate it
  await client.query('DROP SCHEMA public CASCADE;');
  await client.query('CREATE SCHEMA public;');
  
  console.log('Public schema dropped and recreated successfully.');
  await client.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
