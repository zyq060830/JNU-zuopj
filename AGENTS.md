# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **single-file static browser demo** (`海外利益保护智能决策Demo_v3.html`). There is no `package.json`, Docker, database, or automated lint/test suite.

### Running the demo

1. From `/workspace`, serve the file over HTTP (recommended over `file://` for consistent `fetch` behavior):

   ```bash
   python3 -m http.server 8080
   ```

2. Open in a browser (URL-encoded path):

   `http://127.0.0.1:8080/%E6%B5%B7%E5%A4%96%E5%88%A9%E7%9B%8A%E4%BF%9D%E6%8A%A4%E6%99%BA%E8%83%BD%E5%86%B3%E7%AD%96Demo_v3.html`

3. **Smoke test:** click **启动智能分析**, wait for agent progress bars and right-panel retrieval logs; click **重置** to return to the idle state.

### External dependencies (network)

The page loads **D3**, **TopoJSON**, and **world-atlas** GeoJSON from public CDNs (`d3js.org`, `cdn.jsdelivr.net`). Outbound HTTPS must be available or the world map will not render.

### Lint / tests / build

None are defined in-repo. Validation is manual via the browser smoke test above.

### Notes

- A missing `favicon.ico` 404 in the browser console is expected and harmless.
- Use **tmux** (or similar) if you need the HTTP server to stay running in the background during a session.
