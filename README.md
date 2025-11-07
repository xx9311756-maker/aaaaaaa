Server files for DiscordChatMod
------------------------------
Files:
- server.js         -> minimal Express REST API (GET/POST /messages and /profiles)
- package.json      -> npm package file

Deploy (quick):
1) Push this folder to a GitHub repo.
2) Use Render.com (or Railway) -> New -> Web Service -> connect to the repo.
   Build command: npm install
   Start command: node server.js
3) The deployed URL (e.g. https://minecraft-chat-api.onrender.com) is the API base that each mod copies into ConfigManager.settings.apiBaseUrl

Notes:
- This is a minimal in-memory server. When the process restarts, messages/profiles are lost.
- For persistence you can replace the in-memory arrays with a simple file-based store (JSON) or SQLite.
