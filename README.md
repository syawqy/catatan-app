# Catatan App - Monorepo

Aplikasi catatan sederhana yang dibangun menggunakan **Hono** untuk backend dan **React** untuk frontend dalam arsitektur monorepo dengan NPM Workspaces.

## 🚀 Teknologi yang Digunakan

### Backend
- **Hono** - Web framework yang cepat dan ringan
- **TypeScript** - Type-safe JavaScript
- **Zod** - Schema validation
- **@hono/zod-validator** - Zod integration untuk Hono
- **@hono/node-server** - Node.js adapter untuk Hono

### Frontend
- **React 19** - Library UI
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool dan dev server
- **Hono Client** - Type-safe API client

### Development Tools
- **NPM Workspaces** - Monorepo management
- **ESLint** - Code linting
- **ts-node-dev** - TypeScript development server

## 📁 Struktur Project

```
catatan-app/
├── packages/
│   ├── server/          # Backend Hono API
│   │   ├── src/
│   │   │   └── index.ts  # Main server file
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── client/          # Frontend React App
│       ├── src/
│       │   ├── App.tsx   # Main component
│       │   └── main.tsx  # Entry point
│       ├── package.json
│       ├── vite.config.ts
│       └── tsconfig.json
├── package.json         # Root package.json
└── README.md
```

## ⚡ Quick Start

### Prerequisites
- Node.js (v18 atau lebih baru)
- npm

### Instalasi

1. Clone repository:
```bash
git clone <repository-url>
cd catatan-app
```

2. Install dependencies untuk semua packages:
```bash
npm install
```

### Menjalankan Aplikasi

#### Development Mode

1. **Jalankan Backend Server** (Terminal 1):
```bash
cd packages/server
npm run dev
```
Server akan berjalan di `http://localhost:3001`

2. **Jalankan Frontend Client** (Terminal 2):
```bash
cd packages/client
npm run dev
```
Client akan berjalan di `http://localhost:5173`

#### Menggunakan NPM Workspaces (dari root directory)

```bash
# Jalankan backend
npm run dev

# Jalankan frontend
npm run dev:client
```

## 🎯 Fitur

### ✅ Sudah Tersedia
- **Create**: Menambah catatan baru dengan validasi
- **Read**: Menampilkan daftar semua catatan
- **Type Safety**: Full TypeScript support dengan Hono RPC
- **Validation**: Zod schema validation untuk input
- **CORS**: Cross-origin resource sharing support
- **Real-time Updates**: UI update otomatis setelah menambah catatan

### 🔄 Endpoint API

#### GET `/api/catatan`
Mengambil semua catatan

**Response:**
```json
[
  {
    "id": 1,
    "judul": "Belajar Hono",
    "isi": "Buat API pertama."
  }
]
```

#### POST `/api/catatan`
Menambah catatan baru

**Request Body:**
```json
{
  "judul": "Judul catatan (min 3 karakter)",
  "isi": "Isi catatan (min 5 karakter)"
}
```

**Response:**
```json
{
  "id": 3,
  "judul": "Judul catatan",
  "isi": "Isi catatan"
}
```

## 🛠️ Development

### Scripts yang Tersedia

#### Root Level
```bash
npm run dev        # Jalankan backend server
npm run dev:client # Jalankan frontend client
```

#### Backend (packages/server)
```bash
npm run dev        # Development server dengan hot reload
npm test           # Run tests (belum diimplementasi)
```

#### Frontend (packages/client)
```bash
npm run dev        # Development server
npm run build      # Build untuk production
npm run lint       # Run ESLint
npm run preview    # Preview production build
```

### Type Safety

Project ini menggunakan **Hono RPC** untuk type-safe communication antara frontend dan backend:

```typescript
// Backend export type
export type AppType = typeof route;

// Frontend import dan gunakan
import type { AppType } from '../../server/src/index';
const client = hc<AppType>('/');
```

## 🔧 Konfigurasi

### Port Configuration
- **Backend**: `3001`
- **Frontend**: `5173`
- **Proxy**: Frontend memproxy `/api/*` ke backend

### CORS
Backend sudah dikonfigurasi dengan CORS middleware untuk menerima request dari frontend.

## 📝 Catatan Pengembangan

1. **Monorepo Structure**: Menggunakan NPM Workspaces untuk mengelola multiple packages
2. **Type Safety**: Full TypeScript support dengan shared types antara frontend dan backend
3. **Validation**: Menggunakan Zod untuk validasi input di backend
4. **Hot Reload**: Development server dengan hot reload untuk kedua frontend dan backend
5. **Modern Stack**: Menggunakan teknologi modern dan best practices

## 🚀 Deployment

Untuk production deployment:

1. Build frontend:
```bash
cd packages/client
npm run build
```

2. Setup production server untuk backend
3. Serve static files dari `packages/client/dist`

## 📄 License

ISC License

## 🤝 Contributing

1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

---

**Happy Coding! 🎉**