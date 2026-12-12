// Public, read-only MCP server for the AMMS user guide.
// Endpoint: https://docs.ammstro.com/mcp  (rewritten to /api/mcp in vercel.json)
const {READ_TOOLS, SERVER, INSTRUCTIONS, makeHandler} = require('./_lib/mcp-core');

module.exports = makeHandler({
  tools: READ_TOOLS,
  serverInfo: SERVER,
  instructions: INSTRUCTIONS,
  description: 'MCP server for the AMMS user guide. POST JSON-RPC 2.0 here (Streamable HTTP). Read-only.',
});
