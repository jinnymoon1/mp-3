import { Outlet } from "react-router-dom";
import Header from "./Header";
import Nav from "./Nav.tsx";
import Footer from "./Footer";

export default function AppLayout() {
    return (
        <>
            <Header />
            <div style={{ display: "flex" }}>
                <Nav />
                <main style={{ width: "100%", padding: "16px" }}>
                    <Outlet />
                </main>
            </div>
            <Footer />
        </>
    );
}