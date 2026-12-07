
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="finpilot-app">
      <Navbar />

      <div className="finpilot-body">
        <Sidebar />

        <main className="finpilot-main">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
