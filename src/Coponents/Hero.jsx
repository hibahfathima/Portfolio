import { motion } from 'framer-motion';
import heroImage from '../assets/image1.jpeg';
import { FaGithub, FaLinkedin, FaWhatsapp, FaArrowRight } from 'react-icons/fa';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 md:px-12 relative overflow-hidden bg-[#050505]">
            {/* Extremely subtle grid background effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

            {/* Glowing Accent */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] -z-10 mix-blend-screen" />
            
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
                {/* Left Content Span */}
                <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="lg:col-span-7 flex flex-col gap-8 order-2 lg:order-1"
                >
                    {/* Availability Pill */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 w-max backdrop-blur-md"
                    >
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-white/80 text-sm md:text-base font-medium tracking-wide">Available for freelance work</span>
                    </motion.div>
                    
                    <h1 className="text-6xl md:text-[5.5rem] lg:text-[6.5rem] font-black leading-[1.05] tracking-tighter text-white">
                        Freelance <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                            Web Developer.
                        </span>
                    </h1>
                    
                    <p className="text-lg md:text-2xl text-white/50 max-w-xl font-light leading-relaxed">
                        I build modern, scalable, and visually stunning digital experiences that help brands stand out in a crowded space.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-4">
                        <motion.a 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#works"
                            className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 transition-colors"
                        >
                            See My Work
                            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                        
                        {/* Social Links Box */}
                        <div className="flex items-center gap-6 px-8 py-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                            {[
                                { Icon: FaGithub, href: '#' },
                                { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/hibafathima316' },
                                { Icon: FaWhatsapp, href: 'https://wa.me/919497335901' }
                            ].map((social, idx) => (
                                <motion.a 
                                    key={idx}
                                    whileHover={{ y: -3, color: '#38bdf8' }}
                                    href={social.href} 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/60 text-2xl transition-colors"
                                >
                                    <social.Icon />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Right Image Span */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="lg:col-span-5 relative flex justify-center lg:justify-end order-1 lg:order-2"
                >
                    {/* Fancy Image Container */}
                    <div className="relative w-[320px] h-[400px] md:w-[450px] md:h-[550px]">
                        {/* Backdrop element for depth */}
                        <motion.div 
                            animate={{ rotate: [0, 5, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-[2.5rem] opacity-30 blur-2xl z-0"
                        ></motion.div>
                        
                        {/* Main Image Base */}
                        <div className="relative w-full h-full bg-slate-900 rounded-[2.5rem] p-2 border border-white/10 z-10 shadow-2xl overflow-hidden group">
                            <img 
                                src={heroImage} 
                                alt="Freelance Web Developer" 
                                className="w-full h-full object-cover rounded-[2rem] grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                            />
                            {/* Overlay Gradient inside image */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none rounded-[2rem] opacity-80" />
                        </div>

                        {/* Floating decorative elements */}
                        <motion.div 
                            animate={{ y: [-15, 15, -15] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-10 -left-6 md:-left-12 z-20 bg-[#0a0a0a]/80 backdrop-blur-lg border border-white/10 p-4 rounded-2xl shadow-2xl"
                        >
                            <span className="text-3xl md:text-4xl drop-shadow-lg">💻</span>
                        </motion.div>
                        
                        <motion.div 
                            animate={{ y: [15, -15, 15] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-20 -right-6 md:-right-8 z-20 bg-[#0a0a0a]/80 backdrop-blur-lg border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center justify-center gap-3"
                        >
                            <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
                            <span className="text-white font-bold tracking-wider text-sm">CODE</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
export default Hero