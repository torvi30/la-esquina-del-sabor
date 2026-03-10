import { useEffect, useRef, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import Login from "./components/Login.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import { products as initialProducts } from "./data/products";
import { combos as initialCombos } from "./data/combos";
import Navbar from "./navbar";
import logo from "./assets/logo.png";

function App() {
  const [pedido, setPedido] = useState(() => {
    const guardado = localStorage.getItem("pedido");
    return guardado ? JSON.parse(guardado) : [];
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [notificacion, setNotificacion] = useState("");

  const [products, setProducts] = useState(() => {
    const guardado = localStorage.getItem("products");
    return guardado ? JSON.parse(guardado) : initialProducts;
  });

  const [combos, setCombos] = useState(() => {
    const guardado = localStorage.getItem("combos");
    return guardado ? JSON.parse(guardado) : initialCombos;
  });

  const [businessInfo, setBusinessInfo] = useState(() => {
    const guardado = localStorage.getItem("businessInfo");
    return guardado
      ? JSON.parse(guardado)
      : {
          address: "Cra. 33 # 23-51, Marinilla, Antioquia",
          whatsapp: "3000000000",
          schedule: "Abierto todos los días",
          openHour: "06:00",
          closeHour: "20:00",
          aboutTitle: "Sobre La Esquina del Sabor",
          aboutParagraph1:
            "La Esquina del Sabor es una panadería tradicional ubicada en Marinilla, Antioquia, dedicada a ofrecer productos frescos, deliciosos y preparados con ese sabor casero que tanto gusta.",
          aboutParagraph2:
            "Aquí encontrarás buñuelos, panes, hojaldres, croissants y muchas más opciones perfectas para el desayuno, la media tarde o cualquier antojo del día.",
          aboutParagraph3:
            "Nuestro compromiso es brindar calidad, atención cercana y productos recién horneados para que cada visita sea una experiencia deliciosa.",
        };
  });

  const logoPressTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem("pedido", JSON.stringify(pedido));
  }, [pedido]);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("combos", JSON.stringify(combos));
  }, [combos]);

  useEffect(() => {
    localStorage.setItem("businessInfo", JSON.stringify(businessInfo));
  }, [businessInfo]);

  const agregarAlPedido = (item) => {
    if (!item.available) return;

    setPedido((prev) => [...prev, item]);
    setNotificacion(`${item.name} agregado al pedido`);

    setTimeout(() => {
      setNotificacion("");
    }, 1800);
  };

  const quitarDelPedido = (id) => {
    const index = pedido.findIndex((p) => p.id === id);
    if (index === -1) return;

    const copia = [...pedido];
    copia.splice(index, 1);
    setPedido(copia);
  };

  const vaciarPedido = () => {
    setPedido([]);
  };

  const agruparPedido = () => {
    const mapa = {};

    pedido.forEach((item) => {
      if (mapa[item.id]) {
        mapa[item.id].cantidad += 1;
      } else {
        mapa[item.id] = { ...item, cantidad: 1 };
      }
    });

    return Object.values(mapa);
  };

  const calcularTotal = () => {
    return pedido.reduce((total, item) => {
      const precio = Number(String(item.price).replace("$", ""));
      return total + precio;
    }, 0);
  };

  const normalizarNumeroWhatsApp = (numero) => {
    const soloNumeros = String(numero).replace(/\D/g, "");
    if (soloNumeros.startsWith("57")) return soloNumeros;
    return `57${soloNumeros}`;
  };

  const convertirHoraAMinutos = (hora) => {
    const [h, m] = String(hora).split(":").map(Number);
    return h * 60 + m;
  };

  const ahora = new Date();
  const minutosActuales = ahora.getHours() * 60 + ahora.getMinutes();
  const apertura = convertirHoraAMinutos(businessInfo.openHour || "06:00");
  const cierre = convertirHoraAMinutos(businessInfo.closeHour || "20:00");
  const negocioAbierto = minutosActuales >= apertura && minutosActuales < cierre;

  const generarMensajeWhatsApp = () => {
    if (pedido.length === 0) {
      return "Hola, quiero hacer un pedido.";
    }

    const resumen = agruparPedido()
      .map(
        (item, i) =>
          `${i + 1}. ${item.name} x${item.cantidad} - $${
            Number(String(item.price).replace("$", "")) * item.cantidad
          }`
      )
      .join("%0A");

    const estadoMsg = negocioAbierto
      ? "Pedido realizado dentro del horario."
      : "Pedido realizado fuera del horario. Responderemos en horario de atención.";

    return `Hola, quiero hacer este pedido:%0A${resumen}%0A%0ATotal aproximado: $${calcularTotal()}%0A%0A${estadoMsg}`;
  };

  const iniciarTemporizadorLogo = () => {
    limpiarTemporizadorLogo();
    logoPressTimer.current = setTimeout(() => {
      setMostrarLogin(true);
    }, 2000);
  };

  const limpiarTemporizadorLogo = () => {
    if (logoPressTimer.current) {
      clearTimeout(logoPressTimer.current);
      logoPressTimer.current = null;
    }
  };

  const pedidoAgrupado = agruparPedido();
  const whatsappLink = `https://wa.me/${normalizarNumeroWhatsApp(
    businessInfo.whatsapp
  )}?text=${generarMensajeWhatsApp()}`;

  if (isAdmin) {
    return (
      <AdminPanel
        products={products}
        setProducts={setProducts}
        combos={combos}
        setCombos={setCombos}
        businessInfo={businessInfo}
        setBusinessInfo={setBusinessInfo}
        pedido={pedido}
        onLogout={() => {
          setIsAdmin(false);
          setMostrarLogin(false);
        }}
      />
    );
  }

  if (mostrarLogin) {
    return (
      <Login
        onLogin={() => setIsAdmin(true)}
        onBack={() => setMostrarLogin(false)}
      />
    );
  }

  return (
    <div className="app-shell">
      <Navbar
        cantidadPedido={pedido.length}
        onOpenCart={() => setMostrarCarrito(true)}
      />

      {notificacion && (
        <div className="toast-notification">✅ {notificacion}</div>
      )}

      <main
        id="inicio"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px 20px 80px",
        }}
      >
        <section
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,241,231,0.92))",
            border: "1px solid rgba(139, 90, 43, 0.12)",
            boxShadow: "0 10px 35px rgba(90, 58, 34, 0.10)",
            borderRadius: "28px",
            padding: "50px 25px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at top right, rgba(212,175,55,0.10), transparent 30%), radial-gradient(circle at bottom left, rgba(139,90,43,0.08), transparent 25%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            <img
              src={logo}
              alt="La Esquina del Sabor"
              onPointerDown={iniciarTemporizadorLogo}
              onPointerUp={limpiarTemporizadorLogo}
              onPointerLeave={limpiarTemporizadorLogo}
              onPointerCancel={limpiarTemporizadorLogo}
              style={{
                width: "210px",
                marginBottom: "20px",
                cursor: "pointer",
                userSelect: "none",
                WebkitUserDrag: "none",
                touchAction: "none",
                filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.12))",
              }}
            />

            <h1
              style={{
                color: "#5a3a22",
                fontSize: "48px",
                marginBottom: "10px",
              }}
            >
              La Esquina del Sabor
            </h1>

            <p
              style={{
                color: "#8b5a2b",
                fontSize: "22px",
                marginBottom: "12px",
                fontWeight: "600",
              }}
            >
              Panadería y pastelería en Marinilla
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: negocioAbierto ? "#eafaf1" : "#fdecea",
                color: negocioAbierto ? "#1e8449" : "#c0392b",
                border: `1px solid ${negocioAbierto ? "#b8e6c8" : "#f3b2aa"}`,
                padding: "10px 16px",
                borderRadius: "999px",
                fontWeight: "bold",
                marginBottom: "18px",
              }}
            >
              {negocioAbierto ? "🟢 Abierto ahora" : "🔴 Cerrado ahora"}
            </div>

            <p
              style={{
                maxWidth: "720px",
                margin: "0 auto",
                color: "#4c3a2c",
                fontSize: "18px",
                lineHeight: "1.7",
              }}
            >
              Pan fresco, buñuelos, hojaldres, croissants y sabor casero todos
              los días. Una experiencia cálida, tradicional y deliciosa para
              compartir en cualquier momento.
            </p>

            <p
              style={{
                marginTop: "12px",
                color: "#6b4e35",
                fontWeight: "600",
              }}
            >
              Horario de atención: {businessInfo.openHour} - {businessInfo.closeHour}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "15px",
                flexWrap: "wrap",
                marginTop: "28px",
              }}
            >
              <a href="#productos" className="hero-btn hero-btn-primary">
                Ver productos
              </a>

              <button
                onClick={() => setMostrarCarrito(true)}
                className="hero-btn hero-btn-secondary"
              >
                Ver pedido
              </button>
            </div>
          </div>
        </section>

        <section style={{ marginTop: "65px" }}>
          <h2 id="productos" className="section-title">
            Nuestros productos
          </h2>

          <div className="cards-grid">
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  opacity: product.available ? 1 : 0.65,
                  filter: product.available ? "none" : "grayscale(25%)",
                }}
              >
                <ProductCard
                  {...product}
                  onAdd={() => agregarAlPedido(product)}
                />
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginTop: "70px" }}>
          <h2 id="combos" className="section-title">
            Combos del día
          </h2>

          <div className="cards-grid">
            {combos.map((combo) => (
              <div
                key={combo.id}
                className="combo-card"
                style={{
                  opacity: combo.available ? 1 : 0.65,
                  filter: combo.available ? "none" : "grayscale(25%)",
                }}
              >
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="combo-card-image"
                />

                <h3 style={{ color: "#5a3a22", marginBottom: "8px" }}>
                  {combo.name}
                </h3>

                <p style={{ color: "#5f5f5f", minHeight: "48px" }}>
                  {combo.description}
                </p>

                <strong
                  style={{
                    color: "#8B5A2B",
                    fontSize: "18px",
                    display: "block",
                    marginBottom: "14px",
                  }}
                >
                  {combo.price}
                </strong>

                {combo.available ? (
                  <button
                    onClick={() => agregarAlPedido(combo)}
                    className="combo-add-btn"
                  >
                    Agregar
                  </button>
                ) : (
                  <button
                    className="combo-add-btn"
                    style={{
                      background: "#9e9e9e",
                      cursor: "not-allowed",
                    }}
                    disabled
                  >
                    Agotado
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" style={{ marginTop: "80px" }}>
          <div className="info-box">
            <h2 className="section-title" style={{ marginTop: 0 }}>
              Contacto
            </h2>

            <div className="contact-grid">
              <div className="contact-chip">
                <h3>📍 Ubicación</h3>
                <p>{businessInfo.address}</p>
              </div>

              <div className="contact-chip">
                <h3>📞 WhatsApp</h3>
                <p>{businessInfo.whatsapp}</p>
              </div>

              <div className="contact-chip">
                <h3>🕒 Horario</h3>
                <p>
                  {businessInfo.schedule}
                  <br />
                  {businessInfo.openHour} - {businessInfo.closeHour}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="acerca" style={{ marginTop: "80px" }}>
          <div className="info-box">
            <h2 className="section-title" style={{ marginTop: 0 }}>
              {businessInfo.aboutTitle}
            </h2>

            <div
              style={{
                display: "flex",
                gap: "30px",
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <img
                src={logo}
                alt="Logo La Esquina del Sabor"
                style={{
                  width: "100%",
                  maxWidth: "250px",
                  borderRadius: "18px",
                  boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
                }}
              />

              <div
                style={{
                  maxWidth: "520px",
                  textAlign: "left",
                  color: "#4e443c",
                  lineHeight: "1.8",
                  fontSize: "17px",
                }}
              >
                <p>{businessInfo.aboutParagraph1}</p>
                <p>{businessInfo.aboutParagraph2}</p>
                <p>{businessInfo.aboutParagraph3}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {mostrarCarrito && (
        <>
          <div
            onClick={() => setMostrarCarrito(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.10)",
              backdropFilter: "blur(2px)",
              zIndex: 2500,
            }}
          />

          <aside className="cart-panel">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "18px",
              }}
            >
              <h2 style={{ color: "#5a3a22", margin: 0 }}>Mi pedido</h2>

              <button
                onClick={() => setMostrarCarrito(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "26px",
                  cursor: "pointer",
                  color: "#5a3a22",
                }}
              >
                ×
              </button>
            </div>

            {!negocioAbierto && (
              <div
                style={{
                  background: "#fdecea",
                  color: "#c0392b",
                  border: "1px solid #f3b2aa",
                  borderRadius: "12px",
                  padding: "12px",
                  marginBottom: "15px",
                  fontWeight: "bold",
                }}
              >
                Negocio cerrado. Responderemos en horario de atención.
              </div>
            )}

            {pedido.length === 0 ? (
              <p style={{ color: "#666" }}>No hay productos en el pedido.</p>
            ) : (
              <>
                <div style={{ flex: 1, overflowY: "auto" }}>
                  {pedidoAgrupado.map((item) => (
                    <div key={item.id} className="cart-item">
                      <strong>
                        {item.name} x{item.cantidad}
                      </strong>

                      <p style={{ margin: "6px 0", color: "#666" }}>
                        $
                        {Number(String(item.price).replace("$", "")) * item.cantidad}
                      </p>

                      <button
                        onClick={() => quitarDelPedido(item.id)}
                        className="remove-btn"
                      >
                        Quitar
                      </button>
                    </div>
                  ))}
                </div>

                <h3 style={{ color: "#5a3a22" }}>
                  Total: ${calcularTotal()}
                </h3>

                <button onClick={vaciarPedido} className="empty-btn">
                  Vaciar pedido
                </button>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="whatsapp-order-btn"
                >
                  Enviar pedido por WhatsApp
                </a>
              </>
            )}
          </aside>
        </>
      )}

      <button
        onClick={() => setMostrarCarrito(true)}
        className="floating-cart-btn"
        title="Abrir pedido"
      >
        🛒
        {pedido.length > 0 && <span className="cart-badge">{pedido.length}</span>}
      </button>
    </div>
  );
}

export default App;