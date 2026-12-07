import { Outlet, Route, Routes } from "react-router";
import SignupPage from "./pages/auth/signup.page";
import SigninPage from "./pages/auth/signin.page";
import ForgotPasswordPage from "./pages/auth/forgot-password.page";
import HomePage from "./pages/home.page";
import PublicationPage from "./pages/publication.page";
import NavbarTop from "./components/navBar/navbar-top";
import NavbarBottom from "./components/navBar/navbar-bottom";

//pour ne mettre les navbars que sur les pages qui en ont besoin, le Outlet correspond aux routes indiquées dans <Route element={<MainLayout />}>
function MainLayout() {
    return (
        <>
            <NavbarTop />
            <main className="pb-16"><Outlet/></main>
            <NavbarBottom />
        </>
    );
}

export default function App() {
    return (
        <Routes>
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/signin" element={<SigninPage />} />
            <Route path="/forgotpassword" element={<ForgotPasswordPage />} />

            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route
                    path="/publication/:postId"
                    element={<PublicationPage />}
                />
            </Route>
        </Routes>
    );
}
