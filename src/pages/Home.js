// import React from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";

// const Home = () => {
//   const navigate = useNavigate();

//   return (
//     <div style={{ padding: "2rem", minHeight: "100vh", backgroundColor: "#f3f4f6" }}>
//       {/* Navbar at the top */}
//       <Navbar />

//       {/* Page Title */}
//       <h1 style={{ fontSize: "2rem", fontWeight: "bold", margin: "1rem 0", color: "#111827" }}>
//         Smart 24/7 Ration Dispenser
//       </h1>

//       {/* Button to navigate to StockList */}
//       <button
//         onClick={() => navigate("/StockList")}
//         style={{
//           marginBottom: "1.5rem",
//           padding: "0.5rem 1rem",
//           backgroundColor: "#2563eb",
//           color: "white",
//           border: "none",
//           borderRadius: "0.25rem",
//           cursor: "pointer"
//         }}
//       >
//         Go to Stock List
//       </button>
//       <br />
//          <button
//         onClick={() => navigate("/DispenserControl")}
//         style={{
//           marginBottom: "1.5rem",
//           padding: "0.5rem 1rem",
//           backgroundColor: "#2563eb",
//           color: "white",
//           border: "none",
//           borderRadius: "0.25rem",
//           cursor: "pointer"
//         }}
//       >
//         DispenserControl
//       </button>
//     </div>
//   );
// };

// export default Home;

