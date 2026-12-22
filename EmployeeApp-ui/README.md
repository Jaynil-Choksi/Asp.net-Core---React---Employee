# Employee Directory UI

The React frontend for the ASP.NET Core Employee Directory application. It retrieves employees from the API and presents them in a responsive, accessible table.

## Requirements

- Node.js 20 or later
- npm
- The ASP.NET Core API running at `http://localhost:5111`

## Development

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

Vite proxies `/api` requests to `http://localhost:5111`, so the frontend can call `/api/Employee` without a hard-coded API origin.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Main Files

- `src/App.jsx` - Employee directory component and API request
- `src/App.css` - Directory layout and responsive styles
- `src/index.css` - Global styles
- `vite.config.js` - React plugin and API proxy configuration
