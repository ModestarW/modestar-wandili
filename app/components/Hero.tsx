import { Link } from 'react-router';

type HeroProps = {
    name?: string;
    text?: string;
}

const Hero: React.FC<HeroProps> = ({name = '[NAME]', text ='Developer-in-progress with a passion for building unique and functional websites.'}) => {
    return ( 
        <header className="text-center py-20 px-4 text-white transition-colors duration-300">
            <h2 className="text-4xl font-bold mb-4">
                Hello, I'm <span className='text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400'>{name}</span> 👋🏽
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-6">
                {text}
            </p>
            <div className="flex justify-center gap-4">
                <Link to='/projects' className='bg-gradient-to-r from-cyan-600 to-blue-900 text-white px-6 py-2 rounded hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 transition'>View Projects</Link>

                <Link to='/contact' className='border border-blue-500 text-cyan-400 px-6 py-2 rounded hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-900 hover:text-white transition'>
                    Contact Me
                </Link>
            </div>
        </header>
     );
}
 
export default Hero;