import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ 
      padding: "0", 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
      fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: "absolute",
        top: "-50%",
        left: "-50%",
        width: "200%",
        height: "200%",
        background: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(255,255,255,0.08) 0%, transparent 50%)",
        animation: "float 20s ease-in-out infinite",
        pointerEvents: "none"
      }}></div>

      {/* Navbar at the top */}
      <div style={{ position: "relative", zIndex: 10 }}>
        <Navbar />
      </div>

      {/* Main Content Container */}
      <div style={{
        padding: "3rem 2rem",
        position: "relative",
        zIndex: 5
      }}>
        {/* Hero Section */}
        <div style={{
          textAlign: "center",
          marginBottom: "4rem",
          animation: "slideInFromTop 1s ease-out"
        }}>
          <h1 style={{ 
            fontSize: "4rem", 
            fontWeight: "800", 
            margin: "2rem 0 1rem 0", 
            background: "linear-gradient(135deg, #ffffff, #f8fafc)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 4px 8px rgba(0,0,0,0.1)",
            letterSpacing: "-0.02em",
            lineHeight: "1.1"
          }}>
            🤖 Smart 24/7 Ration Dispenser
          </h1>
          
          <p style={{
            fontSize: "1.4rem",
            color: "rgba(255,255,255,0.9)",
            fontWeight: "300",
            maxWidth: "600px",
            margin: "0 auto 3rem auto",
            lineHeight: "1.6"
          }}>
            Experience the future of automated ration distribution with our intelligent dispenser system
          </p>
        </div>

        {/* Navigation Cards Container */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "2.5rem",
          flexWrap: "wrap",
          maxWidth: "800px",
          margin: "0 auto"
        }}>
          {/* Stock List Card */}
          <div
            onClick={() => navigate("/StockList")}
            style={{
              padding: "3rem 2.5rem",
              background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "2rem",
              cursor: "pointer",
              minWidth: "280px",
              textAlign: "center",
              boxShadow: "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)",
              transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              transform: "translateY(0) scale(1)",
              animation: "slideInFromLeft 0.8s ease-out 0.2s both",
              position: "relative",
              overflow: "hidden"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
              e.currentTarget.style.boxShadow = "0 35px 70px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.3)";
              e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,255,255,1), rgba(248,250,252,1))";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)";
              e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))";
            }}
            onMouseDown={e => {
              e.currentTarget.style.transform = "translateY(-5px) scale(1.02)";
            }}
            onMouseUp={e => {
              e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
            }}
          >
            {/* Card Shine Effect */}
            <div style={{
              position: "absolute",
              top: "-50%",
              left: "-50%",
              width: "200%",
              height: "200%",
              background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
              transform: "rotate(45deg)",
              transition: "all 0.6s ease",
              opacity: 0
            }}></div>
            
            <div style={{
              fontSize: "4rem",
              marginBottom: "1.5rem",
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))"
            }}>📋</div>
            
            <h3 style={{
              fontSize: "1.8rem",
              fontWeight: "700",
              color: "#1e293b",
              margin: "0 0 1rem 0",
              background: "linear-gradient(135deg, #2563eb, #3b82f6)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              Stock List
            </h3>
            
            <p style={{
              color: "#64748b",
              fontSize: "1.1rem",
              lineHeight: "1.5",
              margin: 0,
              fontWeight: "400"
            }}>
              View and manage your inventory with real-time stock levels
            </p>
          </div>
 {/* Scale Of Apply Card */}
<div
  onClick={() => navigate("/ScaleOfApply")}
  style={{
    padding: "3rem 2.5rem",
    background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: "2rem",
    cursor: "pointer",
    minWidth: "280px",
    textAlign: "center",
    boxShadow: "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)",
    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    transform: "translateY(0) scale(1)",
    animation: "slideInFromLeft 0.8s ease-out 0.2s both",
    position: "relative",
    overflow: "hidden"
  }}
>
  <div style={{
    fontSize: "4rem",
    marginBottom: "1.5rem",
    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))"
  }}>📊</div>

  <h3 style={{
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#1e293b",
    margin: "0 0 1rem 0",
    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}>
    Scale of Apply
  </h3>

  <p style={{
    color: "#64748b",
    fontSize: "1.1rem",
    lineHeight: "1.5",
    margin: 0,
    fontWeight: "400"
  }}>
    View the scale and application of ration distribution
  </p>
</div>














          {/* Dispenser Control Card */}
          <div
            onClick={() => navigate("/DispenserControl")}
            style={{
              padding: "3rem 2.5rem",
              background: "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "2rem",
              cursor: "pointer",
              minWidth: "280px",
              textAlign: "center",
              boxShadow: "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)",
              transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              transform: "translateY(0) scale(1)",
              animation: "slideInFromRight 0.8s ease-out 0.4s both",
              position: "relative",
              overflow: "hidden"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
              e.currentTarget.style.boxShadow = "0 35px 70px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.3)";
              e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,255,255,1), rgba(248,250,252,1))";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.2)";
              e.currentTarget.style.background = "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))";
            }}
            onMouseDown={e => {
              e.currentTarget.style.transform = "translateY(-5px) scale(1.02)";
            }}
            onMouseUp={e => {
              e.currentTarget.style.transform = "translateY(-10px) scale(1.05)";
            }}
          >
            {/* Card Shine Effect */}
            <div style={{
              position: "absolute",
              top: "-50%",
              left: "-50%",
              width: "200%",
              height: "200%",
              background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
              transform: "rotate(45deg)",
              transition: "all 0.6s ease",
              opacity: 0
            }}></div>
            
            <div style={{
              fontSize: "4rem",
              marginBottom: "1.5rem",
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))"
            }}>⚡</div>
            
            <h3 style={{
              fontSize: "1.8rem",
              fontWeight: "700",
              color: "#1e293b",
              margin: "0 0 1rem 0",
              background: "linear-gradient(135deg, #059669, #10b981)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              Dispenser Control
            </h3>
            
            <p style={{
              color: "#64748b",
              fontSize: "1.1rem",
              lineHeight: "1.5",
              margin: 0,
              fontWeight: "400"
            }}>
              Monitor and control automated dispensing operations
            </p>
          </div>
        </div>

        {/* Bottom Feature Highlights */}
        <div style={{
          marginTop: "5rem",
          textAlign: "center",
          animation: "slideInFromBottom 1s ease-out 0.6s both"
        }}>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "3rem",
            flexWrap: "wrap",
            maxWidth: "900px",
            margin: "0 auto"
          }}>
            <div style={{
              color: "rgba(255,255,255,0.9)",
              textAlign: "center",
              minWidth: "200px"
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🔄</div>
              <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "1.1rem", fontWeight: "600" }}>24/7 Operation</h4>
              <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.8 }}>Continuous service availability</p>
            </div>
            
            <div style={{
              color: "rgba(255,255,255,0.9)",
              textAlign: "center",
              minWidth: "200px"
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🛡️</div>
              <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "1.1rem", fontWeight: "600" }}>Secure Access</h4>
              <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.8 }}>Protected distribution system</p>
            </div>
            
            <div style={{
              color: "rgba(255,255,255,0.9)",
              textAlign: "center",
              minWidth: "200px"
            }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>📊</div>
              <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "1.1rem", fontWeight: "600" }}>Real-time Monitoring</h4>
              <p style={{ margin: 0, fontSize: "0.9rem", opacity: 0.8 }}>Live inventory tracking</p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes slideInFromTop {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInFromBottom {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
          .nav-cards {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;