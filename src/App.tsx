import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Achievements from "./pages/Achievements";
import Certifications from "./pages/Certifications";
import Projects from "./pages/Projects";
import References from "./pages/References";
import Credits from "./pages/Credits";
import NotFound from "./pages/NotFound";
import { createBrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import styled from "styled-components";

const StyledWrapper = styled.div`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    background-color: ${({ theme }) => theme.colors.bg};
    min-height: 100vh;
`;

const StyledContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;

    @media screen and (max-width: 750px) {
        flex-direction: column;
    }
`;

function Root() {
    return (
        <StyledWrapper>
            <Header />
            <StyledContainer>
                <Nav />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/education" element={<Education />} />
                    <Route path="/experience" element={<Experience />} />
                    <Route path="/achievements" element={<Achievements />} />
                    <Route path="/certifications" element={<Certifications />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/references" element={<References />} />
                    <Route path="/credits" element={<Credits />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </StyledContainer>
            <Footer />
        </StyledWrapper>
    );
}

const router = createBrowserRouter([{ path: "*", Component: Root }]);

export default function App() {
    return <RouterProvider router={router} />;
}