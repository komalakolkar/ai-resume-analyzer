import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import SideBar from "../components/layout/SideBar";

const MainLayout = () => {
  return (
    <div className="layout">
      <Header/>
      <div className="content-wrapper">
        <SideBar/>
        <main className="main-content">
          <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default MainLayout;