import { useMemo, useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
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
  Shield,
  Leaf,
  Coffee,
  Tv,
  WashingMachine,
  ParkingCircle,
  AlertCircle,
  AlertTriangle,
  Lock,
  Calendar,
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

const galleryOrder = [
  photos[0],  // principal - piscina externa
  photos[1],  // cozinha/sala
  photos[3],  // piscina
  photos[4],  // churrasqueira
  photos[10], // quarto
];

const highlights = [
  { icon: Sparkles, title: "Espaço inteiro só para você", desc: "Você terá a casa inteira só para você e seus acompanhantes." },
  { icon: MapPin, title: "Ótima localização", desc: "Em uma rua tranquila e perto de tudo que você precisa." },
  { icon: HomeIcon, title: "Área externa completa", desc: "Piscina, churrasqueira e espaço para relaxar ao ar livre." },
  { icon: Wifi, title: "Comodidades essenciais", desc: "Wi-Fi rápido, cozinha equipada e lavanderia disponível." },
];

const amenities = [
  { icon: Wifi, label: "Wi-Fi" },
  { icon: HomeIcon, label: "Cozinha completa" },
  { icon: Sparkles, label: "Piscina privativa" },
  { icon: BedDouble, label: "Roupa de cama" },
  { icon: Bath, label: "Água quente" },
  { icon: Users, label: "Espaço para trabalho" },
  { icon: Tv, label: "TV" },
  { icon: Coffee, label: "Cafeteira" },
  { icon: WashingMachine, label: "Máquina de lavar" },
  { icon: ParkingCircle, label: "Estacionamento" },
  { icon: Leaf, label: "Ar-condicionado" },
  { icon: Shield, label: "Kit primeiros socorros" },
];

const safetyItems = [
  { icon: AlertCircle, label: "Detector de fumaça" },
  { icon: AlertTriangle, label: "Detector de monóxido" },
  { icon: Lock, label: "Fechadura na porta do quarto" },
  { icon: Shield, label: "Kit de primeiros socorros" },
  { icon: Check, label: "Extintor de incêndio" },
];

const nightsBetween = (start: string, end: string) => {
  const days = Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / 86400000);
  return Math.max(1, Number.isFinite(days) ? days : 1);
};

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const formatDate = (dateStr: string) => new Date(dateStr + "T00:00:00").toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });
const formatDateShort = (dateStr: string) => new Date(dateStr + "T00:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

const todayISO = () => new Date().toISOString().split("T")[0];

function DatePicker({
  label,
  value,
  onChange,
  min,
  max,
  placeholder = "Adicionar data",
  otherValue,
  isStart,
}: {
  label: string;
  value: string;
  onChange: (date: string) => void;
  min?: string;
  max?: string;
  placeholder?: string;
  otherValue?: string;
  isStart: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => {
    const base = value ? new Date(value + "T00:00:00") : (otherValue ? new Date(otherValue + "T00:00:00") : new Date());
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentDate = new Date();
  const minDate = min ? new Date(min + "T00:00:00") : new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
  const maxDate = max ? new Date(max + "T00:00:00") : null;

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const prevMonth = () => setViewMonth(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setViewMonth(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  const selectDay = (day: number, monthOffset: number = 0) => {
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const selected = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), day);
    if (selected < minDate || (maxDate && selected > maxDate)) return;
    const iso = selected.toISOString().split("T")[0];
    onChange(iso);
    setOpen(false);
  };

  const isSelected = (day: number, monthOffset: number = 0) => {
    if (!value) return false;
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const selected = new Date(value + "T00:00:00");
    return selected.getDate() === day &&
      selected.getMonth() === targetMonth.getMonth() &&
      selected.getFullYear() === targetMonth.getFullYear();
  };

  const isInRange = (day: number, monthOffset: number = 0) => {
    if (!value || !otherValue) return false;
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const current = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), day);
    const start = new Date(value + "T00:00:00");
    const end = new Date(otherValue + "T00:00:00");
    const rangeStart = isStart ? start : end;
    const rangeEnd = isStart ? end : start;
    return current > rangeStart && current < rangeEnd;
  };

  const isRangeStart = (day: number, monthOffset: number = 0) => {
    if (!value) return false;
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const selected = new Date(value + "T00:00:00");
    return selected.getDate() === day &&
      selected.getMonth() === targetMonth.getMonth() &&
      selected.getFullYear() === targetMonth.getFullYear();
  };

  const isRangeEnd = (day: number, monthOffset: number = 0) => {
    if (!otherValue) return false;
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const selected = new Date(otherValue + "T00:00:00");
    return selected.getDate() === day &&
      selected.getMonth() === targetMonth.getMonth() &&
      selected.getFullYear() === targetMonth.getFullYear();
  };

  const isDisabled = (day: number, monthOffset: number = 0) => {
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const current = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), day);
    if (current < minDate) return true;
    if (maxDate && current > maxDate) return true;
    return false;
  };

  const isToday = (day: number, monthOffset: number = 0) => {
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + monthOffset, 1);
    const current = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0,0,0,0);
    return current.getTime() === today.getTime();
  };

  const monthName = (offset: number) => {
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + offset, 1);
    return targetMonth.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  };

  const renderMonth = (offset: number) => {
    const targetMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + offset, 1);
    const firstDay = firstDayOfMonth(targetMonth);
    const totalDays = daysInMonth(targetMonth);
    const prevMonthDays = daysInMonth(new Date(targetMonth.getFullYear(), targetMonth.getMonth(), 0));
    const days: React.ReactNode[] = [];

    // Weekday headers
    const weekdays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    // Previous month trailing days
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      const date = new Date(targetMonth.getFullYear(), targetMonth.getMonth() - 1, day);
      days.push(
        <button
          key={`prev-${offset}-${day}`}
          className="calendar-day disabled"
          disabled
          aria-label={date.toLocaleDateString("pt-BR")}
        >
          {day}
        </button>
      );
    }

    // Current month days
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(targetMonth.getFullYear(), targetMonth.getMonth(), day);
      const disabled = isDisabled(day, offset);
      const selected = isSelected(day, offset);
      const inRange = isInRange(day, offset);
      const rangeStart = isRangeStart(day, offset);
      const rangeEnd = isRangeEnd(day, offset);
      const today = isToday(day, offset);

      days.push(
        <button
          key={`${offset}-${day}`}
          className={`calendar-day ${selected ? "selected" : ""} ${inRange ? "in-range" : ""} ${rangeStart ? "range-start" : ""} ${rangeEnd ? "range-end" : ""} ${today ? "today" : ""} ${disabled ? "disabled" : ""}`}
          onClick={() => !disabled && selectDay(day, offset)}
          disabled={disabled}
          aria-label={date.toLocaleDateString("pt-BR")}
          aria-selected={selected}
        >
          {day}
        </button>
      );
    }

    // Next month leading days
    const nextMonthStart = 7 - ((firstDay + totalDays) % 7);
    if (nextMonthStart < 7) {
      for (let day = 1; day <= nextMonthStart; day++) {
        const date = new Date(targetMonth.getFullYear(), targetMonth.getMonth() + 1, day);
        days.push(
          <button
            key={`next-${offset}-${day}`}
            className="calendar-day disabled"
            disabled
            aria-label={date.toLocaleDateString("pt-BR")}
          >
            {day}
          </button>
        );
      }
    }

    return (
      <div className="calendar-month">
        <div className="calendar-month-title">{monthName(offset)}</div>
        <div className="calendar-weekdays">
          {weekdays.map(d => <span key={d}>{d}</span>)}
        </div>
        <div className="calendar-grid">{days}</div>
      </div>
    );
  };

  const displayValue = value ? formatDateShort(value) : placeholder;

  return (
    <div className="custom-date-picker" ref={ref}>
      <button
        type="button"
        className={`date-trigger ${!value ? "empty" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={`${label}: ${value ? formatDate(value) : "não selecionado"}`}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <span className="date-label">{label}</span>
        <span className={`date-value ${!value ? "placeholder" : ""}`}>
          {displayValue}
          <Calendar size={18} className="calendar-icon" />
        </span>
      </button>
      {open && (
        <div className="calendar-dropdown" role="dialog" aria-label={`Selecionar ${label.toLowerCase()}`}>
          <div className="calendar-header">
            <button className="calendar-nav" onClick={prevMonth} aria-label="Mês anterior"><ArrowLeft size={20} /></button>
            <span className="calendar-title">{monthName(0)} – {monthName(1)}</span>
            <button className="calendar-nav" onClick={nextMonth} aria-label="Próximo mês"><ArrowRight size={20} /></button>
          </div>
          <div className="calendar-months">
            {renderMonth(0)}
            {renderMonth(1)}
          </div>
          <div className="calendar-footer">
            <button className="calendar-clear" onClick={() => { onChange(""); setOpen(false); }}>
              Limpar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [checkIn, setCheckIn] = useState("2027-01-06");
  const [checkOut, setCheckOut] = useState("2027-01-09");
  const [guests, setGuests] = useState(4);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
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
        setNotice(data.error || "Não foi possível iniciar o checkout do Mercado Pago.");
      }
    } catch {
      setNotice("Não foi possível conectar ao Mercado Pago. Tente novamente.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="airbnb-app">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#top" aria-label="Airbnb início">
            <span className="brand-mark"><AirbnbLogo size={17} strokeWidth={2.5} /></span>
            <span>Airbnb</span>
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#stay">Acomodações</a>
            <a href="#amenities">Experiências</a>
            <a href="#about">Serviços</a>
          </nav>
          <div className="header-actions">
            <button className="host-link">Torne-se um anfitrião</button>
            <button className="profile-button" aria-label="Menu do usuário">
              <Menu size={17} />
            </button>
          </div>
        </div>
      </header>

      <div className="searchbar-wrap">
        <div className="searchbar">
          <button className="search-segment">
            <span>Local</span>
            <strong>São Paulo, Brasil</strong>
          </button>
          <button className="search-segment">
            <span>Check-in</span>
            <strong>{formatDate(checkIn)}</strong>
          </button>
          <button className="search-segment">
            <span>Checkout</span>
            <strong>{formatDate(checkOut)}</strong>
          </button>
          <button className="search-segment guests-segment">
            <span>Hóspedes</span>
            <strong>{guests} {guests === 1 ? "hóspede" : "hóspedes"}</strong>
          </button>
          <button className="search-button" aria-label="Pesquisar">
            <Search size={18} />
          </button>
        </div>
      </div>

      <main className="container" id="top">
        <div className="title-row">
          <div>
            <div className="eyebrow"><MapPin size={14} /> São Paulo, São Paulo, Brasil</div>
            <h1>Casa acolhedora com piscina e churrasqueira</h1>
          </div>
          <div className="title-actions">
            <button aria-label="Compartilhar"><Share size={16} /> Compartilhar</button>
            <button onClick={() => setNotice("Acomodação salva") } aria-label="Salvar"><Heart size={16} /> Salvar</button>
          </div>
        </div>

        <section className="gallery" aria-label="Galeria de fotos">
          <button className="gallery-main" onClick={() => setSelectedPhoto(0)}>
            <img src={galleryOrder[0].src} alt={galleryOrder[0].alt} />
          </button>
          <div className="gallery-side">
            <button className="gallery-tile" onClick={() => setSelectedPhoto(1)}>
              <img src={galleryOrder[1].src} alt={galleryOrder[1].alt} loading="lazy" />
            </button>
            <button className="gallery-tile" onClick={() => setSelectedPhoto(2)}>
              <img src={galleryOrder[2].src} alt={galleryOrder[2].alt} loading="lazy" />
            </button>
            <button className="gallery-tile" onClick={() => setSelectedPhoto(3)}>
              <img src={galleryOrder[3].src} alt={galleryOrder[3].alt} loading="lazy" />
            </button>
            <button className="gallery-tile" onClick={() => setSelectedPhoto(4)}>
              <img src={galleryOrder[4].src} alt={galleryOrder[4].alt} loading="lazy" />
            </button>
            <button className="gallery-tile view-all-tile" onClick={(e) => { e.stopPropagation(); setShowAllPhotos(true); }}>
              <span className="view-all-content">
                <span className="view-all-count">+{photos.length - 5}</span>
                <span>Ver todas</span>
              </span>
            </button>
          </div>
        </section>

        <div className="content-grid" id="stay">
          <div className="main-content">
            <section className="intro">
              <div>
                <h2>Casa inteira em São Paulo, Brasil</h2>
                <p>8 hóspedes · 3 quartos · 5 camas · 2 banheiros</p>
              </div>
              <div className="rating">
                <strong>5,0</strong>
                <span aria-hidden="true">★</span>
                <small>11 avaliações</small>
              </div>
            </section>

            <hr className="divider" />

            <div className="favorite-banner">
              <Sparkles size={26} aria-hidden="true" />
              <div>
                <strong>Preferido dos hóspedes</strong>
                <p>Uma das acomodações mais queridas pelos visitantes nesta região</p>
              </div>
              <div className="score">5,0 <span aria-hidden="true">★</span></div>
            </div>

            <section className="host-section" aria-labelledby="host-heading">
              <h3 id="host-heading" className="visually-hidden">Informações do anfitrião</h3>
              <div className="host-avatar" aria-hidden="true">M</div>
              <div>
                <h3>Anfitrião: Marcelo</h3>
                <p>Superhost · 5 anos hospedando</p>
              </div>
              <Check size={20} className="verified" aria-label="Identidade verificada" />
            </section>

            <section className="highlights" id="amenities" aria-labelledby="highlights-heading">
              <h2 id="highlights-heading">Destaques da acomodação</h2>
              <div className="highlight-grid">
                {highlights.map((h, i) => (
                  <div key={i} className="highlight-card">
                    <div className="highlight-icon"><h.icon size={22} aria-hidden="true" /></div>
                    <div>
                      <strong>{h.title}</strong>
                      <p>{h.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="description" id="about" aria-labelledby="about-heading">
              <h2 id="about-heading">Sobre este espaço</h2>
              <p>Uma casa confortável para reunir a família e os amigos. A área externa é o coração da estadia, com piscina privativa e churrasqueira. Os ambientes são integrados, iluminados e preparados para você se sentir em casa.</p>
              <button className="text-link" aria-label="Mostrar mais sobre o espaço">Mostrar mais <ArrowRight size={15} /></button>
            </section>

            <section className="amenity-list" aria-labelledby="amenities-list-heading">
              <h2 id="amenities-list-heading">O que esse lugar oferece</h2>
              <div className="amenity-grid">
                {amenities.map((a, i) => (
                  <button key={i} className="amenity-card">
                    <div className="amenity-icon-wrapper"><a.icon size={20} aria-hidden="true" /></div>
                    <span>{a.label}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="safety-section" aria-labelledby="safety-heading">
              <h2 id="safety-heading">Itens de segurança</h2>
              <div className="safety-grid">
                {safetyItems.map((s, i) => (
                  <div key={i} className="safety-card">
                    <div className="safety-icon-wrapper"><s.icon size={20} aria-hidden="true" /></div>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="booking-card" aria-labelledby="booking-heading">
            <h2 id="booking-heading" className="visually-hidden">Reservar esta acomodação</h2>

            <div className="price-line">
              <div className="price-main">
                <span className="price-amount">{money(nightly)}</span>
                <span className="price-period">noite</span>
              </div>
              <div className="price-rating">
                <span aria-hidden="true">★</span>
                <strong>5,0</strong>
              </div>
            </div>

            <div className="date-picker-group">
              <div className="date-field">
                <DatePicker
                  label="Check-in"
                  value={checkIn}
                  onChange={setCheckIn}
                  min={todayISO()}
                  otherValue={checkOut}
                  isStart={true}
                />
              </div>
              <div className="date-divider" aria-hidden="true" />
              <div className="date-field">
                <DatePicker
                  label="Checkout"
                  value={checkOut}
                  onChange={setCheckOut}
                  min={checkIn}
                  otherValue={checkIn}
                  isStart={false}
                />
              </div>
            </div>

            <div className="guest-picker">
              <label>
                <span>Hóspedes</span>
                <div className="guest-select-wrapper">
                  <Users size={18} aria-hidden="true" />
                  <select value={guests} onChange={e => setGuests(Number(e.target.value))}>
                    {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? "hóspede" : "hóspedes"}</option>
                    ))}
                  </select>
                  <ChevronDown size={17} aria-hidden="true" />
                </div>
              </label>
            </div>

            <button className="reserve-button" onClick={startCheckout} disabled={isProcessing}>
              {isProcessing ? "Redirecionando para o Mercado Pago..." : "Reservar"}
            </button>

            <p className="no-charge">Você só será cobrado após a confirmação da reserva</p>

            <div className="breakdown">
              <div className="breakdown-row">
                <span>{money(nightly)} x {nights} {nights === 1 ? "noite" : "noites"}</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="breakdown-row">
                <span>Taxa de limpeza</span>
                <span>{money(cleaning)}</span>
              </div>
              <div className="breakdown-row">
                <span>Taxa de serviço do Airbnb</span>
                <span>{money(service)}</span>
              </div>
              <div className="breakdown-row total">
                <strong>Total</strong>
                <strong>{money(total)}</strong>
              </div>
            </div>

            <div className="payment-badge">
              <span className="mp-logo">MP</span>
              <span>Pix e cartões via Mercado Pago</span>
            </div>

            <div className="host-preview">
              <div className="host-avatar-small" aria-hidden="true">M</div>
              <div>
                <strong>Anfitrião: Marcelo</strong>
                <span>Superhost · 5 anos hospedando</span>
              </div>
            </div>

            <div className="policies">
              <div className="policy-item">
                <Check size={16} aria-hidden="true" />
                <span>Cancelamento grátis até 48h antes do check-in</span>
              </div>
              <div className="policy-item">
                <Check size={16} aria-hidden="true" />
                <span>Suporte 24h durante a estadia</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="airbnb-footer" role="contentinfo">
        <div className="footer-content">
          <p className="academic-notice">Protótipo acadêmico de TCC — não afiliado ao Airbnb.</p>
        </div>
      </footer>

      {notice && (
        <div className="toast" role="status" aria-live="polite">
          {notice}
          <button onClick={() => setNotice("")} aria-label="Fechar notificação"><X size={15} /></button>
        </div>
      )}

      {(selectedPhoto !== null || showAllPhotos) && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => { setSelectedPhoto(null); setShowAllPhotos(false); }}>
          <button className="modal-close" onClick={() => { setSelectedPhoto(null); setShowAllPhotos(false); }} aria-label="Fechar galeria"><X /></button>
          {showAllPhotos ? (
            <div className="all-photos" onClick={e => e.stopPropagation()}>
              <div className="all-photos-header">
                <h2>Todas as {photos.length} fotos</h2>
                <button className="close-all-photos" onClick={() => setShowAllPhotos(false)} aria-label="Fechar">Fechar</button>
              </div>
              <div className="all-photos-grid">
                {photos.map((photo, index) => (
                  <button key={photo.src} onClick={() => { setShowAllPhotos(false); setSelectedPhoto(index); }}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="lightbox" onClick={e => e.stopPropagation()}>
              <img src={photos[selectedPhoto!].src} alt={photos[selectedPhoto!].alt} />
              <button className="prev" onClick={() => setSelectedPhoto((selectedPhoto! - 1 + photos.length) % photos.length)} aria-label="Foto anterior"><ArrowLeft /></button>
              <button className="next" onClick={() => setSelectedPhoto((selectedPhoto! + 1) % photos.length)} aria-label="Próxima foto"><ArrowRight /></button>
              <span>{selectedPhoto! + 1} / {photos.length}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}