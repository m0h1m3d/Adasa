import { Outlet } from "react-router-dom";
// import Footer from "../Components/Footer";
import Nav from "../Components/Nav";

export default function Laytout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
    <Nav />
    <Outlet />
    {/* <Footer /> */}
    </div>
  )
}