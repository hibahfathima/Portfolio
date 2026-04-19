import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import work1 from '../assets/work1.png';
import work2 from '../assets/work2.png';
import work3 from '../assets/work3.png';

const Work = () => {
    const projects = [
        {
            title: "Business Website",
            description: "A fast and responsive business website featuring a clean UI, allowing clients to view services easily.",
            image: work1,
            tech: ["React.js", "Tailwind CSS"],
            link: "https://floraflorrist.netlify.app/"
        },
        {
            title: "Landing Page",
            description: "A beautiful, content-focused and highly-converting landing page optimized for performance and speed.",
            image: work2,
            tech: ["React.js", "Tailwind CSS"],
            link: "#"
        },
        {
            title: "E-Commerce",
            description: "A fully functional online store designed to sell physical products securely, built using WordPress.",
            image: work3,
            tech: ["WordPress", "WooCommerce"],
            link: "#"
        }
    ];

    return (
        <section id="works" className="min-h-screen py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden border-t border-white/5">
            {/* Background glowing blob */}
            <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto w-full">
                {/* Section Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center justify-center text-center mb-16 md:mb-24"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6">
                        Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">Works</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mb-6"></div>
                    <p className="text-lg text-white/50 max-w-2xl font-light">
                        Here are some of my recent web development projects. I focus on creating clean, responsive, and user-friendly websites for real-world clients.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                            className="group flex flex-col bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:bg-white/10 transition-colors duration-500 shadow-xl backdrop-blur-sm"
                        >
                            {/* Image Link Container */}
                            <a 
                                href={project.link} 
                                className="relative h-64 overflow-hidden block"
                            >
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 text-white">
                                        <FaExternalLinkAlt size={24} />
                                    </div>
                                </div>
                            </a>

                            {/* Content Block */}
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-white/50 font-light leading-relaxed mb-6 flex-grow">
                                    {project.description}
                                </p>
                                
                                {/* Tech Used */}
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech, techIdx) => (
                                        <span 
                                            key={techIdx} 
                                            className="px-3 py-1 text-xs font-semibold rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;