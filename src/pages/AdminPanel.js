// // import React from "react";
// // import Navbar from "../components/Navbar";
// // import UserForm from "../components/UserForm";
// // import TransactionTable from "../components/TransactionTable";

// // const AdminPanel = () => (
// //   <div>
// //     <Navbar />
// //     <h1>Admin Panel</h1>
// //     <UserForm onAdd={() => window.location.reload()} />
// //     <TransactionTable />
// //   </div>
// // );

// // export default AdminPanel;

// import React from "react";
// import Navbar from "../components/Navbar";
// import UserForm from "../components/UserForm";
// import TransactionTable from "../components/TransactionTable";

// const AdminPanel = () => {
//   const pageStyle = {
//     fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
//     backgroundColor: "#f4f7f6",
//     color: "#333",
//     minHeight: "100vh",
//     padding: "2rem",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//   };

//   const headingStyle = {
//     fontSize: "2.5rem",
//     color: "#1a237e",
//     fontWeight: "700",
//     marginBottom: "1.5rem",
//     textAlign: "center",
//   };

//   const containerStyle = {
//     width: "100%",
//     maxWidth: "900px",
//     display: "flex",
//     flexDirection: "column",
//     gap: "2rem",
//   };

//   return (
//     <div style={pageStyle}>
//       <Navbar />
//       <h1 style={headingStyle}>Admin Panel</h1>
//       <div style={containerStyle}>
//         <UserForm onAdd={() => window.location.reload()} />
//         <TransactionTable />
//       </div>
//     </div>
//   );
// };

// export default AdminPanel;
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";
import TransactionTable from "../components/TransactionTable";

