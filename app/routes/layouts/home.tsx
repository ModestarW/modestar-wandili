import { Outlet } from "react-router";
import Navbar from "~/components/Navbar";
import Hero from "~/components/Hero";

const HomeLayout = () => {
    return (
        <>
            <header className="relative bg-[url('/images/portfolio-header-image.png')] bg-cover bg-center h-[80vh]">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent"></div>
                <div className="relative z-10">
                    <Navbar variant="transparent" />  
                    <Hero name="Modestar" />
                </div>
            </header>
            <section className="max-w-6xl mx-auto px-6 my-8">
                <Outlet />
            </section>
        </>
    );
}

export default HomeLayout;