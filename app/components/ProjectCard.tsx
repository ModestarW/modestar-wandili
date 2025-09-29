import type { Project } from "~/types";
import { Link } from "react-router";

const ProjectCard = ({ project }: {project:Project}) => {
    return ( 
        <Link className="block transform transition duration-300 hover:scale-[1.02]" to={`/projects/${project.documentId}`}>
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 p-[1px] rounded-lg">
                <div className="bg-gray-800 rounded-lg overflow-hidden shadow-sm transition hover:shadow-md hover:-rotate-1">
                        <img src={project.image}
                            alt={project.title}
                            className='w-full h-40 object-cover' />
                        <div className="p-5">
                            <h3 className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-1">
                                {project.title}
                            </h3>
                            <p className="text-sm text-gray-300 mb-2">
                                {project.description}
                            </p>
                            <div className="flex justify-between items-center text-sm text-gray-400">
                                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-500/20 text-blue-300">{project.category}</span>
                                <span>{new Date(project.date).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
            </div>
        </Link>
     );
}
 
export default ProjectCard;