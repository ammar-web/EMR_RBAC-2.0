import Sidebar from "../components/Sidebar";
import "../styles/layout.css";

function Layout({ title, children }) {
  return (
    <div className="layout">

      <Sidebar title={title} />

      <div className="layout-body">

        {children}

      </div>

    </div>
  );
}

export default Layout;