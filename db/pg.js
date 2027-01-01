import pg from "pg"

const { Pool } = pg

const SUPABASE_HOST = "lubbajobiwbvkzbsmnmu.supabase.co"
const SUPABASE_PASSWORD = "gilangif1201"
const SUPABASE_SECRET_KEY = "sb_publishable_u6ckaICwMSkq3smyZp7HCQ_5XG7mCa8"

const DATABASE_URL = `postgresql://postgres.lubbajobiwbvkzbsmnmu:${SUPABASE_PASSWORD}@aws-0-ap-northeast-1.pooler.supabase.com:5432/postgres`

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: {rejectUnauthorized: false,
  },
})

export async function findAll() {
  const query = `SELECT * FROM users;`

  const { rows } = await pool.query(query)

  return rows
}

const main = async () => {
  try {
    const users = await findAll()
    console.log("📢 Users:", users)
  } catch (error) {
    console.log("📢[:30]: ", error)
  } finally {
    await pool.end()
  }
}

main()

export default pool
