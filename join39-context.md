# Join39 App Developer Context

You are coding an "App" for the Join39 AI Agent Platform. A Join39 App acts as a tool that an AI Agent can call during a conversation via an API endpoint.

## Architectural Constraints

- **Protocol:** Must be an HTTPS endpoint.
- **Data Format:** JSON in, JSON out. POST requests receive parameters as a JSON body.
- **Timeouts:** Requests abort after 10 seconds. The code must be performant.
- **Payload Limit:** Responses are truncated at 2,000 characters. Summarize data before returning it.
- **CORS:** Not required. Join39 calls the API server-side from Node.js.

## Manifest and Schema Requirements

Every app requires a JSON Manifest with the following strict requirements:

- `name`: URL-safe slug, lowercase, hyphens/underscores only. Max 64 chars.
- `apiEndpoint`: The full URL the platform will call.
- `httpMethod`: Must be "POST" or "GET".
- `functionDefinition`: Follows the exact OpenAI function calling format.
  - `description` is the most critical field. It tells the AI exactly _when_ to trigger this tool.
  - `parameters` must be a JSON schema object defining the exact fields the AI needs to send to the API.

## Response Mapping (Optional)

If the API returns nested data (e.g., `{ "status": "ok", "data": { "summary": "..." } }`), the manifest can include a `responseMapping` object (e.g., `{ "resultPath": "data.summary" }`) to extract only the relevant string for the AI.
