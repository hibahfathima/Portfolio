import { motion } from 'framer-motion';
import aboutImage from '../assets/about_image.png';

const About = () => {
    const skills = [
        "React.js", "WordPress", "Node.js", "Express.js", 
        "MongoDB", "Tailwind CSS", "JavaScript (ES6+)", "Git & GitHub"
    ];

    return (
        <section id="about" className="min-h-screen py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden text-white border-t border-white/5">
            {/* Background glowing blob */}
            <div className="absolute top-1/2 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 -translate-y-1/2" />
            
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
                        Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">My Journey</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Image Card */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full max-w-lg mx-auto lg:max-w-none"
                    >
                        {/* Nested Container for highly premium look */}
                        <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.15)] bg-white/5 p-3 backdrop-blur-sm group">
                            <div className="overflow-hidden rounded-[1.5rem]">
                                <img 
                                    src={aboutImage} 
                                    alt="Developer Workspace" 
                                    className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none rounded-[2rem]" />
                        </div>

                        {/* Floating Decoration Stats */}
                        <motion.div 
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-6 -right-2 md:-bottom-8 md:-right-8 z-20 bg-slate-900 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl"
                        >
                            <p className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">100%</p>
                            <p className="text-white/60 font-medium text-xs md:text-sm mt-1">Client Satisfaction</p>
                        </motion.div>
                    </motion.div>

                    {/* Right: Text and Skills Map */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col gap-6"
                    >
                        <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                            I'm a passionate developer specializing in React & WordPress.
                        </h3>
                        
                        <p className="text-base md:text-lg text-white/50 leading-relaxed font-light mt-2">
                            I thrive on solving complex problems and transforming ideas into high-performance digital experiences. My expertise spans building highly dynamic and interactive front-end applications with React, as well as crafting rich, customizable, and easy-to-manage websites powered by WordPress.
                        </p>

                        <p className="text-base md:text-lg text-white/50 leading-relaxed font-light">
                            Whether I'm developing entirely custom React applications from scratch or setting up scalable CMS solutions for clients, I bring a detail-oriented approach and an unyielding commitment to both front-end aesthetics and backend reliability.
                        </p>

                        {/* Skills Grid */}
                        <div className="mt-8">
                            <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                                <span className="w-10 h-px bg-gradient-to-r from-blue-500 to-cyan-400 block"></span>
                                My Core Tech Stack
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {skills.map((skill, idx) => (
                                    <motion.div 
                                        key={idx}
                                        whileHover={{ y: -3, backgroundColor: 'rgba(56, 189, 248, 0.1)', borderColor: 'rgba(56, 189, 248, 0.4)' }}
                                        className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 text-sm font-medium transition-all duration-300 cursor-default backdrop-blur-md shadow-lg shadow-black/20"
                                    >
                                        {skill}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;