import { UseFlaglyClient } from "@useflagly/sdk-javascript"

// Configure o cliente com sua API key
const client = new UseFlaglyClient({
  baseUrl: "https://api.useflagly.com.br", // opcional, é o padrão
  token: process.env.FLAGLY_API_KEY, // sua API key
})

async function main() {
  // --- Verificar um Feature Flag ---
  const flagResult = await client.validateFlag("minha-feature", {
    identifier: "user-123",
    context: { plano: "premium", pais: "BR" },
  })
  console.log("Flag resultado:", flagResult)

  // --- Verificar um Flow ---
  const flowResult = await client.validateFlow(
    "meu-fluxo",
    {
      identifier: "user-123",
    },
    "production",
  )
  console.log("Flow resultado:", flowResult)

  // --- Verificar um Cenário ---
  const scenarioResult = await client.validateScenario("meu-cenario", {
    identifier: "user-123",
    context: { plano: "free" },
  })
  console.log("Cenário resultado:", scenarioResult)

  // --- Verificar uma parte de Flow ---
  const flowPartResult = await client.validateFlowPart("meu-fluxo-parte", {
    identifier: "user-123",
  })
  console.log("FlowPart resultado:", flowPartResult)

  // --- Obter cache de um flag (sem reavaliar regras) ---
  const cached = await client.getFlagCache("minha-feature", "user-123")
  console.log("Cache do flag:", cached)
}

main().catch(console.error)
