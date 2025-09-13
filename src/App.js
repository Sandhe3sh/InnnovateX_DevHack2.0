import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import StockList from "./components/StockList"; // StockList page
import DispenserControl from "./components/DispenserControl"; // DispenserControl page
import ScaleOfApply from "./components/ScaleOfApply"; // ScaleOfApply page

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    {/* <Route path="/dashboard" element={<Dashboard />} /> */}
    <Route path="/admin" element={<AdminPanel />} />
    <Route path="/stocklist" element={<StockList />} /> {/* Stock list route */}
    <Route path="/dispensercontrol" element={<DispenserControl />} /> {/* DispenserControl route */}
    <Route path="/scaleofapply" element={<ScaleOfApply />} /> {/* ScaleOfApply route */}
  </Routes>
);

export default App;
