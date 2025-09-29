const AboutPage = () => {
    return ( 
        <div className="relative max-w-5xl mx-auto px-6 py-16 bg-gray-900 overflow-hidden">
            <div className="absolute bottom-0 left-0 w-full h-40">
                <div className="aurora-border"></div>
            </div>
            <div className="relative z-10">
                {/* Intro */}
                <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
                    <div className="relative inline-block w-fit h-fit">
                        {/* Glow background */}
                        <div className="absolute inset-0 rounded-full bg-cyan-400 blur-2xl opacity-40"></div>
                        {/* Gradient Border */}
                        <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 p-[3px]">
                            <img
                             src="/images/profile.jpg"
                             alt="profile"
                             className="w-full h-full rounded-full object-cover"
                            />
                        </div>    
                    </div>
                    <div className="pt-6">
                        <h1 className="text-3xl font-bold text-white mb-2">
                            Hello, I am Modestar 
                        </h1>
                        <p className="text-gray-300 text-lg">
                            I'm a self taught developer with a love for building user-friendly sites, and exploring new web tech
                        </p>
                    </div>
                </div>
                {/* Bio Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold text-white mb-4">
                        How I Became a Developer
                    </h2>
                    <p className="text-gray-300 leading-relaxed mb-2">
                        I am a self-taught web developer with a lifelong love for tech, but for years I dismissed programming as something for people with special mental abilities. My first attempt at web development, was in 2019 when I created a simple WordPress website for a family member. I was happy to see it go live, but still craved the challenge of developing something from scratch.  
                    </p>

                    <p className="text-gray-300 leading-relaxed mb-2">
                         I have had a few false starts where I would jump between python, java, and C#, but eventually returned to HTML CSS and JavaScript with a fresh determination to commit to progress. 
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                         I have made coding a daily habit and what I once thought was impossible has now become my passion. These days, I enjoy building responsive, user-friendly sites, and enjoy learning about new web technologies.  
                    </p>
                </div>
                {/* Tech Stack */}
                    <h2 className="text-2xl font-semibold text-white mb-4">
                        🚀 Tech I Use
                    </h2>
                    <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
                        {[
                            'React',
                            'JavaScript',
                            'Tailwind CSS',
                            'Bootstrap',
                            'PostgreSQL',
                        ].map((tech) => (
                            <li key={tech} className='bg-gray-200 bg-gray-700 px-3 py-1 rounded-md'>
                                {tech}
                            </li>
                        ))}
                    </ul>
            </div>
        </div>
     );
}
 
export default AboutPage;