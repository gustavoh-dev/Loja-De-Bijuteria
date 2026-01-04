import { useMemo, useState } from "react";
import {
  FiShoppingBag,
  FiX,
  FiPlus,
  FiMinus,
  FiCheck,
} from "react-icons/fi";
import { products } from "./data/products";

const WHATSAPP_NUMBER = "5581997019920";

const formatPrice = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");

  const categories = useMemo(
    () => ["Todos", ...new Set(products.map((item) => item.category))],
    []
  );

  const visibleProducts = useMemo(() => {
    if (activeCategory === "Todos") return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );
  const totalValue = cartItems.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const whatsappLink = useMemo(() => {
    if (cartItems.length === 0) return "#";
    const itemsText = cartItems
      .map(
        (item) =>
          `${item.quantity}x ${item.name} (${formatPrice(item.price)})`
      )
      .join(", ");
    const message = `Olá! Gostaria de fechar o pedido das seguintes peças: ${itemsText}. Total: ${formatPrice(
      totalValue
    )}. Como procedemos?`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
  }, [cartItems, totalValue]);

  return (
    <div className="min-h-screen bg-off-white text-charcoal">
      <header className="fixed top-0 z-40 w-full border-b border-black/5 bg-off-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-28 items-center justify-center">
              <img
                src="/images/FullLogo_Transparent.png"
                alt="Logo E.V Pratas & Acessorios"
                className="h-12 w-full object-contain"
              />
            </div>
            <div>
              <p className="font-display text-xl uppercase tracking-[0.3em] text-gold">
                E.V Pratas & Acessorios
              </p>
              <p className="text-xs uppercase tracking-[0.4em] text-charcoal/60">
                Joias e Bijuterias Finas
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm font-medium text-charcoal shadow-soft transition hover:-translate-y-0.5"
          >
            <FiShoppingBag />
            Sacola
            <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-semibold text-white">
              {totalItems}
            </span>
          </button>
        </div>
      </header>

      <main className="pt-28">
        <section className="hero-pattern section-divider animate-shimmer">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-6">
              <h1 className="font-display text-4xl leading-tight text-charcoal md:text-5xl">
                Elegancia atemporal para encontros inesqueciveis.
              </h1>
              <p className="text-base text-charcoal/70 md:text-lg">
                Descubra pecas com acabamento premium e design minimalista.
                Selecione suas favoritas e finalize no WhatsApp em instantes.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-wide text-off-white transition hover:-translate-y-0.5"
                >
                  Ver sacola
                </button>
                <button
                  onClick={() =>
                    document
                      .getElementById("catalogo")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="rounded-full border border-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-wide text-charcoal transition hover:-translate-y-0.5"
                >
                  Explorar catalogo
                </button>
              </div>
            </div>
            <div className="flex-1">
              <div className="rounded-[32px] border border-black/10 bg-white/80 p-6 shadow-soft">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.3em] text-charcoal/50">
                      Destaques
                    </span>
                    <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">
                      Edicao limitada
                    </span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {products.slice(0, 2).map((item, index) => (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-2xl border border-black/5 bg-off-white/70"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-40 w-full object-cover"
                        />
                        <div className="p-4">
                          <p className="text-sm font-semibold text-charcoal">
                            {item.name}
                          </p>
                          <p className="text-xs uppercase tracking-[0.2em] text-charcoal/50">
                            {item.category}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="font-display text-lg text-gold">
                              {formatPrice(item.price)}
                            </span>
                            <button
                              onClick={() => addToCart(item)}
                              className="rounded-full border border-charcoal/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-charcoal"
                            >
                              Adicionar
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-4">
                    <FiCheck className="text-gold" />
                    <p className="text-sm text-charcoal/70">
                      Atendimento personalizado direto no WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="catalogo" className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-charcoal/50">
                Catalogo digital
              </p>
              <h2 className="font-display text-3xl text-charcoal">
                Escolha suas pecas favoritas
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                    activeCategory === category
                      ? "bg-charcoal text-off-white"
                      : "border border-charcoal/20 bg-white text-charcoal"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-soft opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-white/0 to-gold/10 opacity-0 transition duration-500 group-hover:opacity-100" />
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="space-y-3 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-charcoal/50">
                      {item.category}
                    </p>
                    <h3 className="font-display text-xl text-charcoal">
                      {item.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-gold">
                      {formatPrice(item.price)}
                    </span>
                    <button
                      onClick={() => addToCart(item)}
                      className="rounded-full border border-charcoal/10 bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-wide text-off-white transition hover:-translate-y-0.5"
                    >
                      Adicionar a sacola
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsCartOpen(false)}
          />
          <aside className="relative ml-auto flex h-full w-full max-w-md flex-col bg-off-white p-6 shadow-soft animate-slide-in">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-charcoal/50">
                  Sua sacola
                </p>
                <h3 className="font-display text-2xl text-charcoal">
                  Selecionados
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full border border-charcoal/10 bg-white p-2"
              >
                <FiX />
              </button>
            </div>

            <div className="mt-6 flex-1 space-y-4 overflow-auto pr-2">
              {cartItems.length === 0 && (
                <div className="rounded-2xl border border-dashed border-charcoal/20 p-6 text-center text-sm text-charcoal/60">
                  Sua sacola esta vazia. Explore o catalogo e escolha suas
                  pecas.
                </div>
              )}
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-black/5 bg-white p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          {item.name}
                        </p>
                        <p className="text-xs uppercase tracking-[0.3em] text-charcoal/50">
                          {item.category}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs uppercase tracking-wide text-charcoal/50"
                      >
                        Remover
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg text-gold">
                        {formatPrice(item.price)}
                      </span>
                      <div className="flex items-center gap-2 rounded-full border border-charcoal/10 bg-off-white px-3 py-1">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-charcoal/70"
                        >
                          <FiMinus />
                        </button>
                        <span className="text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-charcoal/70"
                        >
                          <FiPlus />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-black/5 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.3em] text-charcoal/50">
                  Total
                </span>
                <span className="font-display text-2xl text-charcoal">
                  {formatPrice(totalValue)}
                </span>
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide transition ${
                  cartItems.length
                    ? "bg-gold text-white hover:-translate-y-0.5"
                    : "cursor-not-allowed bg-charcoal/20 text-charcoal/50"
                }`}
                onClick={(event) => {
                  if (!cartItems.length) event.preventDefault();
                }}
              >
                <FiShoppingBag />
                Finalizar no WhatsApp
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
