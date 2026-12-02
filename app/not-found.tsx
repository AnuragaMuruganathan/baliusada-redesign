import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Halaman tidak ditemukan</h1>
      <p>Kembali ke beranda untuk melihat program dan jadwal Bali Usada.</p>
      <Link className="button button-gold" href="/">
        Kembali ke beranda
      </Link>
    </main>
  );
}
