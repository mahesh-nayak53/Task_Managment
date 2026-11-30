import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-3 font-medium transition ${
      isActive ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 shrink-0 border-r bg-white p-5">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-gray-400">
        Menu
      </h2>

      <nav className="space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/tasks" className={linkClass}>
          My Tasks
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
