import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport }
  from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Le serveur se présente avec un nom et une version
const server = new McpServer({ name: "site-check", version: "1.0" });

// Outil 1 : lire une page et dire si un texte y figure
server.registerTool(
  "check_page",
  {
    description: "Read a page: status, title, and whether a text is present.",
    inputSchema: { url: z.string().url(), expected_text: z.string() },
    annotations: { readOnlyHint: true },
  },
  async ({ url, expected_text }) => {
    const response = await fetch(url);
    const html = await response.text();
    const title = html.match(/<title>(.*?)<\/title>/i)?.[1] ?? null;
    const present = html.includes(expected_text);
    const result = { status: response.status, title, text_present: present };
    return { content: [{ type: "text", text: JSON.stringify(result) }] };
  },
);

// Outil 2 : lire le commit déployé dans le fichier version.json du site
server.registerTool(
  "deployed_version",
  {
    description: "Read version.json at a site root: the deployed commit.",
    inputSchema: { url: z.string().url() },
    annotations: { readOnlyHint: true },
  },
  async ({ url }) => {
    const response = await fetch(new URL("version.json", url));
    const version = await response.json();
    const result = { status: response.status, commit: version.commit };
    return { content: [{ type: "text", text: JSON.stringify(result) }] };
  },
);

// Antigravity lance ce programme et lui parle par stdin et stdout
await server.connect(new StdioServerTransport());
