import { useState, useEffect } from "react";
import "./App.css";
import products from "./data/products";
import Navbar from "./components/Navbar";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

 
  const addToCart = (product) => {
    setCart((prevCart) => {
      const productInCart = prevCart.find((item) => item.id === product.id);

      if (productInCart) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });

    setMessage("✔ Producto agregado");

    setTimeout(() => {
      setMessage("");
    }, 1500);
  };

  
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

 
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };


  const isInCart = (id) => {
    return cart.some((item) => item.id === id);
  };

  const clearCart = () => {
    setCart([]);
  }

  const checkout = () => {
    alert("🎉 Compra realizada con exito");
    setCart([])
    setIsCartOpen(false);
  }
  return (
    <div className="App">
     
      <Navbar cart={cart} setIsCartOpen={setIsCartOpen} />

  
      {message && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "green",
            color: "white",
            padding: "10px 15px",
            borderRadius: "8px",
          }}
        >
          {message}
        </div>
      )}

      <h1>E-commerce Básico 🛒</h1>

      
      <h2>Productos</h2>
          <input
  type="text"
  placeholder="Buscar producto..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-input"
/>

      <div className="products-grid">
        {products.filter((product) => 
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        .map((product) => (

          <div className="product-card" key={product.id}>
            <img 
            src={product.image}
            alt={product.name}
            className="product-image"
            />
            <h3>{product.name}</h3>
            <p>${product.price}</p>


            <button
              onClick={() => addToCart(product)}
              disabled={isInCart(product.id)}
              style={{
                backgroundColor: isInCart(product.id)
                  ? "green"
                  : "#222",
                cursor: isInCart(product.id)
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {isInCart(product.id)
                ? "✔ Agregado"
                : "Agregar al carrito"}
            </button>
          </div>
        ))}
      </div>
      
     {isCartOpen && (
  <>
   
    <div
      onClick={() => setIsCartOpen(false)}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        zIndex: 999
      }}
    />

    
    <div className="cart-panel" style={{ 
      transform: isCartOpen ? "translateX(0)" : "translateX(100%)" }}
      >
      <h2>Carrito 🛒</h2>

      {cart.length === 0 ? (
        <p>Carrito vacío</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto auto",
              alignItems: "center",
              gap: "10px",
              margin: "10px auto",
              padding: "12px",
              maxWidth: "500px",
              borderBottom: "1px solid #ddd",
              flexWrap: "nowrap"
            }}
          >
            <p style={{ margin: 0 }}>
  {item.name}
</p>

              <small>
              ${item.price} x {item.quantity}
              </small>

            <div>
              <button onClick={() => decreaseQty(item.id)}>➖</button>
              <button onClick={() => increaseQty(item.id)}>➕</button>
              <button onClick={() => removeFromCart(item.id)}>🗑 Eliminar</button>
            </div>
          </div>
        ))
      )}
      
      
      <h3>
        Total: $
        {cart.reduce(
          (total, item) => total + item.price * item.quantity, 0 ).toFixed(2)}
      </h3>

      <button onClick={clearCart}>Vaciar carrito 🧹</button>

      <button onClick={checkout} 
      style={{ background: "green", marginTop: "10px" }}
      >
        Comprar ahora 💳
        </button>

         <button onClick={() => setIsCartOpen(false)}
          style={{ marginTop: "10px"}}
          >
      
        Cerrar ❌
      </button>
    </div>
  </>
)}
    <footer className="footer">
      <p>© 2026 Mi E-commerce | Desarrollado por Julián 🚀</p>
    </footer>
    </div>
  );
}

export default App;