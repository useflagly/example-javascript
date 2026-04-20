import { readFileSync } from "fs"
import { UseFlaglyClient } from "@useflagly/sdk-javascript"

function loadDotEnv(...paths) {
  for (const path of paths) {
    try {
      const content = readFileSync(path, "utf8")
      for (const line of content.split("\n")) {
        const trimmed = line.trim()
        if (!trimmed || trimmed.startsWith("#")) continue
        const idx = trimmed.indexOf("=")
        if (idx > 0) {
          const key = trimmed.slice(0, idx).trim()
          const val = trimmed.slice(idx + 1).trim()
          if (!(key in process.env)) process.env[key] = val
        }
      }
      return
    } catch {}
  }
}

async function main() {
  loadDotEnv(".env", "../.env")

  const apiKey = process.env.FLAGLY_API_KEY
  if (!apiKey) throw new Error("FLAGLY_API_KEY não definida")

  const identifier = process.env.FLAGLY_IDENTIFIER
  if (!identifier) throw new Error("FLAGLY_IDENTIFIER não definida")

  const slug = process.env.FLAGLY_SLUG || "teste-1"
  const environment = process.env.FLAGLY_ENVIRONMENT || "HML"

  const client = new UseFlaglyClient({ token: apiKey })

  // --- Initialize ---
  const initResult = await client.initializeFlags({ identifier, slug }, environment)
  console.log("Initialize:", initResult, "\n")

  // --- Result ---
  const result = await client.getResult(identifier)
  console.log("Result:", JSON.stringify(result, null, 2), "\n")

  if (!result?.data) return

  // --- Validar usando os slugs do resultado ---
  for (const [flowSlug, flowVal] of Object.entries(result.data)) {
    if (typeof flowVal !== "object" || flowVal === null) continue

    const flowResult = await client.validateFlow(flowSlug, { identifier }, environment)
    console.log(`ValidateFlow (${flowSlug}):`, JSON.stringify(flowResult, null, 2), "\n")

    for (const [fpSlug, fpVal] of Object.entries(flowVal)) {
      if (typeof fpVal !== "object" || fpVal === null) continue

      const fpResult = await client.validateFlowPart(fpSlug, { identifier }, environment)
      console.log(`ValidateFlowPart (${fpSlug}):`, JSON.stringify(fpResult, null, 2), "\n")

      for (const flagSlug of Object.keys(fpVal)) {
        const flagResult = await client.validateFlag(flagSlug, { identifier }, environment)
        console.log(`ValidateFlag (${flagSlug}):`, JSON.stringify(flagResult, null, 2), "\n")
      }
    }
  }
}

main().catch(console.error)
