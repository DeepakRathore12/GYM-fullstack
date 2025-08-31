const { neon } = require("@neondatabase/serverless")
const fs = require("fs")
const path = require("path")

async function runMigrations() {
  if (!process.env.DATABASE_URL) {
    console.error("❌ DATABASE_URL environment variable is required")
    process.exit(1)
  }

  const sql = neon(process.env.DATABASE_URL)

  try {
    console.log("🔄 Running database migrations...")

    // Read and execute migration files
    const migrationsDir = path.join(__dirname)
    const migrationFiles = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith(".sql"))
      .sort()

    for (const file of migrationFiles) {
      console.log(`📄 Executing ${file}...`)
      const migrationSQL = fs.readFileSync(path.join(migrationsDir, file), "utf8")

      // Split by semicolon and execute each statement
      const statements = migrationSQL.split(";").filter((stmt) => stmt.trim())

      for (const statement of statements) {
        if (statement.trim()) {
          await sql`${statement}`
        }
      }

      console.log(`✅ ${file} completed`)
    }

    console.log("🎉 All migrations completed successfully!")
  } catch (error) {
    console.error("❌ Migration failed:", error)
    process.exit(1)
  }
}

runMigrations()
