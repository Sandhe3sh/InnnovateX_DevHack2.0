  // import React, { useState, useEffect } from 'react';
  // import { logTransaction } from '../service/api';

  // const Home = () => {
  //   const [quantities, setQuantities] = useState({});
  //   const [totalAmount, setTotalAmount] = useState(0);

  //   const stockItems = [
  //     { id: 1, name: 'Kothumai (Wheat)', price: 30, unit: 'kg' },
  //     { id: 2, name: 'Sakkarai (Sugar)', price: 40, unit: 'kg' },
  //     { id: 3, name: 'Paruppu (Lentils)', price: 120, unit: 'kg' },
  //     { id: 4, name: 'Ravai (Semolina)', price: 35, unit: 'kg' },
  //     { id: 5, name: 'Rice (rice)', price: 50, unit: 'kg' },
  //     { id: 6, name: 'Oil (oil)', price: 150, unit: 'litre' }
  //   ];

  //   useEffect(() => {
  //     let total = 0;
  //     stockItems.forEach(item => {
  //       const quantity = parseFloat(quantities[item.id]) || 0;
  //       total += quantity * item.price;
  //     });
  //     setTotalAmount(total);
  //   }, [quantities]);

  //   const handleQuantityChange = (id, value) => {
  //     setQuantities(prev => ({
  //       ...prev,
  //       [id]: value
  //     }));
  //   };

  //   const handlePurchase = async () => {
  //     if (totalAmount <= 0) {
  //       alert("Enter quantity first");
  //       return;
  //     }

  //     const confirmPurchase = window.confirm(`Confirm purchase of ₹${totalAmount.toFixed(2)}?`);
  //     if (!confirmPurchase) return;

  //     try {
  //       // Prepare payload for backend
  //       const payload = {
  //         userId: 1, // Replace with dynamic user ID in real app
  //         stockItems: stockItems
  //           .map(item => ({
  //             stockId: item.id,
  //             quantity: parseFloat(quantities[item.id]) || 0
  //           }))
  //           .filter(x => x.quantity > 0)
  //       };

  //       await logTransaction(payload);

  //       alert("Purchase successful!");
  //       setQuantities({});
  //       setTotalAmount(0);
  //     } catch (err) {
  //       console.error(err);
  //       alert("Failed to process purchase.");
  //     }
  //   };

  //   return (
  //     <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
  //       <h1>Ration Stocklist</h1>
  //       {stockItems.map(item => (
  //         <div
  //           key={item.id}
  //           style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", alignItems: "center" }}
  //         >
  //           <div>{item.name} ({item.unit}) - ₹{item.price}</div>
  //           <input
  //             type="number"
  //             min="0"
  //             step="0.1"
  //             value={quantities[item.id] || ''}
  //             onChange={e => handleQuantityChange(item.id, e.target.value)}
  //             style={{ width: "5rem", padding: "0.25rem" }}
  //           />
  //         </div>
  //       ))}
  //       <h2>Total: ₹{totalAmount.toFixed(2)}</h2>
  //       <button
  //         onClick={handlePurchase}
  //         style={{
  //           padding: "0.5rem 1rem",
  //           backgroundColor: "#2563EB",
  //           color: "#fff",
  //           border: "none",
  //           borderRadius: "4px",
  //           cursor: "pointer"
  //         }}
  //       >
  //         Purchase
  //       </button>
  //     </div>
  //   );
  // };

  // export default Home;


  import React, { useState, useEffect } from 'react';
  import { logTransaction } from '../service/api';

  const Home = () => {
    const [quantities, setQuantities] = useState({});
    const [totalAmount, setTotalAmount] = useState(0);

    const stockItems = [
      { id: 1, name: 'Kothumai (Wheat)', price: 30, unit: 'kg' },
      { id: 2, name: 'Sakkarai (Sugar)', price: 40, unit: 'kg' },
      { id: 3, name: 'Paruppu (Lentils)', price: 45, unit: 'kg' },
      { id: 4, name: 'Ravai (Semolina)', price: 35, unit: 'kg' },
      { id: 5, name: 'Rice ', price: 0, unit: 'kg' },
      { id: 6, name: 'Oil', price: 50, unit: '1 pkt' }
    ];

    useEffect(() => {
      let total = 0;
      stockItems.forEach(item => {
        const quantity = parseFloat(quantities[item.id]) || 0;
        total += quantity * item.price;
      });
      setTotalAmount(total);
    }, [quantities]);

    const handleQuantityChange = (id, value) => {
      setQuantities(prev => ({
        ...prev,
        [id]: value
      }));
    };

    const handlePurchase = async () => {
      if (totalAmount <= 0) {
        alert("Enter quantity first");
        return;
      }

      const confirmPurchase = window.confirm(`Confirm purchase of ₹${totalAmount.toFixed(2)}?`);
      if (!confirmPurchase) return;

      try {
        // Prepare payload for backend
        const payload = {
          userId: 1, // Replace with dynamic user ID in real app
          stockItems: stockItems
            .map(item => ({
              stockId: item.id,
              quantity: parseFloat(quantities[item.id]) || 0
            }))
            .filter(x => x.quantity > 0)
        };

        await logTransaction(payload);

        alert("Purchase successful!");
        setQuantities({});
        setTotalAmount(0);
      } catch (err) {
        console.error(err);
        alert("Failed to process purchase.");
      }
    };

    return (
      <div style={{ 
        padding: "3rem", 
        maxWidth: "700px", 
        margin: "0 auto",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(15px)",
          borderRadius: "2rem",
          padding: "2.5rem",
          boxShadow: "0 25px 50px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.3)",
          border: "1px solid rgba(255,255,255,0.2)"
        }}>
          <h1 style={{
            textAlign: "center",
            fontSize: "3rem",
            fontWeight: "800",
            marginBottom: "2.5rem",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "none",
            letterSpacing: "-0.02em"
          }}>
            🛒 Ration Stocklist
          </h1>

          <div style={{ marginBottom: "2rem" }}>
            {stockItems.map(item => (
              <div
                key={item.id}
                style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  marginBottom: "1.5rem", 
                  alignItems: "center",
                  padding: "1.5rem",
                  background: "linear-gradient(145deg, #ffffff, #f8fafc)",
                  borderRadius: "1.25rem",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
                  border: "1px solid rgba(226, 232, 240, 0.8)",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: "translateY(0)"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.6)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)";
                }}
              >
                <div style={{
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  color: "#2d3748",
                  flex: "1"
                }}>
                  {item.name} ({item.unit}) - <span style={{
                    color: "#38a169",
                    fontWeight: "700"
                  }}>₹{item.price}</span>
                </div>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={quantities[item.id] || ''}
                  onChange={e => handleQuantityChange(item.id, e.target.value)}
                  style={{ 
                    width: "6rem", 
                    padding: "0.75rem",
                    fontSize: "1rem",
                    fontWeight: "600",
                    textAlign: "center",
                    border: "2px solid #e2e8f0",
                    borderRadius: "0.75rem",
                    background: "linear-gradient(145deg, #ffffff, #f1f5f9)",
                    transition: "all 0.2s ease",
                    outline: "none",
                    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.06)"
                  }}
                  onFocus={e => {
                    e.target.style.borderColor = "#667eea";
                    e.target.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.15), inset 0 2px 4px rgba(0,0,0,0.06)";
                    e.target.style.transform = "scale(1.02)";
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = "#e2e8f0";
                    e.target.style.boxShadow = "inset 0 2px 4px rgba(0,0,0,0.06)";
                    e.target.style.transform = "scale(1)";
                  }}
                />
              </div>
            ))}
          </div>

          <div style={{
            background: "linear-gradient(135deg, #f0f9ff, #e0f2fe)",
            borderRadius: "1.5rem",
            padding: "2rem",
            marginBottom: "2rem",
            border: "1px solid rgba(56, 189, 248, 0.2)",
            boxShadow: "0 8px 25px rgba(56, 189, 248, 0.1)"
          }}>
            <h2 style={{
              fontSize: "2.5rem",
              fontWeight: "800",
              margin: "0",
              textAlign: "center",
              color: "#1e293b"
            }}>
              Total: <span style={{
                background: "linear-gradient(135deg, #059669, #10b981)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "3rem"
              }}>₹{totalAmount.toFixed(2)}</span>
            </h2>
          </div>

          <button
            onClick={handlePurchase}
            style={{
              width: "100%",
              padding: "1.5rem 2rem",
              backgroundColor: "#2563EB",
              background: "linear-gradient(135deg, #2563EB, #3b82f6)",
              color: "#fff",
              border: "none",
              borderRadius: "1.25rem",
              cursor: "pointer",
              fontSize: "1.3rem",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              boxShadow: "0 10px 30px rgba(37, 99, 235, 0.3), 0 4px 8px rgba(37, 99, 235, 0.2)",
              transform: "translateY(0)"
            }}
            onMouseEnter={e => {
              e.target.style.transform = "translateY(-3px) scale(1.02)";
              e.target.style.boxShadow = "0 15px 40px rgba(37, 99, 235, 0.4), 0 8px 16px rgba(37, 99, 235, 0.3)";
              e.target.style.background = "linear-gradient(135deg, #1d4ed8, #2563EB)";
            }}
            onMouseLeave={e => {
              e.target.style.transform = "translateY(0) scale(1)";
              e.target.style.boxShadow = "0 10px 30px rgba(37, 99, 235, 0.3), 0 4px 8px rgba(37, 99, 235, 0.2)";
              e.target.style.background = "linear-gradient(135deg, #2563EB, #3b82f6)";
            }}
            onMouseDown={e => {
              e.target.style.transform = "translateY(-1px) scale(1.01)";
            }}
            onMouseUp={e => {
              e.target.style.transform = "translateY(-3px) scale(1.02)";
            }}
          >
            🛍️ Purchase Now
          </button>
        </div>
      </div>
    );
  };

  export default Home;