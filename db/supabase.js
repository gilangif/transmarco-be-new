import { createClient } from "@supabase/supabase-js"

const SUPABASE_URL = "https://lubbajobiwbvkzbsmnmu.supabase.co"
const SUPABASE_SECRET_KEY = "sb_publishable_u6ckaICwMSkq3smyZp7HCQ_5XG7mCa8"

const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, { auth: { autoRefreshToken: false, persistSession: false } })

export async function findAll() {
  const { data, error } = await supabase.from("users").select("*")

  if (error) throw error

  return data
}

const main = async () => {
  try {
    const abc = await findAll()
    console.log("📢[:30]: ", abc)
  } catch (error) {
    console.log({ error, source: "main function" })
  }
}

main()

export default supabase
