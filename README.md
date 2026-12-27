# 3D Product Viewer (MERN)

Upload a GLB/GLTF model, view it in the browser and save viewer settings to MongoDB.

## Features

- Load a local GLB/GLTF model (up to 50 MB)
- Rotate, zoom and pan
- Ambient and directional lighting
- Background color picker and wireframe toggle
- Save settings and load earlier ones
- Latest saved settings are applied when the app opens

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Three.js (React Three Fiber, Drei), Lucide icons
- **Backend:** Node.js, Express, Multer
- **Database:** MongoDB with Mongoose

## Architecture

```mermaid
flowchart LR
    subgraph Client["React app (port 5173)"]
        UI["Pages and components"] <--> State["ViewerContext"]
        State --> Canvas["Three.js canvas"]
        UI --> API["api.js"]
        State --> API
    end

    subgraph Server["Express API (port 5000)"]
        Models["/api/models (Multer)"]
        Settings["/api/settings (Mongoose)"]
        Static["/uploads (static files)"]
    end

    API -->|upload model| Models
    API -->|save and fetch settings| Settings
    Models --> Disk[("Local disk")]
    Settings --> DB[("MongoDB")]
    Disk --> Static
    Static -->|model file| Canvas
```

### How it works

**Upload:** the browser sends the file to `POST /api/models`. Multer stores it in `server/uploads` under a unique name and the API returns its URL. The canvas then loads the model from that URL.

**Save settings:** the background color and wireframe mode are sent to `POST /api/settings` and stored in MongoDB with a timestamp.

**Fetch settings:** `GET /api/settings` returns saved entries, newest first. The app applies the latest one on startup, and any entry can be loaded from the Saved settings page.

## Folder structure

```
modelspace/          React app
  src/
    components/      Layout, ViewerCanvas, Model, SettingsPanel, ui
    context/         ViewerContext (shared state)
    pages/           Viewer, Upload, Settings
    api.js           API calls
server/              Express API
  models/            Mongoose schemas
  controller/         bussiness logic
  routes/            models, settings
  uploads/           Uploaded files (not committed)
  index.js
```

## Setup

You need Node.js 20.19 or newer (or 22.12+) and MongoDB (local or Atlas).

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/modelspace
CLIENT_URL=http://localhost:5173
```

```bash
npm run dev
```

### 2. Frontend

In a second terminal:

```bash
cd modelspace
npm install
```

Create `modelspace/.env`:

```
VITE_API_URL=http://localhost:5000
```

```bash
npm run dev
```

Open http://localhost:5173.

## API

| Method | Endpoint | Body | Returns |
|---|---|---|---|
| POST | `/api/models` | form-data, field `model` | `name`, `size`, `url` |
| POST | `/api/settings` | `{ "background": "#14182b", "wireframe": true }` | Saved setting with timestamps |
| GET | `/api/settings` | none | Latest 20 settings, newest first |

Uploaded files are served from `/uploads/<filename>`.

## Known limitations

- Use `.glb`, or a self-contained `.gltf`. Separate `.bin` and texture files are not uploaded.
- The open model is cleared on page refresh. Saved settings remain.
- There is no authentication.
- Files are stored on the local disk, not on cloud storage.