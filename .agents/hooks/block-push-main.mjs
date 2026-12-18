// Lit l'appel d'outil qu'Antigravity envoie en JSON sur l'entrée standard
let input = "";
for await (const chunk of process.stdin) input += chunk;
const command = String(JSON.parse(input).toolCall?.args?.CommandLine ?? "");

// Un push dont la commande nomme main est refusé
if (/git\s+push\b.*\bmain\b/.test(command)) {
  const reason =
    "Push sur main interdit. Pousse une branche et ouvre une pull request.";
  process.stdout.write(JSON.stringify({ decision: "deny", reason }));
} else {
  process.stdout.write("{}");
}
