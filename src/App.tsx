import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Utensils,
  Martini,
  Calendar,
  Gem,
  ArrowRight,
  ChevronDown,
  Phone,
  MapPin,
  Instagram,
  Menu as MenuIcon,
  X,
  MessageCircle,
  Sparkles,
  Clock,
  Users,
  ExternalLink,
  Camera
} from 'lucide-react';

// ============================================================================
// CONFIGURAÇÕES E DADOS EDITÁVEIS DA MARCA (ARTS_MZ)
// ============================================================================

const BRAND_CONFIG = {
  name: 'ARTS',
  handle: '@a.r.t.s_mz',
  tagline: 'Culinary Excellence. Nightlife Elegance.',
  whatsappNumber: '258840666666',
  whatsappDisplay: '+258 84 066 6666',
  whatsappLink: 'https://wa.me/258840666666',
  instagramLink: 'https://instagram.com/a.r.t.s_mz',
  location: 'Maputo, Moçambique',
  year: new Date().getFullYear(),
};

/**
 * DADOS EDITÁVEIS DO MENU
 * Nota: Conforme instrução, os pratos e preços não foram inventados.
 * Estrutura preparada para fácil preenchimento posterior com os itens oficiais.
 */
interface MenuItem {
  id: string;
  category: 'Entradas' | 'Pratos Principais' | 'Sobremesas' | 'Bebidas';
  name: string;
  description: string;
  price: string;
  imagePlaceholderLabel: string;
  imageUrl: string;
}

const EDITABLE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'ent-01',
    category: 'Entradas',
    name: '[Nome da Entrada 01 — Editável]',
    description: '[Descrição detalhada dos ingredientes e preparação da entrada oficial ARTS_MZ.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Entrada 01 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ent-02',
    category: 'Entradas',
    name: '[Nome da Entrada 02 — Editável]',
    description: '[Descrição detalhada dos ingredientes e preparação da entrada oficial ARTS_MZ.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Entrada 02 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'prt-01',
    category: 'Pratos Principais',
    name: '[Nome do Prato Principal 01 — Editável]',
    description: '[Descrição gastronómica do prato principal signature do Chef ARTS_MZ.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Prato Principal 01 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'prt-02',
    category: 'Pratos Principais',
    name: '[Nome do Prato Principal 02 — Editável]',
    description: '[Descrição gastronómica do prato principal signature do Chef ARTS_MZ.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Prato Principal 02 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sob-01',
    category: 'Sobremesas',
    name: '[Nome da Sobremesa 01 — Editável]',
    description: '[Descrição da sobremesa artesanal e apresentação contemporânea.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Sobremesa 01 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sob-02',
    category: 'Sobremesas',
    name: '[Nome da Sobremesa 02 — Editável]',
    description: '[Descrição da sobremesa artesanal e apresentação contemporânea.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Sobremesa 02 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'beb-01',
    category: 'Bebidas',
    name: '[Cocktail Signature / Carta de Vinhos 01 — Editável]',
    description: '[Notas de prova, botânicos selecionados ou seleção de garrafeira.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Bebida 01 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'beb-02',
    category: 'Bebidas',
    name: '[Cocktail Signature / Carta de Vinhos 02 — Editável]',
    description: '[Notas de prova, botânicos selecionados ou seleção de garrafeira.]',
    price: '[Preço MZN]',
    imagePlaceholderLabel: 'Substituir por foto oficial: Bebida 02 (@a.r.t.s_mz)',
    imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=900&q=80',
  },
];

/**
 * GALERIA DE IMAGENS (Coerentes com a estética @a.r.t.s_mz e identificadas para substituição oficial)
 */
interface GalleryPhoto {
  id: string;
  category: string;
  title: string;
  referenceNote: string;
  url: string;
  spanClass: string;
}

