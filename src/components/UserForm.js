// import React, { useState } from "react";
// import { addUser } from "../service/api";

// const UserForm = ({ onAdd }) => {
//   const [user, setUser] = useState({ name: "", phone: "", rfid: "", fid: "" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await addUser(user);
//       onAdd();
//       setUser({ name: "", phone: "", rfid: "", fid: "" });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
//       <input placeholder="Name" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
//       <input placeholder="Phone" value={user.phone} onChange={(e) => setUser({ ...user, phone: e.target.value })} />
//       <input placeholder="RFID" value={user.rfid} onChange={(e) => setUser({ ...user, rfid: e.target.value })} />
//       <input placeholder="FID" value={user.fid} onChange={(e) => setUser({ ...user, fid: e.target.value })} />
//       <button type="submit">Add User</button>
//     </form>
//   );
// };

// export default UserForm;

import React, { useState } from "react";
import { addUser } from "../service/api";

const UserForm = ({ onAdd }) => {
  const [user, setUser] = useState({ name: "", phone: "", rfid: "", fid: "" });
  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await addUser(user);
      setIsSuccess(true);
      onAdd();
      setUser({ name: "", phone: "", rfid: "", fid: "" });
      
      // Reset success state after animation
      setTimeout(() => setIsSuccess(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputFields = [
    { key: 'name', placeholder: 'Full Name', icon: '👤', type: 'text' },
    { key: 'phone', placeholder: 'Phone Number', icon: '📱', type: 'tel' },
    { key: 'rfid', placeholder: 'RFID Code', icon: '🏷️', type: 'text' },
    { key: 'fid', placeholder: 'FID Code', icon: '🔑', type: 'text' }
  ];

  const getInputStyle = (fieldKey) => ({
    width: "100%",
    padding: "1.25rem 1.5rem 1.25rem 3.5rem",
    border: focusedField === fieldKey 
      ? "2px solid #667eea" 
      : "2px solid rgba(102, 126, 234, 0.1)",
    borderRadius: "16px",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#2d3748",
    background: focusedField === fieldKey 
      ? "rgba(255, 255, 255, 1)" 
      : "rgba(248, 250, 252, 0.8)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    outline: "none",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    transform: focusedField === fieldKey ? "translateY(-2px)" : "translateY(0)",
    boxShadow: focusedField === fieldKey 
      ? "0 10px 25px rgba(102, 126, 234, 0.15), 0 0 0 3px rgba(102, 126, 234, 0.1)" 
      : "0 4px 12px rgba(0, 0, 0, 0.05)"
  });

  return (
    <div style={{
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh",
      padding: "3rem 2rem",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px)",
        borderRadius: "24px",
        padding: "3rem",
        boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.2)",
        maxWidth: "500px",
        width: "100%",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative elements */}
        <div style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "80px",
          height: "80px",
          background: "linear-gradient(45deg, #ff6b6b, #feca57)",
          borderRadius: "50%",
          opacity: "0.1"
        }} />
        <div style={{
          position: "absolute",
          bottom: "-30px",
          left: "-30px",
          width: "60px",
          height: "60px",
          background: "linear-gradient(45deg, #48dbfb, #0abde3)",
          borderRadius: "50%",
          opacity: "0.1"
        }} />

        {/* Header Section */}
        <div style={{
          textAlign: "center",
          marginBottom: "2.5rem"
        }}>
          <div style={{
            display: "inline-block",
            padding: "0.5rem 1.5rem",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            borderRadius: "50px",
            marginBottom: "1rem"
          }}>
            <span style={{
              color: "white",
              fontSize: "0.9rem",
              fontWeight: "600",
              textTransform: "uppercase",
              letterSpacing: "1px"
            }}>
              👥 User Management
            </span>
          </div>
          <h2 style={{
            fontSize: "2.5rem",
            background: "linear-gradient(135deg, #2c3e50, #667eea)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            fontWeight: "800",
            margin: "0",
            letterSpacing: "-1px"
          }}>
            Add New User
          </h2>
          <p style={{
            color: "#666",
            fontSize: "1.1rem",
            margin: "0.5rem 0 0 0",
            fontWeight: "400"
          }}>
            Create a new user profile with access credentials
          </p>
        </div>

        {/* Success Message */}
        {isSuccess && (
          <div style={{
            background: "linear-gradient(135deg, #10b981, #059669)",
            color: "white",
            padding: "1rem 1.5rem",
            borderRadius: "16px",
            marginBottom: "2rem",
            textAlign: "center",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
            animation: "slideIn 0.5s ease"
          }}>
            <span style={{ fontSize: "1.2rem" }}>✅</span>
            User added successfully!
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem"
        }}>
          {inputFields.map((field) => (
            <div key={field.key} style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem"
            }}>
              <label style={{
                fontSize: "0.9rem",
                fontWeight: "600",
                color: "#4a5568",
                marginLeft: "0.5rem",
                transition: "color 0.3s ease",
                ...(focusedField === field.key && { color: "#667eea" })
              }}>
                {field.placeholder}
              </label>
              
              <div style={{ position: "relative" }}>
                {/* Input Icon */}
                <div style={{
                  position: "absolute",
                  left: "1.25rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "1.2rem",
                  transition: "all 0.3s ease",
                  zIndex: "1",
                  ...(focusedField === field.key && { 
                    transform: "translateY(-50%) scale(1.1)",
                    filter: "brightness(1.2)"
                  })
                }}>
                  {field.icon}
                </div>

                <input
                  type={field.type}
                  placeholder={`Enter ${field.placeholder.toLowerCase()}`}
                  value={user[field.key]}
                  onChange={(e) => setUser({ ...user, [field.key]: e.target.value })}
                  onFocus={() => setFocusedField(field.key)}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={getInputStyle(field.key)}
                />

                {/* Focus ring */}
                {focusedField === field.key && (
                  <div style={{
                    position: "absolute",
                    top: "-2px",
                    left: "-2px",
                    right: "-2px",
                    bottom: "-2px",
                    borderRadius: "18px",
                    background: "linear-gradient(135deg, #667eea, #764ba2)",
                    zIndex: "-1",
                    opacity: "0.1"
                  }} />
                )}
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "1.25rem",
              marginTop: "1rem",
              background: isSubmitting 
                ? "linear-gradient(135deg, #94a3b8, #64748b)" 
                : "linear-gradient(135deg, #667eea, #764ba2)",
              color: "white",
              border: "none",
              borderRadius: "16px",
              fontSize: "1.1rem",
              fontWeight: "700",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              outline: "none",
              position: "relative",
              overflow: "hidden",
              transform: isSubmitting ? "scale(0.98)" : "scale(1)",
              boxShadow: isSubmitting 
                ? "0 4px 12px rgba(0, 0, 0, 0.1)" 
                : "0 8px 25px rgba(102, 126, 234, 0.3)",
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting) {
                e.target.style.transform = "translateY(-2px) scale(1.02)";
                e.target.style.boxShadow = "0 12px 35px rgba(102, 126, 234, 0.4)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting) {
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.3)";
              }
            }}
          >
            {/* Button content */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem"
            }}>
              {isSubmitting ? (
                <>
                  <div style={{
                    width: "20px",
                    height: "20px",
                    border: "2px solid rgba(255, 255, 255, 0.3)",
                    borderTop: "2px solid white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite"
                  }} />
                  <span>Adding User...</span>
                </>
              ) : (
                <>
                  <span style={{ fontSize: "1.1rem" }}>➕</span>
                  <span>Add New User</span>
                </>
              )}
            </div>

            {/* Button shimmer effect */}
            {!isSubmitting && (
              <div style={{
                position: "absolute",
                top: "0",
                left: "-100%",
                width: "100%",
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)",
                animation: "shimmer 2s infinite"
              }} />
            )}
          </button>

          {/* Form Footer */}
          <div style={{
            textAlign: "center",
            marginTop: "1rem",
            padding: "1rem",
            background: "rgba(102, 126, 234, 0.05)",
            borderRadius: "12px",
            fontSize: "0.9rem",
            color: "#64748b"
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              marginBottom: "0.5rem"
            }}>
              <span>🔒</span>
              <span style={{ fontWeight: "600" }}>Secure Registration</span>
            </div>
            All user data is encrypted and stored securely
          </div>
        </form>
      </div>

      {/* Keyframe Animations */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes shimmer {
            0% { left: -100%; }
            100% { left: 100%; }
          }
          
          @keyframes slideIn {
            0% { opacity: 0; transform: translateY(-20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </div>
  );
};

export default UserForm;