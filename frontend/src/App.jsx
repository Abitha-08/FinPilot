import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Expense from "./pages/Expense";
import Balance from "./pages/Balance";
import Income from "./pages/Income";
import Analytics from "./pages/Analytics";
import Savings from "./pages/Savings";

import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={<Layout><Dashboard /></Layout>}
        />

        <Route
          path="/income"
          element={<Layout><Income /></Layout>}
        />

        <Route
          path="/expense"
          element={<Layout><Expense /></Layout>}
        />

        <Route
          path="/balance"
          element={<Layout><Balance /></Layout>}
        />

        <Route
          path="/analytics"
          element={<Layout><Analytics /></Layout>}
        />
        <Route
  path="/savings"
  element={<Layout><Savings /></Layout>}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