const AdminPanel = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 156,
    activeDispensers: 8,
    todayTransactions: 24,
    systemHealth: 98
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const StatCard = ({ icon, title, value, subtitle, color }) => (
    <div style={{
      background: `linear-gradient(135deg, ${color}, ${color}dd)`,
      borderRadius: "20px",
      padding: "1.5rem",
      color: "white",
      minWidth: "200px",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-4px) scale(1.02)";
      e.currentTarget.style.boxShadow = "0 12px 40px rgba(0, 0, 0, 0.15)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0) scale(1)";
      e.currentTarget.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)";
    }}
    >
      <div style={{
        position: "absolute",
        top: "-20px",
        right: "-20px",
        width: "60px",
        height: "60px",
        background: "rgba(255, 255, 255, 0.1)",
        borderRadius: "50%"
      }} />
      
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "0.75rem"
      }}>
        <span style={{ fontSize: "2rem" }}>{icon}</span>
        <div>
          <div style={{
            fontSize: "0.9rem",
            opacity: "0.9",
            fontWeight: "500"
          }}>
            {title}
          </div>
        </div>
      </div>
      
      <div style={{
        fontSize: "2.5rem",
        fontWeight: "800",
        marginBottom: "0.25rem",
        lineHeight: "1"
      }}>
        {value}
      </div>
      
      <div style={{
        fontSize: "0.85rem",
        opacity: "0.8",
        fontWeight: "500"
      }}>
        {subtitle}
      </div>
    </div>
  );

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh",
      position: "relative"
    }}>
      {/* Animated background elements */}
      <div style={{
        position: "fixed",
        top: "10%",
        left: "5%",
        width: "100px",
        height: "100px",
        background: "rgba(255, 255, 255, 0.05)",
        borderRadius: "50%",
        animation: "float 6s ease-in-out infinite"
      }} />
      <div style={{
        position: "fixed",
        top: "60%",
        right: "8%",
        width: "150px",
        height: "150px",
        background: "rgba(255, 255, 255, 0.03)",
        borderRadius: "50%",
        animation: "float 8s ease-in-out infinite reverse"
      }} />
      <div style={{
        position: "fixed",
        bottom: "20%",
        left: "15%",
        width: "80px",
        height: "80px",
        background: "rgba(255, 255, 255, 0.04)",
        borderRadius: "50%",
        animation: "float 7s ease-in-out infinite"
      }} />

      <div style={{
        position: "relative",
        zIndex: "1",
        padding: "2rem"
      }}>
        <Navbar />
        
        {/* Header Section */}
        <div style={{
          textAlign: "center",
          marginBottom: "3rem",
          paddingTop: "2rem"
        }}>
          <div style={{
            display: "inline-block",
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(10px)",
            padding: "0.5rem 1.5rem",
            borderRadius: "50px",
            marginBottom: "1rem",
            border: "1px solid rgba(255, 255, 255, 0.2)"
          }}>
            <span style={{
              color: "white",
              fontSize: "0.9rem",
              fontWeight: "600",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}>
              🏢 Smart Ration Dispenser System
            </span>
          </div>
          
          <h1 style={{
            fontSize: "3.5rem",
            color: "white",
            fontWeight: "800",
            margin: "0 0 0.5rem 0",
            letterSpacing: "-2px",
            textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)"
          }}>
            Admin Dashboard
          </h1>
          
          <p style={{
            color: "rgba(255, 255, 255, 0.8)",
            fontSize: "1.2rem",
            margin: "0 0 1rem 0",
            fontWeight: "400"
          }}>
            Comprehensive control center for 24/7 automated distribution
          </p>
          
          <div style={{
            color: "rgba(255, 255, 255, 0.9)",
            fontSize: "1rem",
            fontWeight: "500",
            background: "rgba(255, 255, 255, 0.1)",
            padding: "0.75rem 1.5rem",
            borderRadius: "50px",
            display: "inline-block",
            backdropFilter: "blur(10px)"
          }}>
            🕐 {currentTime.toLocaleString()}
          </div>
        </div>

        {/* Stats Dashboard */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
          marginBottom: "3rem",
          flexWrap: "wrap"
        }}>
          <StatCard
            icon="👥"
            title="Registered Users"
            value={dashboardStats.totalUsers}
            subtitle="Active accounts"
            color="#667eea"
          />
          <StatCard
            icon="🤖"
            title="Active Dispensers"
            value={dashboardStats.activeDispensers}
            subtitle="Online units"
            color="#48dbfb"
          />
          <StatCard
            icon="📊"
            title="Today's Transactions"
            value={dashboardStats.todayTransactions}
            subtitle="Successful dispensations"
            color="#ff6b6b"
          />
          
        </div>

        {/* Main Content */}
        <div style={{
          display: "flex",
          justifyContent: "center"
        }}>
          <div style={{
            width: "100%",
            maxWidth: "1400px",
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(20px)",
            borderRadius: "32px",
            padding: "3rem",
            boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.2)",
            position: "relative",
            overflow: "hidden"
          }}>
            {/* Decorative elements */}
            <div style={{
              position: "absolute",
              top: "-50px",
              right: "-50px",
              width: "120px",
              height: "120px",
              background: "linear-gradient(45deg, #ff9a9e, #fecfef)",
              borderRadius: "50%",
              opacity: "0.1"
            }} />
            <div style={{
              position: "absolute",
              bottom: "-30px",
              left: "-30px",
              width: "80px",
              height: "80px",
              background: "linear-gradient(45deg, #a8edea, #fed6e3)",
              borderRadius: "50%",
              opacity: "0.1"
            }} />

            {/* Content Sections */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "4rem"
            }}>
              {/* User Management Section */}
              <div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "2rem",
                  paddingBottom: "1rem",
                  borderBottom: "2px solid rgba(102, 126, 234, 0.1)"
                }}>
                  <div style={{
                    padding: "0.75rem",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    borderRadius: "16px",
                    color: "white",
                    fontSize: "1.5rem"
                  }}>
                    👤
                  </div>
                  <div>
                    <h2 style={{
                      fontSize: "2rem",
                      background: "linear-gradient(135deg, #667eea, #764ba2)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontWeight: "700",
                      margin: "0",
                      letterSpacing: "-0.5px"
                    }}>
                      User Management
                    </h2>
                    <p style={{
                      color: "#64748b",
                      margin: "0.25rem 0 0 0",
                      fontSize: "1rem"
                    }}>
                      Add new users and manage access credentials
                    </p>
                  </div>
                </div>
                <UserForm onAdd={() => window.location.reload()} />
              </div>

              {/* Transaction History Section */}
              <div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "2rem",
                  paddingBottom: "1rem",
                  borderBottom: "2px solid rgba(102, 126, 234, 0.1)"
                }}>
                  <div style={{
                    padding: "0.75rem",
                    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
                    borderRadius: "16px",
                    color: "white",
                    fontSize: "1.5rem"
                  }}>
                    📊
                  </div>
                  <div>
                    <h2 style={{
                      fontSize: "2rem",
                      background: "linear-gradient(135deg, #1e3c72, #2a5298)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontWeight: "700",
                      margin: "0",
                      letterSpacing: "-0.5px"
                    }}>
                      Transaction Analytics
                    </h2>
                    <p style={{
                      color: "#64748b",
                      margin: "0.25rem 0 0 0",
                      fontSize: "1rem"
                    }}>
                      Monitor all dispensing activities and user interactions
                    </p>
                  </div>
                </div>
                <TransactionTable />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center",
          marginTop: "3rem",
          padding: "2rem",
          color: "rgba(255, 255, 255, 0.7)",
          fontSize: "0.9rem"
        }}>
          <div style={{
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            padding: "1rem 2rem",
            borderRadius: "50px",
            display: "inline-block",
            border: "1px solid rgba(255, 255, 255, 0.2)"
          }}>
            🔒 Secure • 🌐 Connected • ⚡ Real-time • 🎯 Efficient
          </div>
        </div>
      </div>

      {/* Keyframe Animations */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default AdminPanel;