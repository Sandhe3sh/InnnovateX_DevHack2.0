import React, { useState, useEffect, useCallback } from "react";

const DispenserControl = () => {
  const [dispensers, setDispensers] = useState([]);
  const [stock, setStock] = useState([]);
  const [status, setStatus] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState({});
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [selectedQuantities, setSelectedQuantities] = useState({});

  // Mock API service to simulate backend calls with persistent stock data
  const mockApi = (() => {
    let mockStock = [
      { id: 1, name: 'Kothumai (Wheat)', quantity: 25 },
      { id: 2, name: 'Sakkarai (Sugar)', quantity: 50 },
      { id: 3, name: 'Paruppu (Lentils)', quantity: 10 },
      { id: 4, name: 'Ravai (Semolina)', quantity: 30 },
      { id: 5, name: 'Rice', quantity: 100 },
      { id: 6, name: 'Oil', quantity: 15 }
    ];

    return {
      getAllDispensers: async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
          data: [
            { id: 1, location: "Main Hall" },
            { id: 2, location: "Store Room" },
          ],
        };
      },
      getDispenserStatus: async (dispenserId) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const statuses = ["operational", "offline", "out_of_service"];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        return { data: { status: randomStatus } };
      },
      dispenseItem: async (dispenserId, stockId, quantity) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const itemIndex = mockStock.findIndex(item => item.id === stockId);
        if (itemIndex !== -1) {
          if (mockStock[itemIndex].quantity >= quantity) {
            mockStock[itemIndex].quantity -= quantity;
            console.log(`Dispensing ${quantity} of stock ID ${stockId} from dispenser ID ${dispenserId}`);
            return { 
              data: { 
                message: "Dispense successful",
                updatedStock: [...mockStock]
              } 
            };
          } else {
            throw new Error("Insufficient stock");
          }
        }
        throw new Error("Item not found");
      },
      getAllStock: async () => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return { data: [...mockStock] }; // Return a copy to avoid direct state mutation
      },
    };
  })();

  // Fetch dispensers with error handling
  const fetchDispensers = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, dispensers: true }));
      const res = await mockApi.getAllDispensers();
      setDispensers(res.data);
      setMessage("Dispensers loaded successfully");
    } catch (err) {
      console.error(err);
      setMessage("Error fetching dispensers from database");
    } finally {
      setLoading(prev => ({ ...prev, dispensers: false }));
    }
  }, []);

  // Fetch stock with error handling
  const fetchStock = useCallback(async () => {
    try {
      setLoading(prev => ({ ...prev, stock: true }));
      const res = await mockApi.getAllStock();
      setStock(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching stock from database");
    } finally {
      setLoading(prev => ({ ...prev, stock: false }));
    }
  }, []);

  // Check status of a single dispenser
  const checkStatus = async (dispenserId) => {
    setLoading(prev => ({ ...prev, [`status_${dispenserId}`]: true }));
    try {
      const res = await mockApi.getDispenserStatus(dispenserId);
      setStatus(prev => ({ ...prev, [dispenserId]: res.data }));
      setMessage(`Status updated for dispenser ${dispenserId}`);
    } catch (err) {
      console.error(err);
      setStatus(prev => ({ ...prev, [dispenserId]: "Connection Error" }));
      setMessage(`Error checking status for dispenser ${dispenserId}`);
    } finally {
      setLoading(prev => ({ ...prev, [`status_${dispenserId}`]: false }));
    }
  };

  // Check all dispenser statuses
  const checkAllStatuses = async () => {
    setMessage("Checking all dispenser statuses...");
    for (const dispenser of dispensers) {
      await checkStatus(dispenser.id);
    }
    setMessage("All statuses updated");
  };

  // Handle quantity change
  const handleQuantityChange = (dispenserId, stockId, quantity) => {
    setSelectedQuantities(prev => ({
      ...prev,
      [`${dispenserId}_${stockId}`]: quantity
    }));
  };

  // Dispense an item with custom quantity
  const handleDispense = async (dispenserId, stockId, quantity = null) => {
    const actualQuantity = quantity || selectedQuantities[`${dispenserId}_${stockId}`] || 1;
    const stockItem = stock.find(s => s.id === stockId);

    if (!stockItem) {
      setMessage("Stock item not found");
      return;
    }

    if (stockItem.quantity < actualQuantity) {
      setMessage(`Insufficient stock! Only ${stockItem.quantity} available`);
      return;
    }

    setLoading(prev => ({ ...prev, [`dispense_${dispenserId}_${stockId}`]: true }));

    try {
      const response = await mockApi.dispenseItem(dispenserId, stockId, actualQuantity);
      
      // Immediately update the local stock state to reflect the change
      setStock(prevStock => 
        prevStock.map(item => 
          item.id === stockId 
            ? { ...item, quantity: item.quantity - actualQuantity }
            : item
        )
      );
      
      await checkStatus(dispenserId);
      
      setMessage(`Successfully dispensed ${actualQuantity} ${stockItem.name} from dispenser ${dispenserId}`);
      
      // Reset quantity selection
      setSelectedQuantities(prev => ({
        ...prev,
        [`${dispenserId}_${stockId}`]: 1
      }));
      
    } catch (err) {
      console.error(err);
      setMessage(`Error dispensing item: ${err.message || 'Unknown error'}`);
      // Refresh stock from server in case of error to ensure consistency
      await fetchStock();
    } finally {
      setLoading(prev => ({ ...prev, [`dispense_${dispenserId}_${stockId}`]: false }));
    }
  };

  // Auto-refresh functionality
  useEffect(() => {
    let interval;
    if (autoRefresh && dispensers.length > 0) {
      interval = setInterval(() => {
        checkAllStatuses();
        fetchStock();
      }, 15000); // Refresh every 15 seconds
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh, dispensers, checkAllStatuses, fetchStock]);

  // Initial data fetch
  useEffect(() => {
    fetchDispensers();
    fetchStock();
  }, [fetchDispensers, fetchStock]);

  // Clear message after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const getStatusColor = (statusData) => {
    if (typeof statusData === 'string') {
      return statusData.includes('Error') ? '#ff4444' : '#888';
    }
    return statusData?.status === 'operational' ? '#00cc44' : '#ff4444';
  };

  return (
    <div style={{ 
      padding: "2rem", 
      fontFamily: "Arial, sans-serif",
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#f8f9fa"
    }}>
      <div style={{ 
        backgroundColor: "white", 
        padding: "2rem", 
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "2rem"
        }}>
          <h2 style={{ margin: 0, color: "#333" }}>Smart Dispenser Control System</h2>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
              />
              Auto-refresh (15s)
            </label>
            <button
              onClick={checkAllStatuses}
              disabled={loading.dispensers}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: loading.dispensers ? "not-allowed" : "pointer",
                opacity: loading.dispensers ? 0.6 : 1
              }}
            >
              {loading.dispensers ? "Loading..." : "Refresh All"}
            </button>
          </div>
        </div>

        {message && (
          <div style={{ 
            padding: "1rem", 
            marginBottom: "1rem",
            backgroundColor: message.includes('Error') || message.includes('error') ? "#fee" : "#efe",
            color: message.includes('Error') || message.includes('error') ? "#c33" : "#363",
            borderRadius: "6px",
            border: `1px solid ${message.includes('Error') || message.includes('error') ? "#fcc" : "#cfc"}`
          }}>
            {message}
          </div>
        )}

        {loading.dispensers ? (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p>Loading dispensers from database...</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "1.5rem" }}>
            {dispensers.map((dispenser) => (
              <div
                key={dispenser.id}
                style={{
                  border: "2px solid #e9ecef",
                  padding: "1.5rem",
                  borderRadius: "12px",
                  backgroundColor: "#fefefe"
                }}
              >
                <div style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center",
                  marginBottom: "1rem"
                }}>
                  <div>
                    <h3 style={{ margin: "0 0 0.5rem 0", color: "#333" }}>
                      Dispenser #{dispenser.id}
                    </h3>
                    <p style={{ margin: 0, color: "#666" }}>
                      📍 Location: {dispenser.location}
                    </p>
                  </div>
                  
                  <div style={{ textAlign: "right" }}>
                    <div style={{ 
                      color: getStatusColor(status[dispenser.id]),
                      fontWeight: "bold",
                      marginBottom: "0.5rem"
                    }}>
                      Status: {status[dispenser.id]?.status || status[dispenser.id] || "Unknown"}
                    </div>
                    <button
                      onClick={() => checkStatus(dispenser.id)}
                      disabled={loading[`status_${dispenser.id}`]}
                      style={{
                        padding: "0.5rem 1rem",
                        backgroundColor: "#28a745",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: loading[`status_${dispenser.id}`] ? "not-allowed" : "pointer",
                        opacity: loading[`status_${dispenser.id}`] ? 0.6 : 1
                      }}
                    >
                      {loading[`status_${dispenser.id}`] ? "Checking..." : "Check Status"}
                    </button>
                  </div>
                </div>

                <div style={{ marginTop: "1.5rem" }}>
                  <h4 style={{ margin: "0 0 1rem 0", color: "#333" }}>Available Stock:</h4>
                  {loading.stock ? (
                    <p>Loading stock from database...</p>
                  ) : (
                    <div style={{ display: "grid", gap: "1rem" }}>
                      {stock.map((item) => (
                        <div 
                          key={item.id} 
                          style={{ 
                            display: "flex", 
                            alignItems: "center", 
                            justifyContent: "space-between",
                            padding: "1rem",
                            backgroundColor: "#f8f9fa",
                            borderRadius: "8px"
                          }}
                        >
                          <div>
                            <strong>{item.name}</strong>
                            <span style={{ 
                              marginLeft: "1rem",
                              color: item.quantity < 10 ? "#dc3545" : "#666"
                            }}>
                              (Available: {item.quantity})
                            </span>
                          </div>
                          
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <label>Qty:</label>
                            <input
                              type="number"
                              min="1"
                              max={item.quantity}
                              value={selectedQuantities[`${dispenser.id}_${item.id}`] || 1}
                              onChange={(e) => handleQuantityChange(dispenser.id, item.id, parseInt(e.target.value) || 1)}
                              style={{
                                width: "60px",
                                padding: "0.25rem",
                                border: "1px solid #ccc",
                                borderRadius: "4px"
                              }}
                            />
                            
                            <button
                              onClick={() => handleDispense(dispenser.id, item.id)}
                              disabled={loading[`dispense_${dispenser.id}_${item.id}`] || item.quantity <= 0}
                              style={{
                                padding: "0.5rem 1rem",
                                backgroundColor: item.quantity <= 0 ? "#6c757d" : "#dc3545",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: (loading[`dispense_${dispenser.id}_${item.id}`] || item.quantity <= 0) ? "not-allowed" : "pointer",
                                opacity: (loading[`dispense_${dispenser.id}_${item.id}`] || item.quantity <= 0) ? 0.6 : 1
                              }}
                            >
                              {loading[`dispense_${dispenser.id}_${item.id}`] 
                                ? "Dispensing..." 
                                : item.quantity <= 0 
                                  ? "Out of Stock"
                                  : "Dispense"}
                            </button>
                            
                            <button
                              onClick={() => handleDispense(dispenser.id, item.id, 1)}
                              disabled={loading[`dispense_${dispenser.id}_${item.id}`] || item.quantity <= 0}
                              style={{
                                padding: "0.5rem",
                                backgroundColor: "#17a2b8",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                cursor: (loading[`dispense_${dispenser.id}_${item.id}`] || item.quantity <= 0) ? "not-allowed" : "pointer",
                                opacity: (loading[`dispense_${dispenser.id}_${item.id}`] || item.quantity <= 0) ? 0.6 : 1
                              }}
                            >
                              Quick +1
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {dispensers.length === 0 && !loading.dispensers && (
          <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
            <p>No dispensers found in database. Please check your connection and try again.</p>
            <button
              onClick={fetchDispensers}
              style={{
                padding: "0.5rem 1rem",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DispenserControl;