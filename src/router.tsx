import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./components/AppLayout";

import Home from "./pages/Home";
import Education from "./pages/Education";
import Experience from "./pages/Experience";
import Achievements from "./pages/Achievements";
import Certifications from "./pages/Certifications";
import Projects from "./pages/Projects";
import References from "./pages/References";
import Credits from "./pages/Credits";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        errorElement: <NotFound />,
        children: [
            { index: true, element: <Home /> },
            { path: "education", element: <Education /> },
            { path: "experience", element: <Experience /> },
            { path: "achievements", element: <Achievements /> },
            { path: "certifications", element: <Certifications /> },
            { path: "projects", element: <Projects /> },
            { path: "references", element: <References /> },
            { path: "credits", element: <Credits /> },
            { path: "*", element: <NotFound /> },
        ],
    },
]);