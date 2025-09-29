import { Link } from "react-router";

const AboutPreview = () => {
    return (
        <section className="mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-gray-900">
            <div className="relative inline-block w-fit h-fit">
                {/* Glow background */}
                <div className="absolute inset-0 rounded-full bg-cyan-400 blur-2xl opacity-40"></div>

                {/* Gradient border */}
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 p-[3px]">
                    <img
                     src="/images/profile.jpg"
                     alt="profile"
                     className="w-full h-full rounded-full object-cover"
                    />
                </div>
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white mb-2">About Me</h2>
                <p className="text-gray-200 mb-4 max-w-4xl">
                    I enjoy creating user-friendly sites, and growing my knowledge of modern web development
                </p>
                <Link to='./about' className="inline-block text-cyan-400 hover:underline text-sm">
                    Learn More About Me
                </Link>
            </div>
        </section>
    );
}
 
export default AboutPreview;