const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    category: 'Interior do Restaurante',
    title: 'Salão Principal & Iluminação Âmbar',
    referenceNote: 'Imagem Provisória — Substituir por foto oficial do salão (@a.r.t.s_mz)',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-2',
    category: 'Preparação Gastronómica',
    title: 'Alta Gastronomia & Empratamento',
    referenceNote: 'Imagem Provisória — Substituir por foto oficial da cozinha (@a.r.t.s_mz)',
    url: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=85',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-3',
    category: 'Experiências dos Clientes',
    title: 'Momentos Exclusivos à Mesa',
    referenceNote: 'Imagem Provisória — Substituir por foto oficial de clientes (@a.r.t.s_mz)',
    url: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=900&q=85',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-4',
    category: 'Ambiente Noturno',
    title: 'Lounge & Bar Noturno',
    referenceNote: 'Imagem Provisória — Substituir por foto oficial do lounge (@a.r.t.s_mz)',
    url: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1000&q=85',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'gal-5',
    category: 'Eventos',
    title: 'Celebrações Privadas & Noites Temáticas',
    referenceNote: 'Imagem Provisória — Substituir por foto oficial de eventos (@a.r.t.s_mz)',
    url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=85',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
];

// ============================================================================
// COMPONENTES VISUAIS & IDENTIDADE GRÁFICA
// ============================================================================

/**
 * Emblema Circular Dourado ARTS (Baseado no canto superior esquerdo da referência)
 */
const ArtsGoldMedallion: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <div
    className={`relative rounded-full flex items-center justify-center overflow-hidden border border-[#C99A45]/50 shadow-lg ${className}`}
    style={{
      background:
        'radial-gradient(circle at 50% 15%, #E0B96F 0%, #9E742D 45%, #3B290E 85%, #1A1205 100%)',
    }}
    aria-label="Logótipo ARTS"
  >
    {/* Feixe de luz cinematográfico */}
    <div
      className="absolute inset-0 opacity-45 pointer-events-none"
      style={{
        background:
          'conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(255,244,214,0.6) 15deg, transparent 35deg)',
      }}
    />
    <span
      className="relative z-10 text-[#120D05] font-light tracking-[0.14em] text-sm select-none"
      style={{ fontFamily: "'Cinzel', 'Cormorant Garamond', Georgia, serif" }}
    >
      ARTS
    </span>
  </div>
);

/**
 * Wordmark Editorial ARTS (Tipografia fina, elegante, estilo prata/champanhe escovado)
 */
const ArtsWordmark: React.FC<{ size?: 'hero' | 'footer' }> = ({ size = 'hero' }) => {
  if (size === 'footer') {
    return (
      <div
        className="text-3xl md:text-4xl tracking-[0.22em] font-light text-[#C99A45] select-none"
        style={{ fontFamily: "'Cinzel', 'Cormorant Garamond', Georgia, serif" }}
      >
        ARTS
      </div>
    );
  }

  return (
    <h1
      className="text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] leading-none tracking-[0.18em] font-light select-none bg-gradient-to-b from-[#F4F1EA] via-[#D8D3C8] to-[#8C857B] bg-clip-text text-transparent drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
      style={{ fontFamily: "'Cinzel', 'Cormorant Garamond', Georgia, serif" }}
    >
      ARTS
    </h1>
  );
};

/**
 * Linha Editorial com Rótulo Dourado (ex: ——— SOBRE NÓS)
 */
const SectionEyebrow: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-3.5 mb-4">
    <span className="w-8 h-[1.5px] bg-[#C99A45] inline-block" />
    <span className="text-xs uppercase tracking-[0.24em] text-[#C99A45] font-medium">
      {label}
    </span>
  </div>
);

