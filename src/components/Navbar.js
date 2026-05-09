function Navbar({ cart, setIsCartOpen }) {
const totalItems = cart.reduce(
  (total, item) => total + item.quantity,
  0
);

  return (
    <div style={styles.navbar}>
        <h2>E-coomerce 🛒</h2>


    <div 
    style={styles.cart}
     onClick={() => setIsCartOpen(true)}
     >
        🛒
        <span style={styles.badge}>{totalItems}</span>
    </div>
    </div>
  );
}

const styles = {
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
        backgroundColor: "#111",
        color: "white"
    },
    title: {
        margin: 0,
    },
    cart: {
        position:"relative",
        fontSize: "22px",
    },
    badge: {
    position: "absolute",
    top: "-8px",
    right: "-10px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    fontSize: "12px",
    padding: "3px 6px",
    },
};

export default Navbar;