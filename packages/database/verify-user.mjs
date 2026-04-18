import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
  connectionString: "postgresql://neondb_owner:npg_dOXko51HxDyz@ep-rough-meadow-an6u1mzd-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

async function main() {
  await client.connect();
  console.log('Connected to DB');
  
  const email = 'gowsikbabubabu@gmail.com';
  
  const res = await client.query(
    'UPDATE "user" SET "emailVerified" = true WHERE email = $1',
    [email]
  );
  
  if (res.rowCount > 0) {
    console.log(`User ${email} verified successfully.`);
  } else {
    console.log(`User ${email} not found.`);
  }
  
  await client.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
