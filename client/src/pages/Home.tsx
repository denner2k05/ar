import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  Heart,
  Home as HomeIcon,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  Share,
  Sparkles,
  Users,
  Wifi,
  X,
} from "lucide-react";

function AirbnbLogo({ size = 24, strokeWidth = 2, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 132 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M66 12C38.5 12 16.5 34 16.5 61.5C16.5 77.5 32.5 90.5 47.5 99.5L66 120L84.5 99.5C99.5 90.5 115.5 77.5 115.5 61.5C115.5 34 93.5 12 66 12Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const photos = [
  { src: "/images/571364132.jpg", alt: "Piscina privativa na área externa" },
  { src: "/images/571364095.jpg", alt: "Sala integrada com cozinha" },
  { src: "/images/571364102.jpg", alt: "Sala de estar iluminada" },
  { src: "/images/571363965.jpg", alt: "Piscina da casa" },
  { src: "/images/571363988.jpg", alt: "Área de churrasqueira" },
  { src: "/images/571364144.jpg", alt: "Sala com televisão" },
  { src: "/images/571364034.jpg", alt: "Banheiro social" },
  { src: "/images/banheiro_75.jpg", alt: "Banheiro" },
  { src: "/images/571364008.jpg", alt: "Corredor externo" },
  { src: "/images/571364018.jpg", alt: "Quarto com beliche" },
  { src: "/images/571363793.jpg", alt: "Quarto" },
  { src: "/images/571364063.jpg", alt: "Piscina iluminada" },
  { src: "/images/571363978.jpg", alt: "Área coberta" },
  { src: "/images/571364119.jpg", alt: "Churrasqueira" },
];

const nightsBetween = (start: string, end: string) => {
  const days = Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / 86400000);
  return Math.max(1, Number.isFinite(days) ? days : 1);
};

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Home() {
  const [checkIn, setCheckIn] = useState("2027-01-06");
  const [checkOut, setCheckOut] = useState("2027-01-09");
  const [guests, setGuests] = useState(4);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notice, setNotice] = useState("");

  const nights = useMemo(() => nightsBetween(checkIn, checkOut), [checkIn, checkOut]);
  const nightly = 289;
  const cleaning = 120;
  const service = Math.round(nightly * nights * 0.08);
  const subtotal = nightly * nights;
  const total = subtotal + cleaning + service;

  const startCheckout = async () => {
    setIsProcessing(true);
    setNotice("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkIn, checkOut, guests, total }),
      });
      const data = await response.json();
      if (data.init_point) window.location.href = data.init_point;
      else {
        setNotice(data.error || "Não foi possível iniciar o checkout do Airbnb Pay.");
      }
    } catch {
      setNotice("Não foi possível conectar ao Airbnb Pay. Tente novamente.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="airbnb-app">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Airbnb início"><span className="brand-mark"><AirbnbLogo size={17} strokeWidth={2.5} /></span><span>Airbnb</span></a>
        <nav className="main-nav" aria-label="Navegação principal"><a href="#stay">Acomodações</a><a href="#amenities">Experiências</a><a href="#about">Serviços</a></nav>
        <div className="header-actions"><button className="host-link">Torne-se um anfitrião</button><button className="profile-button"><Menu size={17} /><span className="avatar-dot">B</span></button></div>
      </header>

      <div className="searchbar-wrap">
        <div className="searchbar">
          <button className="search-segment"><span>Local</span><strong>Qualquer lugar</strong></button>
          <button className="search-segment"><span>Check-in</span><strong>{new Date(checkIn + "T00:00:00").toLocaleDateString("pt-BR")}</strong></button>
          <button className="search-segment"><span>Checkout</span><strong>{new Date(checkOut + "T00:00:00").toLocaleDateString("pt-BR")}</strong></button>
          <button className="search-segment guests-segment"><span>Hóspedes</span><strong>{guests} hóspedes</strong></button>
          <button className="search-button" aria-label="Pesquisar"><Search size={18} /></button>
        </div>
      </div>

      <main className="container" id="top">
        <div className="title-row">
          <div><div className="eyebrow"><MapPin size={14} /> São Paulo, São Paulo, Brasil</div><h1>Casa acolhedora com piscina e churrasqueira</h1></div>
          <div className="title-actions"><button><Share size={16} /> Compartilhar</button><button onClick={() => setNotice("Acomodação salva para sua apresentação") }><Heart size={16} /> Salvar</button></div>
        </div>

        <section className="gallery" aria-label="Galeria de fotos">
          <button className="gallery-main" onClick={() => setSelectedPhoto(0)}><img src={photos[0].src} alt={photos[0].alt} /></button>
          {photos.slice(1, 5).map((photo, index) => <button key={photo.src} className="gallery-tile" onClick={() => setSelectedPhoto(index + 1)}><img src={photo.src} alt={photo.alt} loading="lazy" />{index === 3 && <span className="view-all" onClick={(e) => { e.stopPropagation(); setShowAllPhotos(true); }}>Mostrar todas as fotos</span>}</button>)}
        </section>

        <div className="content-grid" id="stay">
          <div className="main-content">
            <section className="intro"><div><h2>Casa inteira em São Paulo, Brasil</h2><p>8 hóspedes · 3 quartos · 5 camas · 2 banheiros</p></div><div className="rating"><strong>5,0</strong><span>★</span><small>11 avaliações</small></div></section>
            <div className="favorite-banner"><Sparkles size={26} /><div><strong>Preferido dos hóspedes</strong><p>Uma das acomodações mais queridas pelos visitantes nesta região</p></div><div className="score">5,0 <span>★</span></div></div>
            <section className="host-section"><div className="host-avatar">M</div><div><h3>Anfitrião: Marcelo</h3><p>Superhost · 5 anos hospedando</p></div><Check size={20} className="verified" /></section>
            <section className="highlights" id="amenities"><h2>Destaques da acomodação</h2><div className="highlight-grid"><div><Sparkles size={22} /><div><strong>Espaço inteiro só para você</strong><p>Você terá a casa inteira só para você.</p></div></div><div><MapPin size={22} /><div><strong>Ótima localização</strong><p>Em uma rua tranquila e perto de tudo.</p></div></div><div><HomeIcon size={22} /><div><strong>Área externa completa</strong><p>Piscina, churrasqueira e espaço para relaxar.</p></div></div><div><Wifi size={22} /><div><strong>Comodidades essenciais</strong><p>Wi-Fi rápido, cozinha e lavanderia.</p></div></div></div></section>
            <section className="description" id="about"><h2>Sobre este espaço</h2><p>Uma casa confortável para reunir a família e os amigos. A área externa é o coração da estadia, com piscina privativa e churrasqueira. Os ambientes são integrados, iluminados e preparados para você se sentir em casa.</p><button className="text-link">Mostrar mais <ArrowRight size={15} /></button></section>
            <section className="amenity-list"><h2>O que esse lugar oferece</h2><div className="amenity-items"><span><Wifi size={20} /> Wi-Fi</span><span><HomeIcon size={20} /> Cozinha</span><span><Sparkles size={20} /> Piscina privativa</span><span><BedDouble size={20} /> Roupa de cama</span><span><Bath size={20} /> Água quente</span><span><Users size={20} /> Espaço para trabalho</span></div></section>
          </div>

          <aside className="booking-card"><div className="price-line"><span><b>{money(nightly)}</b> noite</span><span className="muted">★ 5,0</span></div><div className="date-box"><label>CHECK-IN<input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} /></label><label>CHECKOUT<input type="date" value={checkOut} min={checkIn} onChange={e => setCheckOut(e.target.value)} /></label></div><div className="guest-box"><label>HÓSPEDES<select value={guests} onChange={e => setGuests(Number(e.target.value))}>{[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? "hóspede" : "hóspedes"}</option>)}</select></label><ChevronDown size={17} /></div><button className="reserve-button" onClick={startCheckout} disabled={isProcessing}>{isProcessing ? "Abrindo checkout..." : "Reservar"}</button><p className="no-charge">Você ainda não será cobrado</p><div className="breakdown"><div><span>{money(nightly)} x {nights} noites</span><span>{money(subtotal)}</span></div><div><span>Taxa de limpeza</span><span>{money(cleaning)}</span></div><div><span>Taxa de serviço</span><span>{money(service)}</span></div><div className="total"><strong>Total</strong><strong>{money(total)}</strong></div></div><div className="payment-badge"><span className="airbnb-pay-logo">AB</span><span>Pix, cartões e boleto via Airbnb Pay</span></div></aside>
        </div>
      </main>

      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice("")}><X size={15} /></button></div>}

      {(selectedPhoto !== null || showAllPhotos) && <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => { setSelectedPhoto(null); setShowAllPhotos(false); }}><button className="modal-close" onClick={() => { setSelectedPhoto(null); setShowAllPhotos(false); }}><X /></button>{showAllPhotos ? <div className="all-photos" onClick={e => e.stopPropagation()}><h2>Todas as fotos</h2><div className="all-photos-grid">{photos.map((photo, index) => <button key={photo.src} onClick={() => { setShowAllPhotos(false); setSelectedPhoto(index); }}><img src={photo.src} alt={photo.alt} loading="lazy" /></button>)}</div></div> : <div className="lightbox" onClick={e => e.stopPropagation()}><img src={photos[selectedPhoto!].src} alt={photos[selectedPhoto!].alt} /><button className="prev" onClick={() => setSelectedPhoto((selectedPhoto! - 1 + photos.length) % photos.length)}><ArrowLeft /></button><button className="next" onClick={() => setSelectedPhoto((selectedPhoto! + 1) % photos.length)}><ArrowRight /></button><span>{selectedPhoto! + 1} / {photos.length}</span></div>}</div>}

      {showCheckout && <div className="modal-backdrop" onClick={() => setShowCheckout(false)}><div className="checkout-modal" onClick={e => e.stopPropagation()}><div className="airbnb-pay-logo-large"><span>AB</span> Airbnb Pay</div><h2>Reserve seu espaço</h2><p>Este é um checkout demonstrativo para a apresentação. No ambiente publicado, o botão abrirá o checkout do Airbnb.</p><div className="checkout-summary"><span>{nights} noites · {guests} hóspedes</span><strong>{money(total)}</strong></div><button className="reserve-button" onClick={() => { setShowCheckout(false); setNotice("Reserva demonstrativa confirmada com sucesso!"); }}>Continuar apresentação</button><button className="modal-link" onClick={() => setShowCheckout(false)}>Voltar</button></div></div>}
    </div>
  );
}
