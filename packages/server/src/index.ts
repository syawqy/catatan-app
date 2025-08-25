import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { z } from 'zod';
import { zValidator } from '@hono/zod-validator';
import { cors } from 'hono/cors'; // Import cors

type Catatan = {
  id: number;
  judul: string;
  isi: string;
}

const daftarCatatan: Catatan[] = [
  { id: 1, judul: "Belajar Hono", isi: "Buat API pertama." },
  { id: 2, judul: "Belajar React", isi: "Buat komponen UI." },
];

const app = new Hono().basePath('/api');

// Tambahkan middleware CORS
app.use('*', cors());

// Schema validasi untuk catatan baru
const catatanSchema = z.object({
  judul: z.string().min(3, { message: "Judul minimal 3 karakter" }),
  isi: z.string().min(5, { message: "Isi minimal 5 karakter" }),
});

// Endpoint GET
const route = app.get('/catatan', (c) => {
  return c.json(daftarCatatan);
});

// Endpoint POST dengan validasi
app.post('/catatan', zValidator('json', catatanSchema), (c) => {
  const data = c.req.valid('json');
  const catatanBaru: Catatan = {
    id: daftarCatatan.length + 1,
    ...data,
  };
  daftarCatatan.push(catatanBaru);
  return c.json(catatanBaru, 201);
});

console.log("Server berjalan di http://localhost:3001");

serve({
  fetch: app.fetch,
  port: 3001,
});

// Export tipe untuk RPC
export type AppType = typeof route;