import React, { useEffect, useState } from "react";
import { getAllTransactions } from "../service/api";

const TransactionTable = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    getAllTransactions().then(res => setTransactions(res.data));
  }, []);

  const tableContainerStyle = {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    maxWidth: "800px",
    margin: "2rem auto",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    borderRadius: "8px",
    overflow: "hidden"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse"
  };

  const headerCellStyle = {
    backgroundColor: "#1a237e",
    color: "#ffffff",
    padding: "1rem",
    textAlign: "left",
    fontWeight: "600",
    textTransform: "uppercase",
    fontSize: "0.9rem",
    letterSpacing: "1px"
  };

  const rowStyle = {
    transition: "background-color 0.3s ease",
    borderBottom: "1px solid #e0e0e0"
  };

  const cellStyle = {
    padding: "1rem",
    color: "#333333",
    borderLeft: "5px solid transparent",
    transition: "border-left-color 0.3s ease"
  };

  const oddRowStyle = {
    backgroundColor: "#f9f9f9"
  };

  const evenRowStyle = {
    backgroundColor: "#ffffff"
  };

  return (
    <div style={tableContainerStyle}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headerCellStyle}>ID</th>
            <th style={headerCellStyle}>Employee</th>
            <th style={headerCellStyle}>Item</th>
            <th style={headerCellStyle}>Quantity</th>
            <th style={headerCellStyle}>Date</th>
          </tr>
        </thead>
        <tbody>
  {transactions.map((tx, index) => (
    <tr
      key={tx.id}
      style={{
        ...rowStyle,
        ...(index % 2 === 0 ? evenRowStyle : oddRowStyle)
      }}
    >
      <td style={cellStyle}>{tx.id}</td>
      <td style={cellStyle}>{tx.user?.name || ''}</td>
    <td style={cellStyle}>{tx.stock?.id || ''}</td>  

      <td style={cellStyle}>{tx.quantity ?? ''}</td>
      <td style={cellStyle}>
        {tx.dispensedAt
          ? new Date(tx.dispensedAt).toLocaleString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })
          : ''}
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
};

export default TransactionTable;



// import React, { useEffect, useState } from "react";
// import { getAllTransactions } from "../service/api";

// const TransactionTable = () => {
//   const [transactions, setTransactions] = useState([]);
//   const [hoveredRow, setHoveredRow] = useState(null);
//   const [sortField, setSortField] = useState(null);
//   const [sortDirection, setSortDirection] = useState('asc');

//   useEffect(() => {
//     getAllTransactions().then(res => setTransactions(res.data));
//   }, []);

//   const handleSort = (field) => {
//     if (sortField === field) {
//       setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
//     } else {
//       setSortField(field);
//       setSortDirection('asc');
//     }
//   };

//   return (
//     <div style={{
//       fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
//       background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
//       minHeight: "100vh",
//       padding: "3rem 2rem",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "flex-start"
//     }}>
//       <div style={{
//         background: "rgba(255, 255, 255, 0.95)",
//         backdropFilter: "blur(20px)",
//         borderRadius: "24px",
//         padding: "3rem",
//         boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.2)",
//         maxWidth: "1200px",
//         width: "100%",
//         position: "relative",
//         overflow: "hidden"
//       }}>
//         {/* Decorative elements */}
//         <div style={{
//           position: "absolute",
//           top: "-50px",
//           right: "-50px",
//           width: "120px",
//           height: "120px",
//           background: "linear-gradient(45deg, #ff9a9e, #fecfef)",
//           borderRadius: "50%",
//           opacity: "0.1"
//         }} />
//         <div style={{
//           position: "absolute",
//           bottom: "-30px",
//           left: "-30px",
//           width: "80px",
//           height: "80px",
//           background: "linear-gradient(45deg, #a8edea, #fed6e3)",
//           borderRadius: "50%",
//           opacity: "0.1"
//         }} />