// ============================================================================
// COMPONENTE PRINCIPAL (APP)
// ============================================================================

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenuCategory, setActiveMenuCategory] = useState<
    'Todos' | 'Entradas' | 'Pratos Principais' | 'Sobremesas' | 'Bebidas'
  >('Todos');
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState<GalleryPhoto | null>(null);

  // Estado do formulário de reservas
  const [reservationForm, setReservationForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2 Pessoas',
    notes: '',
  });
  const [formError, setFormError] = useState('');

  // Controlo do header transparente -> preto sólido no scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Carregamento de fontes editoriais Google Fonts (Cinzel + Plus Jakarta Sans)
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Menu', href: '#menu' },
    { label: 'Eventos', href: '#eventos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filtragem de itens do menu
  const filteredMenuItems =
    activeMenuCategory === 'Todos'
      ? EDITABLE_MENU_ITEMS
      : EDITABLE_MENU_ITEMS.filter((item) => item.category === activeMenuCategory);

  // Submissão direta para o WhatsApp oficial sem simulação de confirmação automática
  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!reservationForm.name.trim() || !reservationForm.phone.trim() || !reservationForm.date || !reservationForm.time) {
      setFormError('Por favor, preencha os campos obrigatórios (Nome, Telefone, Data e Hora).');
      return;
    }

    const messageLines = [
      `*PEDIDO DE RESERVA — ARTS_MZ*`,
      ``,
      `• *Nome:* ${reservationForm.name.trim()}`,
      `• *Telefone:* ${reservationForm.phone.trim()}`,
      `• *Data:* ${reservationForm.date}`,
      `• *Hora:* ${reservationForm.time}`,
      `• *Nº de Pessoas:* ${reservationForm.guests}`,
      reservationForm.notes.trim()
        ? `• *Observações:* ${reservationForm.notes.trim()}`
        : null,
      ``,
      `_Enviado através do website oficial ARTS_MZ._`,
    ]
      .filter(Boolean)
      .join('\n');

    const encodedMessage = encodeURIComponent(messageLines);
    const whatsappUrl = `${BRAND_CONFIG.whatsappLink}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEventInquiry = () => {
    const text = encodeURIComponent(
      'Olá ARTS_MZ! Gostaria de consultar disponibilidade para a realização de um evento privado/corporativo.'
    );
    window.open(`${BRAND_CONFIG.whatsappLink}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="min-h-screen bg-[#080808] text-[#F4F1EA] selection:bg-[#C99A45] selection:text-[#080808] overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* =====================================================================
          4. HEADER E NAVEGAÇÃO
      ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.07] py-3 shadow-[0_10px_30px_rgba(0,0,0,0.85)]'
            : 'bg-gradient-to-b from-[#080808]/90 via-[#080808]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logótipo ARTS */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#inicio');
            }}
            className="flex items-center gap-3.5 group focus:outline-none"
          >
            <ArtsGoldMedallion className="w-12 h-12 sm:w-14 sm:h-14 transition-transform duration-500 group-hover:scale-105" />
            <span
              className="hidden sm:inline-block text-lg tracking-[0.24em] text-[#F4F1EA]/90 font-light"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              ARTS<span className="text-[#C99A45] text-xs tracking-widest ml-1">_MZ</span>
            </span>
          </a>

          {/* Navegação Desktop */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação Principal">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="relative py-2 text-sm tracking-wide text-[#F4F1EA]/85 hover:text-[#E0B96F] transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C99A45] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA Reservar Agora & Botão Mobile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection('#reservas')}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C99A45] to-[#E0B96F] text-[#080808] font-medium text-xs sm:text-sm tracking-wide shadow-[0_4px_20px_rgba(201,154,69,0.3)] hover:shadow-[0_6px_26px_rgba(224,185,111,0.45)] hover:brightness-105 active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 stroke-[2.2]" />
              <span>Reservar Agora</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full border border-white/15 bg-[#121212]/80 text-[#F4F1EA] hover:border-[#C99A45] transition-colors"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#080808]/98 border-b border-white/10 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="py-2.5 text-base text-[#F4F1EA]/90 hover:text-[#C99A45] border-b border-white/[0.06] flex items-center justify-between transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C99A45]/70" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* =====================================================================
          SECÇÃO 1 — HERO / HOMEPAGE
      ===================================================================== */}
      <section
        id="inicio"
        className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
      >
        {/* Fotografia Cinematográfica de Fundo (Ambiente escuro, mesas elegantes, luz quente âmbar) */}
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=85"
            alt="Interior sofisticado do restaurante ARTS_MZ em Maputo com iluminação quente"
            className="w-full h-full object-cover object-center opacity-75"
          />
          {/* Vignette cinematográfica e gradiente lateral escuro para leitura editorial */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.82) 45%, rgba(8,8,8,0.35) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,8,8,0.65) 0%, transparent 35%, rgba(8,8,8,0.98) 100%)',
            }}
          />
          {/* Brilho âmbar quente subtil */}
          <div
            className="absolute inset-0 pointer-events-none opacity-35"
            style={{
              background:
                'radial-gradient(circle at 72% 45%, rgba(201,154,69,0.22) 0%, transparent 55%)',
            }}
          />
        </div>

        {/* Conteúdo Principal do Hero */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col justify-between min-h-[70vh]">
          <div className="max-w-2xl my-auto pt-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
            >
              <ArtsWordmark size="hero" />

              <h2 className="mt-5 text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.18] text-[#F4F1EA] tracking-tight">
                Excelência Culinária.
                <br />
                Elegância Noturna.
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#F4F1EA]/75 font-light max-w-md leading-relaxed">
                Uma experiência elevada de gastronomia e vida noturna no coração de Maputo.
              </p>

              {/* Botões de Ação */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollToSection('#reservas')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C99A45] to-[#E0B96F] text-[#080808] font-medium text-sm tracking-wide shadow-[0_8px_28px_rgba(201,154,69,0.3)] hover:brightness-105 transition-all duration-300 cursor-pointer"
                >
                  <span>Reservar Agora</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => scrollToSection('#experiencia')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#C99A45]/75 bg-[#080808]/60 backdrop-blur-sm text-[#F4F1EA] hover:border-[#E0B96F] hover:bg-[#C99A45]/10 text-sm tracking-wide transition-all duration-300 cursor-pointer"
                >
                  <span>Descobrir Mais</span>
                  <ChevronDown className="w-4 h-4 text-[#C99A45]" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Barra Inferior Direita: RESTAURANTE • NIGHTLIFE • EVENTOS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="mt-14 pt-6 flex justify-start sm:justify-end"
          >
            <div className="border-l border-white/25 pl-4 py-1">
              <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#F4F1EA]/90 font-medium">
                RESTAURANTE <span className="text-[#C99A45] mx-1.5">•</span> NIGHTLIFE{' '}
                <span className="text-[#C99A45] mx-1.5">•</span> EVENTOS
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 2 — EXPERIÊNCIA ARTS (4 PILARES COM ÍCONES DOURADOS)
      ===================================================================== */}
      <section
        id="experiencia"
        className="bg-[#080808] border-y border-white/[0.08] py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {[
              {
                icon: Utensils,
                line1: 'Gastronomia',
                line2: 'de Alto Nível',
              },
              {
                icon: Martini,
                line1: 'Ambiente',
                line2: 'Sofisticado',
              },
              {
                icon: Calendar,
                line1: 'Eventos',
                line2: 'Exclusivos',
              },
              {
                icon: Gem,
                line1: 'Experiência',
                line2: 'Inesquecível',
              },
            ].map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={pillar.line1}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center py-6 px-4 group"
                >
                  <div className="mb-4 p-3 rounded-full border border-[#C99A45]/20 bg-[#121212] group-hover:border-[#C99A45]/60 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 text-[#C99A45] stroke-[1.4]" />
                  </div>
                  <h3 className="text-sm sm:text-base font-normal text-[#F4F1EA]/90 leading-snug">
                    {pillar.line1}
                    <br />
                    <span className="text-[#F4F1EA]/75">{pillar.line2}</span>
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 3 — SOBRE NÓS (COMPOSIÇÃO EDITORIAL SPLIT)
      ===================================================================== */}
      <section id="sobre" className="relative bg-[#080808] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Fotografia Editorial à Esquerda */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 relative min-h-[360px] sm:min-h-[460px] overflow-hidden group"
          >
            <img
              src="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=85"
              alt="Chef finalizando prato de alta gastronomia no ARTS_MZ"
              className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
            />
            <div
              className="hidden lg:block absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, transparent 55%, rgba(8,8,8,0.95) 96%, #080808 100%)',
              }}
            />
            <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
          </motion.div>

          {/* Texto Editorial à Direita */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-14 lg:py-24"
          >
            {/* Marca d'água subtil ARTS no fundo */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute right-4 bottom-6 text-7xl sm:text-8xl tracking-[0.2em] text-white/[0.03] font-light"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              ARTS
            </div>

            <div className="max-w-lg relative z-10">
              <SectionEyebrow label="SOBRE NÓS" />

              <h2 className="text-3xl sm:text-4xl font-normal text-[#F4F1EA] leading-[1.22]">
                Mais que um restaurante, um estilo de vida.
              </h2>

              <p className="mt-5 text-sm sm:text-base text-[#F4F1EA]/75 font-light leading-relaxed">
                No ARTS, combinamos sabores contemporâneos, arquitetura intimista e entretenimento
                noturno para criar momentos singulares em Maputo. Seja para um jantar especial, uma
                celebração privada ou uma noite inesquecível, cada detalhe é pensado com rigor e
                sofisticação.
              </p>

              <div className="mt-8">
                <button
                  onClick={() => scrollToSection('#galeria')}
                  className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-[#C99A45]/75 text-[#F4F1EA] hover:bg-[#C99A45] hover:text-[#080808] text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer"
                >
                  <span>Saber Mais</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 4 — GALERIA (GRELHA ASSIMÉTRICA & ATMOSFERA @a.r.t.s_mz)
      ===================================================================== */}
      <section id="galeria" className="bg-[#0B0B0B] border-t border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Cabeçalho Editorial da Galeria */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <SectionEyebrow label="GALERIA" />
              <h2 className="text-3xl sm:text-4xl font-normal text-[#F4F1EA] leading-tight">
                Viva a experiência ARTS
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F4F1EA]/70 font-light max-w-xl">
                Um espaço moderno, com uma atmosfera única em Maputo — do ambiente intimista do
                jantar à energia sofisticada da noite.
              </p>
            </div>

            <a
              href={BRAND_CONFIG.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#C99A45]/75 text-[#F4F1EA] hover:bg-[#C99A45] hover:text-[#080808] text-xs sm:text-sm tracking-wide transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
              <span>Ver no Instagram {BRAND_CONFIG.handle}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Grelha Assimétrica de Imagens Grandes */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[250px] sm:auto-rows-[280px]">
            {GALLERY_ITEMS.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                onClick={() => setSelectedGalleryPhoto(photo)}
                className={`relative rounded-xl overflow-hidden bg-[#121212] border border-white/[0.07] group cursor-pointer ${photo.spanClass}`}
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlay escuro cinematográfico */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Identificador discreto de imagem provisória para substituição oficial */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#080808]/80 backdrop-blur-md border border-[#C99A45]/30 text-[10px] uppercase tracking-wider text-[#E0B96F]">
                    {photo.category}
                  </span>
                  <span className="p-1.5 rounded-full bg-[#080808]/75 text-[#F4F1EA]/70 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-3.5 h-3.5 text-[#C99A45]" />
                  </span>
                </div>

                {/* Legenda inferior */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-base sm:text-lg font-normal text-[#F4F1EA]">{photo.title}</h3>
                  <p className="mt-1 text-[11px] text-[#999999] line-clamp-1">
                    {photo.referenceNote}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 5 — MENU (ESTRUTURA EDITÁVEL SEM INVENTAR PRATOS/PREÇOS)
      ===================================================================== */}
      <section id="menu" className="bg-[#080808] border-t border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Destaque Visual Superior do Menu (Fiel à faixa editorial da referência) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#121212] border border-white/[0.07] mb-14">
            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1300&q=85"
                alt="Apresentação gastronómica ARTS_MZ"
                className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#121212]" />
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <SectionEyebrow label="MENU" />
              <h2 className="text-3xl sm:text-4xl font-normal text-[#F4F1EA]">
                Sabores que Encantam
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F4F1EA]/75 font-light leading-relaxed max-w-md">
                Descubra uma gastronomia sofisticada, criada para surpreender. Explore as nossas
                secções de Entradas, Pratos Principais, Sobremesas e Bebidas.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#C99A45]/90 bg-[#080808]/70 border border-[#C99A45]/25 rounded-lg px-3.5 py-2 w-fit">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Catálogo estruturado com campos editáveis para inserção oficial da carta ARTS_MZ.
                </span>
              </div>
            </div>
          </div>

          {/* Filtros de Categoria do Menu */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {(
                ['Todos', 'Entradas', 'Pratos Principais', 'Sobremesas', 'Bebidas'] as const
              ).map((cat) => {
                const isActive = activeMenuCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveMenuCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#C99A45] text-[#080808] font-medium shadow-[0_4px_16px_rgba(201,154,69,0.3)]'
                        : 'bg-[#121212] text-[#F4F1EA]/80 border border-white/10 hover:border-[#C99A45]/50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <a
              href={`${BRAND_CONFIG.whatsappLink}?text=${encodeURIComponent(
                'Olá ARTS_MZ! Gostaria de solicitar o Menu Completo atualizado.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#C99A45]/80 text-[#F4F1EA] hover:bg-[#C99A45] hover:text-[#080808] text-xs sm:text-sm tracking-wide transition-all duration-300"
            >
              <span>Consultar Menu Completo</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Grelha de Itens Editáveis do Menu */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredMenuItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="flex flex-col sm:flex-row gap-5 p-4 sm:p-5 rounded-xl bg-[#121212] border border-white/[0.07] hover:border-[#C99A45]/40 transition-colors group"
              >
                {/* Espaço para Fotografia do Prato */}
                <div className="relative w-full sm:w-32 h-40 sm:h-32 rounded-lg overflow-hidden shrink-0 bg-[#080808] border border-white/10">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[9px] leading-tight bg-[#080808]/85 text-[#999999] px-1.5 py-0.5 rounded">
                    Foto Editável
                  </span>
                </div>

                {/* Nome, Descrição e Preço */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#C99A45]">
                        {item.category}
                      </span>
                      <span className="text-sm font-medium text-[#E0B96F] whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base sm:text-lg font-medium text-[#F4F1EA]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#999999] font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <p className="mt-3 text-[10px] text-[#999999]/70 italic">
                    {item.imagePlaceholderLabel}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 6 — EVENTOS (CELEBRE OS SEUS MELHORES MOMENTOS)
      ===================================================================== */}
      <section id="eventos" className="relative bg-[#0B0B0B] border-t border-white/[0.06] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Conteúdo Editorial à Esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-16 lg:py-24"
          >
            <div className="max-w-xl">
              <SectionEyebrow label="EVENTOS" />

              <h2 className="text-3xl sm:text-4xl font-normal text-[#F4F1EA] leading-[1.22]">
                Celebre os Seus Melhores Momentos.
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#F4F1EA]/75 font-light leading-relaxed">
                Do jantar íntimo ao grande evento, o ARTS é o cenário perfeito em Maputo para
                ocasiões especiais, unindo gastronomia personalizada e atmosfera noturna exclusiva.
              </p>

              {/* Tipos de Eventos */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: 'Eventos Privados',
                    desc: 'Aniversários, celebrações íntimas e receções exclusivas.',
                  },
                  {
                    title: 'Jantares Especiais',
                    desc: 'Menus curados e serviço dedicado à mesa.',
                  },
                  {
                    title: 'Experiências Sociais',
                    desc: 'Noites temáticas, música selecionada e lounge VIP.',
                  },
                  {
                    title: 'Eventos Corporativos',
                    desc: 'Encontros empresariais, mediante confirmação do serviço.',
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="p-4 rounded-xl bg-[#121212] border border-white/[0.07] hover:border-[#C99A45]/40 transition-colors"
                  >
                    <h3 className="text-sm font-medium text-[#E0B96F]">{ev.title}</h3>
                    <p className="mt-1 text-xs text-[#999999] leading-relaxed">{ev.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <button
                  onClick={handleEventInquiry}
                  className="inline-flex items-center gap-3 px-7 py-3 rounded-full border border-[#C99A45] bg-[#C99A45]/10 text-[#F4F1EA] hover:bg-[#C99A45] hover:text-[#080808] text-xs sm:text-sm tracking-wide transition-all duration-300 cursor-pointer"
                >
                  <span>Consultar Disponibilidade</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Fotografia Atmosférica Noturna à Direita */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1400&q=85"
              alt="Ambiente noturno e celebrações exclusivas no ARTS_MZ"
              className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
            />
            <div
              className="hidden lg:block absolute inset-0"
              style={{
                background:
                  'linear-gradient(270deg, transparent 55%, rgba(11,11,11,0.95) 96%, #0B0B0B 100%)',
              }}
            />
            <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#0B0B0B] via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 7 — RESERVAS (INTEGRAÇÃO DIRETA COM WHATSAPP OFICIAL)
      ===================================================================== */}
      <section id="reservas" className="bg-[#080808] border-t border-white/[0.08] py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-[#121212] border border-[#C99A45]/25 p-6 sm:p-10 lg:p-14 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
            <div className="max-w-2xl">
              <SectionEyebrow label="RESERVAS" />
              <h2 className="text-3xl sm:text-4xl font-normal text-[#F4F1EA]">
                Reserve a Sua Mesa
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F4F1EA]/70 font-light">
                Preencha os dados abaixo. Ao submeter, será redirecionado diretamente para o nosso
                WhatsApp oficial ({BRAND_CONFIG.whatsappDisplay}) com a sua solicitação organizada.
              </p>
            </div>

            <form onSubmit={handleReservationSubmit} className="mt-9 space-y-6">
              {formError && (
                <div className="p-3.5 rounded-lg bg-red-950/50 border border-red-500/40 text-xs sm:text-sm text-red-200">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Nome */}
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs uppercase tracking-wider text-[#F4F1EA]/80 mb-2"
                  >
                    Nome Completo *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    placeholder="Ex: Carlos Mondlane"
                    value={reservationForm.name}
                    onChange={(e) =>
                      setReservationForm({ ...reservationForm, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-sm text-[#F4F1EA] placeholder-[#999999]/60 focus:outline-none focus:border-[#C99A45] transition-colors"
                  />
                </div>

                {/* Número de Telefone */}
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs uppercase tracking-wider text-[#F4F1EA]/80 mb-2"
                  >
                    Número de Telefone *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    placeholder="Ex: +258 84 000 0000"
                    value={reservationForm.phone}
                    onChange={(e) =>
                      setReservationForm({ ...reservationForm, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-sm text-[#F4F1EA] placeholder-[#999999]/60 focus:outline-none focus:border-[#C99A45] transition-colors"
                  />
                </div>

                {/* Data */}
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs uppercase tracking-wider text-[#F4F1EA]/80 mb-2"
                  >
                    Data *
                  </label>
                  <div className="relative">
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={reservationForm.date}
                      onChange={(e) =>
                        setReservationForm({ ...reservationForm, date: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#C99A45] transition-colors [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Hora */}
                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs uppercase tracking-wider text-[#F4F1EA]/80 mb-2"
                  >
                    Hora Pretendida *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#C99A45] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="res-time"
                      type="time"
                      required
                      value={reservationForm.time}
                      onChange={(e) =>
                        setReservationForm({ ...reservationForm, time: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#C99A45] transition-colors [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Número de Pessoas */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="res-guests"
                    className="block text-xs uppercase tracking-wider text-[#F4F1EA]/80 mb-2"
                  >
                    Número de Pessoas *
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#C99A45] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="res-guests"
                      value={reservationForm.guests}
                      onChange={(e) =>
                        setReservationForm({ ...reservationForm, guests: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#C99A45] transition-colors appearance-none"
                    >
                      <option value="1 Pessoa">1 Pessoa</option>
                      <option value="2 Pessoas">2 Pessoas</option>
                      <option value="3 Pessoas">3 Pessoas</option>
                      <option value="4 Pessoas">4 Pessoas</option>
                      <option value="5 Pessoas">5 Pessoas</option>
                      <option value="6 Pessoas">6 Pessoas</option>
                      <option value="8 Pessoas">8 Pessoas</option>
                      <option value="10+ Pessoas (Mesa Grupo / VIP)">
                        10+ Pessoas (Mesa Grupo / VIP)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Mensagem Adicional */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="res-notes"
                    className="block text-xs uppercase tracking-wider text-[#F4F1EA]/80 mb-2"
                  >
                    Mensagem Adicional (Opcional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    placeholder="Preferência de mesa, celebração especial ou restrições alimentares..."
                    value={reservationForm.notes}
                    onChange={(e) =>
                      setReservationForm({ ...reservationForm, notes: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-sm text-[#F4F1EA] placeholder-[#999999]/60 focus:outline-none focus:border-[#C99A45] transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#999999]">
                  A confirmação final será efetuada pela nossa equipa via WhatsApp.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C99A45] to-[#E0B96F] text-[#080808] font-medium text-sm tracking-wide shadow-[0_8px_25px_rgba(201,154,69,0.3)] hover:brightness-105 active:scale-[0.99] transition-all duration-300 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 stroke-[2.2]" />
                  <span>Enviar Pedido via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECÇÃO 8 & RODAPÉ — CONTACTOS E IDENTIDADE INSTITUCIONAL
      ===================================================================== */}
      <footer
        id="contacto"
        className="bg-[#080808] border-t border-white/[0.1] pt-14 pb-10 text-[#F4F1EA]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
            {/* Coluna 1: Logótipo & Frase Institucional */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <ArtsWordmark size="footer" />
                <p className="mt-2.5 text-xs sm:text-sm text-[#F4F1EA]/75 tracking-wide">
                  {BRAND_CONFIG.tagline}
                </p>
              </div>
              <p className="mt-6 text-xs text-[#999999] leading-relaxed max-w-xs">
                Gastronomia contemporânea, cocktails de autor e experiências noturnas exclusivas
                em Maputo.
              </p>
            </div>

            {/* Coluna 2: Contactos Diretos */}
            <div className="lg:col-span-4 lg:border-x lg:border-white/[0.08] lg:px-8 flex flex-col justify-center space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#C99A45]">Contactos</h3>

              <a
                href={BRAND_CONFIG.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F4F1EA]/90 hover:text-[#E0B96F] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C99A45] shrink-0" />
                <span>{BRAND_CONFIG.whatsappDisplay}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-[#F4F1EA]/90">
                <MapPin className="w-4 h-4 text-[#C99A45] shrink-0" />
                <span>{BRAND_CONFIG.location}</span>
              </div>

              <a
                href={BRAND_CONFIG.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F4F1EA]/90 hover:text-[#E0B96F] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C99A45] shrink-0" />
                <span>{BRAND_CONFIG.handle}</span>
              </a>
            </div>

            {/* Coluna 3: Siga-nos & Placeholder de Mapa (Aguardando confirmação oficial) */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-6">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#C99A45] mb-3.5">
                  Siga-nos
                </h3>
                <div className="flex items-center gap-3">
                  <a
                    href={BRAND_CONFIG.instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram ARTS_MZ"
                    className="w-10 h-10 rounded-full border border-[#C99A45]/50 flex items-center justify-center text-[#C99A45] hover:bg-[#C99A45] hover:text-[#080808] transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={BRAND_CONFIG.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp ARTS_MZ"
                    className="w-10 h-10 rounded-full border border-[#C99A45]/50 flex items-center justify-center text-[#C99A45] hover:bg-[#C99A45] hover:text-[#080808] transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Cartão de Localização preparado para o mapa oficial */}
              <div className="w-full sm:w-48 h-28 rounded-xl bg-[#121212] border border-white/10 p-3.5 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(#C99A45 1px, transparent 1px), radial-gradient(#C99A45 1px, #121212 1px)',
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 10px 10px',
                  }}
                />
                <div className="relative z-10 flex items-center gap-1.5 text-xs font-medium text-[#E0B96F]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>Maputo, MZ</span>
                </div>
                <p className="relative z-10 text-[10px] text-[#999999] leading-snug">
                  Mapa interativo disponível após confirmação oficial do endereço.
                </p>
              </div>
            </div>
          </div>

          {/* Barra Legal Inferior */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#999999]">
            <p>© {BRAND_CONFIG.year} ARTS_MZ. Todos os direitos reservados.</p>
            <p className="text-[#F4F1EA]/60">
              Excelência Culinária & Elegância Noturna • Maputo, Moçambique
            </p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          BOTÃO FLUTUANTE DO WHATSAPP
      ===================================================================== */}
      <a
        href={BRAND_CONFIG.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar ARTS_MZ via WhatsApp"
        className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#C99A45] to-[#E0B96F] text-[#080808] shadow-[0_10px_30px_rgba(0,0,0,0.75)] hover:scale-105 active:scale-95 transition-all duration-300"
      >
        <MessageCircle className="w-5 h-5 stroke-[2.2]" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">WhatsApp</span>
      </a>

      {/* =====================================================================
          MODAL LIGHTBOX DA GALERIA
      ===================================================================== */}
      <AnimatePresence>
        {selectedGalleryPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGalleryPhoto(null)}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#121212] border border-white/15 shadow-2xl"
            >
              <button
                onClick={() => setSelectedGalleryPhoto(null)}
                aria-label="Fechar imagem"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#080808]/80 text-[#F4F1EA] hover:text-[#C99A45] border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={selectedGalleryPhoto.url}
                alt={selectedGalleryPhoto.title}
                className="w-full max-h-[72vh] object-cover"
              />

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C99A45]">
                    {selectedGalleryPhoto.category}
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-normal text-[#F4F1EA]">
                    {selectedGalleryPhoto.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#999999]">
                    {selectedGalleryPhoto.referenceNote}
                  </p>
                </div>

                <a
                  href={BRAND_CONFIG.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#E0B96F] hover:underline shrink-0"
                >
                  <span>Abrir {BRAND_CONFIG.handle}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}