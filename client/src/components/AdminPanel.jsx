import { useState } from "react";

function AdminPanel({
  products,
  setProducts,
  combos,
  setCombos,
  businessInfo,
  setBusinessInfo,
  pedido,
  onLogout,
}) {
  const [nuevoProducto, setNuevoProducto] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    available: true,
  });

  const [nuevoCombo, setNuevoCombo] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    available: true,
  });

  const [editandoProductoId, setEditandoProductoId] = useState(null);
  const [editandoComboId, setEditandoComboId] = useState(null);

  const manejarCambioProducto = (e) => {
    const { name, value } = e.target;
    setNuevoProducto((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const manejarCambioCombo = (e) => {
    const { name, value } = e.target;
    setNuevoCombo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const manejarCambioBusinessInfo = (e) => {
    const { name, value } = e.target;
    setBusinessInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const leerArchivoComoBase64 = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const manejarImagenProducto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    leerArchivoComoBase64(file, (base64) => {
      setNuevoProducto((prev) => ({
        ...prev,
        image: base64,
      }));
    });
  };

  const manejarImagenCombo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    leerArchivoComoBase64(file, (base64) => {
      setNuevoCombo((prev) => ({
        ...prev,
        image: base64,
      }));
    });
  };

  const guardarProducto = (e) => {
    e.preventDefault();

    if (
      !nuevoProducto.name ||
      !nuevoProducto.price ||
      !nuevoProducto.description ||
      !nuevoProducto.image
    ) {
      return;
    }

    if (editandoProductoId) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editandoProductoId
            ? { ...product, ...nuevoProducto }
            : product
        )
      );
      setEditandoProductoId(null);
    } else {
      const productoConId = {
        id: Date.now(),
        ...nuevoProducto,
      };
      setProducts((prev) => [...prev, productoConId]);
    }

    setNuevoProducto({
      name: "",
      price: "",
      description: "",
      image: "",
      available: true,
    });
  };

  const guardarCombo = (e) => {
    e.preventDefault();

    if (
      !nuevoCombo.name ||
      !nuevoCombo.description ||
      !nuevoCombo.price ||
      !nuevoCombo.image
    ) {
      return;
    }

    if (editandoComboId) {
      setCombos((prev) =>
        prev.map((combo) =>
          combo.id === editandoComboId ? { ...combo, ...nuevoCombo } : combo
        )
      );
      setEditandoComboId(null);
    } else {
      const comboConId = {
        id: Date.now(),
        ...nuevoCombo,
      };
      setCombos((prev) => [...prev, comboConId]);
    }

    setNuevoCombo({
      name: "",
      description: "",
      price: "",
      image: "",
      available: true,
    });
  };

  const editarProducto = (product) => {
    setNuevoProducto({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image,
      available: product.available,
    });
    setEditandoProductoId(product.id);
  };

  const editarCombo = (combo) => {
    setNuevoCombo({
      name: combo.name,
      description: combo.description,
      price: combo.price,
      image: combo.image,
      available: combo.available,
    });
    setEditandoComboId(combo.id);
  };

  const cancelarEdicionProducto = () => {
    setEditandoProductoId(null);
    setNuevoProducto({
      name: "",
      price: "",
      description: "",
      image: "",
      available: true,
    });
  };

  const cancelarEdicionCombo = () => {
    setEditandoComboId(null);
    setNuevoCombo({
      name: "",
      description: "",
      price: "",
      image: "",
      available: true,
    });
  };

  const eliminarProducto = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
    if (editandoProductoId === id) cancelarEdicionProducto();
  };

  const eliminarCombo = (id) => {
    setCombos((prev) => prev.filter((combo) => combo.id !== id));
    if (editandoComboId === id) cancelarEdicionCombo();
  };

  const toggleDisponibleProducto = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, available: !product.available }
          : product
      )
    );
  };

  const toggleDisponibleCombo = (id) => {
    setCombos((prev) =>
      prev.map((combo) =>
        combo.id === id ? { ...combo, available: !combo.available } : combo
      )
    );
  };

  const valorPedidoActual = pedido.reduce((total, item) => {
    return total + Number(item.price.replace("$", ""));
  }, 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f1e7",
        padding: "30px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "15px",
            marginBottom: "30px",
          }}
        >
          <h1 style={{ color: "#5a3a22", margin: 0 }}>Panel Administrador</h1>

          <button
            onClick={onLogout}
            style={{
              padding: "12px 18px",
              background: "#c0392b",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Cerrar sesión
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
            marginBottom: "30px",
          }}
        >
          <StatCard title="Productos" value={products.length} />
          <StatCard title="Combos" value={combos.length} />
          <StatCard title="Items en pedido" value={pedido.length} />
          <StatCard title="Valor pedido" value={`$${valorPedidoActual}`} />
        </div>

        <SectionCard title={editandoProductoId ? "Editar producto" : "Agregar producto"}>
          <form onSubmit={guardarProducto}>
            <div style={{ display: "grid", gap: "15px" }}>
              <input
                type="text"
                name="name"
                value={nuevoProducto.name}
                onChange={manejarCambioProducto}
                placeholder="Nombre del producto"
                style={inputStyle}
              />

              <input
                type="text"
                name="price"
                value={nuevoProducto.price}
                onChange={manejarCambioProducto}
                placeholder="Precio, ejemplo: $2500"
                style={inputStyle}
              />

              <input
                type="text"
                name="description"
                value={nuevoProducto.description}
                onChange={manejarCambioProducto}
                placeholder="Descripción"
                style={inputStyle}
              />

              <input
                type="text"
                name="image"
                value={nuevoProducto.image}
                onChange={manejarCambioProducto}
                placeholder="URL de la imagen o déjalo vacío si vas a subir archivo"
                style={inputStyle}
              />

              <input
                type="file"
                accept="image/*"
                onChange={manejarImagenProducto}
                style={inputStyle}
              />

              {nuevoProducto.image && (
                <img
                  src={nuevoProducto.image}
                  alt="Vista previa producto"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    border: "1px solid #ddd",
                  }}
                />
              )}

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button type="submit" style={saveButtonStyle}>
                  {editandoProductoId ? "Guardar cambios" : "Agregar producto"}
                </button>

                {editandoProductoId && (
                  <button
                    type="button"
                    onClick={cancelarEdicionProducto}
                    style={secondaryButtonStyle}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </form>
        </SectionCard>

        <SectionCard title="Productos actuales">
          {products.length === 0 ? (
            <p>No hay productos registrados.</p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {products.map((product) => (
                <div key={product.id} style={itemBoxStyle}>
                  <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={{
                        width: "90px",
                        height: "90px",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />

                    <div>
                      <strong style={{ color: "#5a3a22" }}>{product.name}</strong>
                      <p style={{ margin: "6px 0" }}>{product.description}</p>
                      <p style={{ margin: 0, color: "#8b5a2b" }}>{product.price}</p>
                      <p
                        style={{
                          marginTop: "8px",
                          fontWeight: "bold",
                          color: product.available ? "#27ae60" : "#c0392b",
                        }}
                      >
                        {product.available ? "Disponible" : "Agotado"}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button onClick={() => editarProducto(product)} style={editButtonStyle}>
                      Editar
                    </button>

                    <button
                      onClick={() => toggleDisponibleProducto(product.id)}
                      style={{
                        ...secondaryButtonStyle,
                        background: product.available ? "#d35400" : "#27ae60",
                      }}
                    >
                      {product.available ? "Marcar agotado" : "Marcar disponible"}
                    </button>

                    <button onClick={() => eliminarProducto(product.id)} style={deleteButtonStyle}>
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title={editandoComboId ? "Editar combo" : "Agregar combo"}>
          <form onSubmit={guardarCombo}>
            <div style={{ display: "grid", gap: "15px" }}>
              <input
                type="text"
                name="name"
                value={nuevoCombo.name}
                onChange={manejarCambioCombo}
                placeholder="Nombre del combo"
                style={inputStyle}
              />

              <input
                type="text"
                name="description"
                value={nuevoCombo.description}
                onChange={manejarCambioCombo}
                placeholder="Descripción del combo"
                style={inputStyle}
              />

              <input
                type="text"
                name="price"
                value={nuevoCombo.price}
                onChange={manejarCambioCombo}
                placeholder="Precio, ejemplo: $5000"
                style={inputStyle}
              />

              <input
                type="text"
                name="image"
                value={nuevoCombo.image}
                onChange={manejarCambioCombo}
                placeholder="URL de la imagen o déjalo vacío si vas a subir archivo"
                style={inputStyle}
              />

              <input
                type="file"
                accept="image/*"
                onChange={manejarImagenCombo}
                style={inputStyle}
              />

              {nuevoCombo.image && (
                <img
                  src={nuevoCombo.image}
                  alt="Vista previa combo"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    border: "1px solid #ddd",
                  }}
                />
              )}

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button type="submit" style={saveButtonStyle}>
                  {editandoComboId ? "Guardar cambios" : "Agregar combo"}
                </button>

                {editandoComboId && (
                  <button
                    type="button"
                    onClick={cancelarEdicionCombo}
                    style={secondaryButtonStyle}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </form>
        </SectionCard>

        <SectionCard title="Combos actuales">
          {combos.length === 0 ? (
            <p>No hay combos registrados.</p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {combos.map((combo) => (
                <div key={combo.id} style={itemBoxStyle}>
                  <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
                    <img
                      src={combo.image}
                      alt={combo.name}
                      style={{
                        width: "90px",
                        height: "90px",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />

                    <div>
                      <strong style={{ color: "#5a3a22" }}>{combo.name}</strong>
                      <p style={{ margin: "6px 0" }}>{combo.description}</p>
                      <p style={{ margin: 0, color: "#8b5a2b" }}>{combo.price}</p>
                      <p
                        style={{
                          marginTop: "8px",
                          fontWeight: "bold",
                          color: combo.available ? "#27ae60" : "#c0392b",
                        }}
                      >
                        {combo.available ? "Disponible" : "Agotado"}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button onClick={() => editarCombo(combo)} style={editButtonStyle}>
                      Editar
                    </button>

                    <button
                      onClick={() => toggleDisponibleCombo(combo.id)}
                      style={{
                        ...secondaryButtonStyle,
                        background: combo.available ? "#d35400" : "#27ae60",
                      }}
                    >
                      {combo.available ? "Marcar agotado" : "Marcar disponible"}
                    </button>

                    <button onClick={() => eliminarCombo(combo.id)} style={deleteButtonStyle}>
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title="Editar información del negocio">
          <div style={{ display: "grid", gap: "15px" }}>
            <input
              type="text"
              name="address"
              value={businessInfo.address}
              onChange={manejarCambioBusinessInfo}
              placeholder="Dirección"
              style={inputStyle}
            />

            <input
              type="text"
              name="whatsapp"
              value={businessInfo.whatsapp}
              onChange={manejarCambioBusinessInfo}
              placeholder="WhatsApp"
              style={inputStyle}
            />

            <input
              type="text"
              name="schedule"
              value={businessInfo.schedule}
              onChange={manejarCambioBusinessInfo}
              placeholder="Horario"
              style={inputStyle}
            />

            <input
              type="text"
              name="aboutTitle"
              value={businessInfo.aboutTitle}
              onChange={manejarCambioBusinessInfo}
              placeholder="Título de acerca"
              style={inputStyle}
            />

            <textarea
              name="aboutParagraph1"
              value={businessInfo.aboutParagraph1}
              onChange={manejarCambioBusinessInfo}
              placeholder="Primer párrafo"
              style={textareaStyle}
            />

            <textarea
              name="aboutParagraph2"
              value={businessInfo.aboutParagraph2}
              onChange={manejarCambioBusinessInfo}
              placeholder="Segundo párrafo"
              style={textareaStyle}
            />

            <textarea
              name="aboutParagraph3"
              value={businessInfo.aboutParagraph3}
              onChange={manejarCambioBusinessInfo}
              placeholder="Tercer párrafo"
              style={textareaStyle}
            />

            <p style={{ margin: 0, color: "#666" }}>
              Los cambios se guardan automáticamente.
            </p>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function SectionCard({ title, children }) {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "14px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        marginBottom: "30px",
      }}
    >
      <h2 style={{ color: "#5a3a22", marginTop: 0 }}>{title}</h2>
      {children}
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "14px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#8b5a2b",
          fontWeight: "bold",
          fontSize: "14px",
        }}
      >
        {title}
      </p>
      <h2 style={{ margin: "10px 0 0 0", color: "#5a3a22" }}>{value}</h2>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
};

const textareaStyle = {
  width: "100%",
  minHeight: "100px",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
  resize: "vertical",
  fontFamily: "Arial, sans-serif",
};

const saveButtonStyle = {
  padding: "12px",
  background: "#5a3a22",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const secondaryButtonStyle = {
  padding: "12px",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const editButtonStyle = {
  padding: "10px 14px",
  background: "#2980b9",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const deleteButtonStyle = {
  padding: "10px 14px",
  background: "#c0392b",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const itemBoxStyle = {
  border: "1px solid #eee",
  borderRadius: "10px",
  padding: "15px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "15px",
  flexWrap: "wrap",
};

export default AdminPanel;