//         {/* Header Section */}
//         <div style={{
//           textAlign: "center",
//           marginBottom: "3rem"
//         }}>
//           <div style={{
//             display: "inline-block",
//             padding: "0.5rem 1.5rem",
//             background: "linear-gradient(135deg, #1e3c72, #2a5298)",
//             borderRadius: "50px",
//             marginBottom: "1rem"
//           }}>
//             <span style={{
//               color: "white",
//               fontSize: "0.9rem",
//               fontWeight: "600",
//               textTransform: "uppercase",
//               letterSpacing: "1px"
//             }}>
//               📊 Data Analytics
//             </span>
//           </div>
//           <h2 style={{
//             fontSize: "2.8rem",
//             background: "linear-gradient(135deg, #1e3c72, #2a5298)",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//             backgroundClip: "text",
//             fontWeight: "800",
//             margin: "0",
//             letterSpacing: "-1px"
//           }}>
//             Transaction History
//           </h2>
//           <p style={{
//             color: "#666",
//             fontSize: "1.1rem",
//             margin: "0.5rem 0 0 0",
//             fontWeight: "400"
//           }}>
//             Complete transaction records and activity log
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div style={{
//           display: "flex",
//           gap: "1rem",
//           marginBottom: "2rem",
//           justifyContent: "center",
//           flexWrap: "wrap"
//         }}>
//           <div style={{
//             background: "linear-gradient(135deg, #667eea, #764ba2)",
//             padding: "1rem 1.5rem",
//             borderRadius: "16px",
//             color: "white",
//             textAlign: "center",
//             minWidth: "120px"
//           }}>
//             <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>{transactions.length}</div>
//             <div style={{ fontSize: "0.85rem", opacity: "0.9" }}>Total Records</div>
//           </div>
//         </div>

//         {/* Table Container */}
//         <div style={{
//           background: "rgba(255, 255, 255, 0.8)",
//           borderRadius: "20px",
//           overflow: "hidden",
//           boxShadow: "0 15px 35px rgba(30, 60, 114, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
//           border: "1px solid rgba(255, 255, 255, 0.2)"
//         }}>
//           <table style={{
//             width: "100%",
//             borderCollapse: "separate",
//             borderSpacing: "0"
//           }}>
//             <thead>
//               <tr style={{
//                 background: "linear-gradient(135deg, #1e3c72, #2a5298)"
//               }}>
//                 {[
//                   { key: 'id', label: 'ID', icon: '🆔' },
//                   { key: 'Employee', label: 'Employee', icon: '👤' },
//                   { key: 'item Or S_ID', label: 'Item Or S_ID', icon: '📦' },
//                   { key: 'quantity', label: 'Quantity', icon: '📊' },
//                   { key: 'date', label: 'Date', icon: '📅' }
//                 ].map((header) => (
//                   <th
//                     key={header.key}
//                     onClick={() => handleSort(header.key)}
//                     style={{
//                       background: "transparent",
//                       color: "#ffffff",
//                       padding: "1.5rem 1.25rem",
//                       textAlign: "left",
//                       fontWeight: "700",
//                       fontSize: "0.95rem",
//                       letterSpacing: "0.5px",
//                       cursor: "pointer",
//                       transition: "all 0.3s ease",
//                       position: "relative",
//                       borderBottom: "3px solid rgba(255, 255, 255, 0.2)"
//                     }}
//                   >
//                     <div style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "0.5rem"
//                     }}>
//                       <span>{header.icon}</span>
//                       <span>{header.label}</span>
//                       <span style={{
//                         fontSize: "0.7rem",
//                         opacity: sortField === header.key ? "1" : "0.5",
//                         transition: "opacity 0.3s ease"
//                       }}>
//                         {sortField === header.key && sortDirection === 'asc' ? '↑' : '↓'}
//                       </span>
//                     </div>
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {transactions.map((tx, index) => (
//                 <tr
//                   key={tx.id}
//                   onMouseEnter={() => setHoveredRow(index)}
//                   onMouseLeave={() => setHoveredRow(null)}
//                   style={{
//                     background: hoveredRow === index 
//                       ? "linear-gradient(135deg, rgba(30, 60, 114, 0.08), rgba(42, 82, 152, 0.05))"
//                       : index % 2 === 0 
//                         ? "rgba(255, 255, 255, 0.7)" 
//                         : "rgba(248, 250, 252, 0.7)",
//                     transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//                     cursor: "pointer",
//                     transform: hoveredRow === index ? "scale(1.005)" : "scale(1)",
//                     borderLeft: hoveredRow === index ? "4px solid #1e3c72" : "4px solid transparent"
//                   }}
//                 >
//                   <td style={{
//                     padding: "1.25rem",
//                     color: "#2d3748",
//                     fontWeight: "600",
//                     fontSize: "0.95rem",
//                     transition: "all 0.3s ease",
//                     borderBottom: "1px solid rgba(30, 60, 114, 0.06)"
//                   }}>
//                     <div style={{
//                       background: hoveredRow === index 
//                         ? "linear-gradient(135deg, #1e3c72, #2a5298)" 
//                         : "linear-gradient(135deg, #e2e8f0, #cbd5e0)",
//                       color: hoveredRow === index ? "white" : "#4a5568",
//                       padding: "0.35rem 0.8rem",
//                       borderRadius: "20px",
//                       fontSize: "0.85rem",
//                       fontWeight: "700",
//                       display: "inline-block",
//                       transition: "all 0.3s ease"
//                     }}>
//                       #{tx.id}
//                     </div>
//                   </td>
//                   <td style={{
//                     padding: "1.25rem",
//                     color: "#2d3748",
//                     fontWeight: "600",
//                     fontSize: "0.95rem",
//                     borderBottom: "1px solid rgba(30, 60, 114, 0.06)"
//                   }}>
//                     <div style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "0.75rem"
//                     }}>
//                       <div style={{
//                         width: "36px",
//                         height: "36px",
//                         borderRadius: "50%",
//                         background: "linear-gradient(135deg, #667eea, #764ba2)",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         color: "white",
//                         fontSize: "0.85rem",
//                         fontWeight: "700"
//                       }}>
//                         {tx.user.name.charAt(0).toUpperCase()}
//                       </div>
//                       <span>{tx.user.name}</span>
//                     </div>
//                   </td>
//                   <td style={{
//                     padding: "1.25rem",
//                     color: "#2d3748",
//                     fontWeight: "500",
//                     fontSize: "0.95rem",
//                     borderBottom: "1px solid rgba(30, 60, 114, 0.06)"
//                   }}>
//                     <div style={{
//                       background: "rgba(102, 126, 234, 0.1)",
//                       color: "#667eea",
//                       padding: "0.4rem 1rem",
//                       borderRadius: "12px",
//                       fontSize: "0.9rem",
//                       fontWeight: "600",
//                       display: "inline-block"
//                     }}>
//                       {tx.item}
//                     </div>
//                   </td>
//                   <td style={{
//                     padding: "1.25rem",
//                     color: "#2d3748",
//                     fontWeight: "600",
//                     fontSize: "0.95rem",
//                     borderBottom: "1px solid rgba(30, 60, 114, 0.06)"
//                   }}>
//                     <div style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "0.5rem"
//                     }}>
//                       <div style={{
//                         width: "8px",
//                         height: "8px",
//                         borderRadius: "50%",
//                         background: tx.quantity > 10 ? "#10b981" : tx.quantity > 5 ? "#f59e0b" : "#ef4444"
//                       }} />
//                       <span style={{
//                         color: tx.quantity > 10 ? "#059669" : tx.quantity > 5 ? "#d97706" : "#dc2626",
//                         fontWeight: "700"
//                       }}>
//                         {tx.quantity}
//                       </span>
//                       <span style={{
//                         fontSize: "0.8rem",
//                         color: "#64748b"
//                       }}>
//                         units
//                       </span>
//                     </div>
//                   </td>
//                   <td style={{
//                     padding: "1.25rem",
//                     color: "#64748b",
//                     fontWeight: "500",
//                     fontSize: "0.9rem",
//                     borderBottom: "1px solid rgba(30, 60, 114, 0.06)"
//                   }}>
//                     <div style={{
//                       display: "flex",
//                       flexDirection: "column",
//                       gap: "0.25rem"
//                     }}>
//                       <span style={{
//                         color: "#2d3748",
//                         fontWeight: "600"
//                       }}>
//                         {new Date(tx.date).toLocaleDateString()}
//                       </span>
//                       <span style={{
//                         fontSize: "0.75rem",
//                         color: "#94a3b8"
//                       }}>
//                         {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//                       </span>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {transactions.length === 0 && (
//             <div style={{
//               textAlign: "center",
//               padding: "4rem 2rem",
//               color: "#64748b"
//             }}>
//               <div style={{
//                 fontSize: "4rem",
//                 marginBottom: "1rem",
//                 opacity: "0.3"
//               }}>📋</div>
//               <h3 style={{
//                 fontSize: "1.5rem",
//                 fontWeight: "600",
//                 color: "#2d3748",
//                 marginBottom: "0.5rem"
//               }}>
//                 No transactions found
//               </h3>
//               <p style={{
//                 fontSize: "1rem",
//                 color: "#64748b"
//               }}>
//                 Transaction data will appear here once available
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Footer info */}
//         {transactions.length > 0 && (
//           <div style={{
//             marginTop: "2rem",
//             textAlign: "center",
//             color: "#64748b",
//             fontSize: "0.9rem"
//           }}>
//             Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
//           </div>
//         )}
//       </div>

//       {/* Add keyframe animations */}
//       <style>
//         {`
//           @keyframes slideIn {
//             from { opacity: 0; transform: translateY(20px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
          
//           tr {
//             animation: slideIn 0.6s ease forwards;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default TransactionTable;