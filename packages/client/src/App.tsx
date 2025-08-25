import React, { useEffect, useState, useRef } from 'react';
import { hc } from 'hono/client';
import type { AppType } from '../../server/src/index';

const client = hc<AppType>('/');
const api = client.api; // Shortcut

type InferResponse<T> =
  T extends (...args: any[]) => Promise<infer R>
    ? R extends Response
      ? Awaited<ReturnType<R['json']>>
      : never
    : never

type Catatan = InferResponse<typeof client.api.catatan.$get>;

function App() {
  const [catatan, setCatatan] = useState<Catatan>([]);
  const judulRef = useRef<HTMLInputElement>(null);
  const isiRef = useRef<HTMLTextAreaElement>(null);

  const ambilData = async () => {
    const response = await api.catatan.$get();
    const data = await response.json();
    setCatatan(data);
  };

  useEffect(() => {
    ambilData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const judul = judulRef.current?.value;
    const isi = isiRef.current?.value;

    if (!judul || !isi) {
      alert("Judul dan Isi tidak boleh kosong!");
      return;
    }

    // Menggunakan RPC untuk POST data
    // Perhatikan kita harus cast client ke 'any' karena kita sengaja tidak export tipe POST
    // Ini contoh untuk menunjukkan pentingnya export tipe yang benar
    const res = await (client.api.catatan as any).$post({ json: { judul, isi } });

    if (res.ok) {
      // Refresh data setelah berhasil
      ambilData();
      if (judulRef.current) judulRef.current.value = "";
      if (isiRef.current) isiRef.current.value = "";
    } else {
      const error = await res.json();
      alert(`Gagal menambahkan catatan: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '600px', margin: 'auto' }}>
      <h1>Aplikasi Catatan</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input ref={judulRef} placeholder="Judul" style={{ display: 'block', width: '100%', marginBottom: '0.5rem', padding: '0.5rem' }} />
        <textarea ref={isiRef} placeholder="Isi catatan..." style={{ display: 'block', width: '100%', marginBottom: '0.5rem', padding: '0.5rem' }} />
        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Tambah Catatan</button>
      </form>

      <h2>Daftar Catatan</h2>
      <ul>
        {catatan.map((item) => (
          <li key={item.id}>
            <strong>{item.judul}</strong>: {item.isi}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
