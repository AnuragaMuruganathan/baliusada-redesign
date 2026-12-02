import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  Clock3,
  Download,
  Mail,
  MapPin,
  Phone,
  Video,
} from "lucide-react";
import { ProgramTabs } from "@/components/program-tabs";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteHeader } from "@/components/site-header";
import {
  articles,
  events,
  gallery,
  navigation,
  practices,
  products,
  testimonials,
  whatsapp,
} from "@/lib/content";

const zoomUrl =
  "https://us02web.zoom.us/j/3445667899?pwd=cjJTZnhTcmZsR2p1UDR1S0oyM2dPQT09";
const youtubeUrl = "https://www.youtube.com/channel/UC67N9ikVtg5JRHxan2WEUMA";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten
      </a>
      <SiteHeader />
      <main id="main-content">
        <section id="beranda" className="hero frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div>
              <h1 id="hero-title">Berpikir harmonis untuk kesehatan &amp; ketenangan.</h1>
              <p>
                Meditasi kesehatan terpadu untuk melatih konsentrasi, kesadaran,
                kebijaksanaan, dan cinta kasih.
              </p>
            </div>
            <div className="hero-actions">
              <a className="button button-gold" href="#program">
                Mulai latihan
                <ArrowRight aria-hidden="true" size={18} />
              </a>
              <a className="button button-ghost" href="#tentang">
                Tentang Bali Usada
              </a>
            </div>
          </div>
          <div className="hero-image">
            <ResponsiveImage
              name="hero"
              alt="Lumbung-lumbung kayu di antara taman tropis Bali Usada Center"
              sizes="(max-width: 767px) 100vw, (max-width: 1180px) 120vw, calc((100svh - 84px) * 1.4)"
              eager
              objectPosition="52% center"
            />
          </div>
        </section>

        <section id="tentang" className="section frame about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-intro">
              <div>
                <h2 id="about-title">Meditasi Kesehatan Bali Usada</h2>
                <p>
                  Praktik integratif untuk memunculkan pikiran harmonis dan mendukung
                  kesehatan badan, mental, pikiran, dan memori.
                </p>
              </div>
              <div className="founder-card">
                <ResponsiveImage
                  name="merta-ada"
                  alt="Pak Merta Ada, pendiri dan guru utama Bali Usada"
                  sizes="92px"
                />
                <div>
                  <h3>Pak Merta Ada</h3>
                  <p>Pendiri dan guru utama. Bali Usada dirintis pada 7 Oktober 1993.</p>
                </div>
              </div>
              <p className="about-fact">
                <strong>141 ribu</strong>
                Sahabat Meditasi telah belajar bersama hingga Agustus 2025.
              </p>
            </div>

            <div className="about-content">
              <div className="about-photo">
                <ResponsiveImage
                  name="about-center"
                  alt="Center Pannya Tresna Suci dengan taman dan patung khas Bali"
                  sizes="(max-width: 1023px) 100vw, 55vw"
                />
              </div>
              <div className="practice-grid">
                {practices.map((practice) => (
                  <article key={practice.name} className="practice-item">
                    <Image
                      src={`/images/icons/${practice.icon}.png`}
                      alt=""
                      width={58}
                      height={58}
                      unoptimized
                    />
                    <div>
                      <h3>{practice.name}</h3>
                      <p>{practice.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="program" className="section frame programs" aria-labelledby="program-title">
          <div className="container">
            <div className="section-heading">
              <h2 id="program-title">Mulai latihan Anda</h2>
              <p>
                Pilih program pengenalan, latihan berjenjang, atau pendalaman intensif
                sesuai kebutuhan Anda.
              </p>
            </div>
            <ProgramTabs />
          </div>
        </section>

        <section id="referensi" className="section frame resources" aria-labelledby="resources-title">
          <div className="container">
            <div className="section-heading">
              <h2 id="resources-title">Latihan dan referensi</h2>
              <p>Tetap berlatih dari rumah dan pelajari dasar meditasi kesehatan.</p>
            </div>
            <div className="resources-grid">
              <article className="daily-card">
                <div className="daily-photo">
                  <ResponsiveImage
                    name="practice-online"
                    alt="Pak Merta Ada membimbing latihan meditasi secara live online"
                    sizes="(max-width: 1023px) 100vw, 31vw"
                  />
                </div>
                <div className="daily-content">
                  <h3>Latihan harian, gratis</h3>
                  <div className="practice-time">
                    <span>05.00 WIB</span>
                    <span>English</span>
                  </div>
                  <div className="practice-time">
                    <span>21.00 WIB</span>
                    <span>Bahasa Indonesia</span>
                  </div>
                  <a
                    className="daily-note"
                    href={youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Selasa pagi dan Minggu malam bersama Pak Merta Ada di YouTube
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </a>
                  <a
                    className="button button-green"
                    href={zoomUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Video aria-hidden="true" size={18} />
                    Ikut latihan di Zoom
                  </a>
                </div>
              </article>

              <article className="ebook-card">
                <div className="ebook-copy">
                  <BookOpen aria-hidden="true" size={30} strokeWidth={1.5} />
                  <h3>E-book pengenalan meditasi</h3>
                  <p>Baca dasar latihan untuk memulai perjalanan meditasi kesehatan Anda.</p>
                  <a className="button button-gold" href="/ebook-bali-usada.pdf" download>
                    <Download aria-hidden="true" size={18} />
                    Unduh e-book
                  </a>
                </div>
                <Image
                  className="ebook-cover"
                  src="/images/ebook-cover.png"
                  alt="Sampul e-book Meditasi Kesehatan Bali Usada"
                  width={176}
                  height={266}
                  loading="lazy"
                  unoptimized
                />
              </article>

              <article className="reading-card">
                <h3>Bacaan pilihan</h3>
                <ul>
                  <li>
                    <strong>Biology of Belief</strong>
                    <span>Bruce Lipton</span>
                  </li>
                  <li>
                    <strong>The Buddha’s Brain</strong>
                    <span>Rick Hanson &amp; Richard Mendius</span>
                  </li>
                  <li>
                    <strong>Usada Bali — Lontar Bali</strong>
                    <span>Prof. Ngurah Nala</span>
                  </li>
                </ul>
                <a
                  className="text-link"
                  href={youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Latihan bersama Pak Merta Ada
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="jadwal" className="section frame schedule" aria-labelledby="schedule-title">
          <div className="container">
            <div className="section-heading schedule-heading">
              <div>
                <h2 id="schedule-title">Jadwal program meditasi</h2>
                <p>Kelas tatap muka di Bali dan beberapa kota di Indonesia.</p>
              </div>
              <a
                className="button button-green"
                href={whatsapp("Halo Bali Usada, saya ingin bertanya tentang jadwal program.")}
                target="_blank"
                rel="noreferrer"
              >
                Tanya jadwal
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
            <div className="schedule-list">
              {events.map((event) => (
                <article key={`${event.date}-${event.title}`} className="event-row">
                  <time className="event-date">
                    <strong>{event.date}</strong>
                    <span>{event.year}</span>
                  </time>
                  <div className="event-name">
                    <h3>{event.title}</h3>
                    <span>
                      <Clock3 aria-hidden="true" size={16} />
                      {event.time}
                    </span>
                  </div>
                  <p className="event-location">
                    <MapPin aria-hidden="true" size={17} />
                    {event.location}
                  </p>
                  <a
                    className="event-action"
                    href={whatsapp(
                      `Halo Bali Usada, saya ingin mendaftar ${event.title} pada ${event.date} ${event.year}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Daftar ${event.title}, ${event.date} ${event.year}`}
                  >
                    Daftar
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                </article>
              ))}
            </div>
            <p className="schedule-note">
              <Check aria-hidden="true" size={17} />
              Konfirmasi ketersediaan tempat dengan tim Bali Usada sebelum mendaftar.
            </p>
          </div>
        </section>

        <section id="cerita" className="section frame testimonials" aria-labelledby="testimonials-title">
          <div className="container">
            <div className="section-heading testimonial-heading">
              <h2 id="testimonials-title">Apa kata mereka tentang Bali Usada</h2>
              <a className="text-link light-link" href={youtubeUrl} target="_blank" rel="noreferrer">
                Lebih banyak cerita
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <article
                  key={testimonial.name}
                  className="testimonial-card"
                  aria-label={`${testimonial.name}: ${testimonial.title}`}
                >
                  <div className="testimonial-photo">
                    <ResponsiveImage
                      name={testimonial.image}
                      alt={`Cuplikan cerita ${testimonial.name} tentang pengalaman bermeditasi`}
                      sizes="(max-width: 767px) 100vw, 31vw"
                    />
                  </div>
                  <div className="testimonial-copy">
                    <p className="testimonial-title">{testimonial.title}</p>
                    <blockquote>“{testimonial.quote}”</blockquote>
                    <h3>{testimonial.name}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="galeri" className="section frame gallery" aria-labelledby="gallery-title">
          <div className="container gallery-container">
            <div className="section-heading">
              <h2 id="gallery-title">Galeri Bali Usada</h2>
              <p>Center, ruang latihan, dan suasana belajar bersama Sahabat Meditasi.</p>
            </div>
            <div className="gallery-grid">
              {gallery.map((item) => (
                <div key={item.image} className={`gallery-item ${item.className}`}>
                  <ResponsiveImage
                    name={item.image}
                    alt={item.alt}
                    sizes={
                      item.className === "gallery-c"
                        ? "(max-width: 767px) 50vw, 50vw"
                        : item.className === "gallery-e"
                          ? "(max-width: 767px) 100vw, 34vw"
                          : "(max-width: 767px) 50vw, 34vw"
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="artikel" className="section frame articles" aria-labelledby="articles-title">
          <div className="container">
            <div className="section-heading">
              <h2 id="articles-title">Artikel Bali Usada</h2>
              <p>Catatan latihan, dokumentasi program, dan wawasan kesehatan holistik.</p>
            </div>
            <div className="articles-grid">
              {articles.map((article) => (
                <article key={article.title} className={`article-card ${article.className ?? ""}`}>
                  {article.image ? (
                    <div className="article-photo">
                      <ResponsiveImage
                        name={article.image}
                        alt={`Dokumentasi ${article.title}`}
                        sizes="(max-width: 767px) 100vw, (min-height: 800px) 35vw, 25vw"
                      />
                    </div>
                  ) : (
                    <div className="article-mark" aria-hidden="true" />
                  )}
                  <div className="article-copy">
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                    <time>
                      <span>{article.date}</span>
                    </time>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="produk" className="section frame products" aria-labelledby="products-title">
          <div className="container">
            <div className="section-heading">
              <h2 id="products-title">Merchandise Bali Usada</h2>
              <p>Produk asli Bali Usada untuk menunjang praktik dan keseharian Anda.</p>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article key={product.name} className="product-card">
                  <div className="product-photo">
                    <ResponsiveImage
                      name={product.image}
                      alt={product.name}
                      sizes="(max-width: 767px) 50vw, 23vw"
                    />
                  </div>
                  <h3>{product.name}</h3>
                  <a
                    className="text-link"
                    href={whatsapp(`Halo Bali Usada, saya ingin bertanya tentang ${product.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Tanya produk
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </a>
                </article>
              ))}
            </div>
            <div className="product-footer">
              <p>Harga dan ketersediaan dapat dikonfirmasi langsung dengan tim Bali Usada.</p>
              <a
                className="text-link"
                href={whatsapp("Halo Bali Usada, saya ingin bertanya tentang harga dan ketersediaan merchandise.")}
                target="_blank"
                rel="noreferrer"
              >
                Tanya ketersediaan
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="kontak" className="contact-section" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div className="contact-intro">
              <h2 id="contact-title">Kontak Bali Usada</h2>
              <p>Tim kami akan membantu Anda memilih program dan jadwal yang sesuai.</p>
              <ul className="contact-centers">
                <li>
                  Center Pannya Tresna Suci
                  <span>Desa Baturiti, Tabanan, Bali</span>
                </li>
                <li>
                  Center Forest Island Samadhiyukti
                  <span>Desa Peneng, Tabanan, Bali</span>
                </li>
              </ul>
              <a
                className="button button-gold"
                href={whatsapp("Halo Bali Usada, saya ingin bertanya tentang program meditasi.")}
                target="_blank"
                rel="noreferrer"
              >
                Hubungi melalui WhatsApp
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </div>
            <div className="contact-detail">
              <MapPin aria-hidden="true" size={24} strokeWidth={1.5} />
              <h3>Alamat</h3>
              <p>Jl. Ngurah Rai 328, By Pass Sanur, Denpasar, Bali 80228</p>
              <a
                className="text-link light-link"
                href="https://www.google.com/maps/search/?api=1&query=Jl.+Ngurah+Rai+328+Sanur+Denpasar+Bali+80228"
                target="_blank"
                rel="noreferrer"
              >
                Buka di Google Maps
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="contact-detail">
              <Clock3 aria-hidden="true" size={24} strokeWidth={1.5} />
              <h3>Waktu operasional</h3>
              <p>Senin–Jumat, 09.00–16.00 WITA</p>
              <p>Sabtu, 09.00–14.00 WITA</p>
              <div className="contact-links">
                <a href="mailto:info@baliusada.com">
                  <Mail aria-hidden="true" size={17} />
                  info@baliusada.com
                </a>
                <a href="tel:+62816571253">
                  <Phone aria-hidden="true" size={17} />
                  +62 81 657 1253
                </a>
              </div>
            </div>
            <div className="contact-visual">
              <ResponsiveImage
                name="gallery-community"
                alt="Pohon besar dan taman yang tenang di Bali Usada Center"
                sizes="(max-width: 1023px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="footer-brand" href="#beranda" aria-label="Bali Usada, kembali ke atas">
            <Image src="/images/logo.png" alt="Bali Usada" width={250} height={188} unoptimized />
          </a>
          <nav className="footer-nav" aria-label="Navigasi footer">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="footer-contact">
            <a href="mailto:info@baliusada.com">info@baliusada.com</a>
            <a href="tel:+62816571253">+62 81 657 1253</a>
            <a href={youtubeUrl} target="_blank" rel="noreferrer">
              YouTube
            </a>
            <a href="https://www.instagram.com/baliusada" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Bali Usada Health Meditation</span>
          <span>
            <CalendarDays aria-hidden="true" size={15} />
            Meditasi kesehatan dan ketenangan
          </span>
        </div>
      </footer>
    </>
  );
}
