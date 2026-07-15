import { NavLink } from "react-router-dom";
const SideBar = () => {
  return(
    <aside className="sidebar">
      <ul>
        <li>
          <NavLink to="/">Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/">Upload Resume</NavLink>
        </li>
        <li>
          <NavLink to="/">History</NavLink>
        </li>
        <li>
          <NavLink to="/">Settings</NavLink>
        </li>
      </ul>
    </aside>
  )
}
export default SideBar;