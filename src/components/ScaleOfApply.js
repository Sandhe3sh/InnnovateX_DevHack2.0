import React from 'react';

const RationDataTable = () => {
  const rationData = [
    {
      slNo: 1,
      commodity: "Rice",
      scaleOfSupply: [
        "1 person: 12 Kg",
        "2 persons: 16 Kg", 
        "3 persons: 20 Kg",
        "4 persons: 20 Kg (Ceiling for NPHH cards)",
        "PHH Cards: Additional 5 Kg per extra Unit",
        "AAY cards: 35 Kg"
      ],
      remarks: "Free of cost from 01.06.2011 G.O.(Rt)No.45 dated 17.05.2011"
    },
    {
      slNo: 2,
      commodity: "Wheat",
      scaleOfSupply: [
        "Rural areas: 5 Kg out of eligible grains",
        "Urban areas: 10 Kg out of eligible grains"
      ],
      remarks: "Free of cost from 02.02.2017 G.O.(Rt)No.16 dated 02.02.2017"
    },
    {
      slNo: 3,
      commodity: "Sugar",
      scaleOfSupply: [
        "0.5 Kg per Unit, max 2 Kg per card",
        "NPHH-S card max 5 Kg"
      ],
      remarks: "Rs.25/- from 01.11.2017 AAY Rs.13.50"
    },
    {
      slNo: 4,
      commodity: "Kerosene",
      scaleOfSupply: [
        "Depends on LPG cylinders:",
        "2 cylinders → No supply",
        "1 cylinder → 3 Litre",
        "No cylinder → Urban: 15 L, Rural: 10 L"
      ],
      remarks: "Rs.15.00 to Rs.16.50 from 04.09.2020"
    },
    {
      slNo: 5,
      commodity: "Tur Dhall",
      scaleOfSupply: [
        "1 Kg per card"
      ],
      remarks: "Rs.30/- from 01.02.2011"
    },
    {
      slNo: 6,
      commodity: "Palmolein Oil",
      scaleOfSupply: [
        "1 Liter per card"
      ],
      remarks: "Rs.25/- from 01.02.2011"
    },
    {
      slNo: 7,
      commodity: "OAP (Old Age Pension)",
      scaleOfSupply: [
        "4 Kg Rice per card"
      ],
      remarks: "Free of cost"
    },
    {
      slNo: 8,
      commodity: "ANP (Antyodaya Anna Yojana)",
      scaleOfSupply: [
        "10 Kg Rice per card"
      ],
      remarks: "Free of cost"
    },
    {
      slNo: 9,
      commodity: "AAY (Antyodaya Anna Yojana)",
      scaleOfSupply: [
        "35 Kg Rice per card"
      ],
      remarks: "Free of cost"
    }
  ];

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    fontSize: "0.9rem",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    borderRadius: "1rem",
    overflow: "hidden",
    background: "white"
  };

  const headerStyle = {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontWeight: "700",
    textAlign: "center",
    padding: "1.5rem 1rem",
    fontSize: "1rem",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    position: "sticky",
    top: "0",
    zIndex: "10"
  };

  const cellStyle = {
    padding: "1.2rem 1rem",
    borderBottom: "1px solid #f1f5f9",
    verticalAlign: "top",
    lineHeight: "1.6"
  };

  const slNoStyle = {
    ...cellStyle,
    textAlign: "center",
    fontWeight: "700",
    fontSize: "1.1rem",
    color: "#4f46e5",
    background: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
    width: "80px"
  };

  const commodityStyle = {
    ...cellStyle,
    fontWeight: "700",
    color: "#1e293b",
    fontSize: "1.05rem",
    background: "linear-gradient(135deg, #fefefe, #f8fafc)",
    width: "200px"
  };

  const scaleStyle = {
    ...cellStyle,
    color: "#374151",
    background: "linear-gradient(135deg, #ffffff, #fafbfc)"
  };

  const remarksStyle = {
    ...cellStyle,
    color: "#059669",
    fontWeight: "600",
    fontSize: "0.85rem",
    background: "linear-gradient(135deg, #f0fdfa, #ecfdf5)",
    width: "300px"
  };

  const containerStyle = {
    padding: "2rem",
    background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    minHeight: "100vh"
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "2.5rem",
    fontWeight: "800",
    marginBottom: "2rem",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textShadow: "none",
    letterSpacing: "-0.02em"
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>📊 Ration Commodity Data</h1>
      
      <div style={{
        background: "white",
        borderRadius: "1.5rem",
        padding: "2rem",
        boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.2)"
      }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headerStyle}>Sl.No</th>
              <th style={headerStyle}>Commodity</th>
              <th style={headerStyle}>Scale of Supply</th>
              <th style={headerStyle}>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {rationData.map((item, index) => (
              <tr 
                key={item.slNo} 
                style={{
                  transition: "all 0.3s ease",
                  cursor: "pointer"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.01)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
                  e.currentTarget.style.zIndex = "5";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.zIndex = "1";
                }}
              >
                <td style={slNoStyle}>{item.slNo}</td>
                <td style={commodityStyle}>{item.commodity}</td>
                <td style={scaleStyle}>
                  <ul style={{
                    margin: "0",
                    paddingLeft: "1.2rem",
                    listStyleType: "none"
                  }}>
                    {item.scaleOfSupply.map((scale, idx) => (
                      <li key={idx} style={{
                        marginBottom: "0.5rem",
                        position: "relative",
                        paddingLeft: "1rem"
                      }}>
                        <span style={{
                          position: "absolute",
                          left: "0",
                          top: "0.3rem",
                          width: "6px",
                          height: "6px",
                          backgroundColor: "#667eea",
                          borderRadius: "50%"
                        }}></span>
                        {scale}
                      </li>
                    ))}
                  </ul>
                </td>
                <td style={remarksStyle}>
                  <div style={{
                    padding: "0.75rem",
                    borderRadius: "0.5rem",
                    background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
                    border: "1px solid #bbf7d0"
                  }}>
                    {item.remarks}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div style={{
          marginTop: "2rem",
          padding: "1.5rem",
          background: "linear-gradient(135deg, #fef3c7, #fde68a)",
          borderRadius: "1rem",
          border: "1px solid #f59e0b",
          textAlign: "center"
        }}>
          <p style={{
            margin: "0",
            fontSize: "0.9rem",
            color: "#92400e",
            fontWeight: "600"
          }}>
            
          </p>
        </div>
      </div>
    </div>
  );
};

export default RationDataTable;