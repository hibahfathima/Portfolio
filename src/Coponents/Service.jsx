import { motion } from 'framer-motion';
import { FaLaptopCode, FaBriefcase, FaShoppingCart, FaServer, FaChartLine, FaReact, FaWordpress } from 'react-icons/fa';
import serviceImage from '../assets/services_bg.png';

const Service = () => {
    const services = [
        {
            title: "Portfolio Websites",
            description: "Showcase your work and establish your personal brand with a stunning, high-performance custom portfolio.",
            icon: FaLaptopCode,
            color: "from-blue-400 to-cyan-400"
        },
        {
            title: "Business Websites",
            description: "Scale your company with professional, SEO-optimized, and lightning-fast corporate websites designed to convert.",
            icon: FaBriefcase,
            color: "from-purple-500 to-pink-500"
        },
        {
            title: "E-Commerce Stores",
            description: "Sell your products online effortlessly with secure, highly customized, and scalable web storefronts.",
            icon: FaShoppingCart,
            color: "from-emerald-400 to-teal-500"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="service" className="min-h-screen py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden border-t border-white/5">
            {/* Background glowing blob */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />
            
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
                        Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Services</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6"></div>
                    <p className="text-lg text-white/50 max-w-2xl font-light">
                        Delivering end-to-end digital solutions powered by modern web technologies. From concept to deployment, I handle it all.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    
                    {/* Left Panel: Tech Stack & Hosting Anchor */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 relative rounded-[2rem] overflow-hidden group border border-white/10 shadow-2xl p-8 flex flex-col justify-end min-h-[400px] lg:min-h-[500px]"
                    >
                        {/* Beautiful Background Image */}
                        <img 
                            src={serviceImage} 
                            alt="Web Development Services" 
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-40 z-0"
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-10" />

                        <div className="relative z-20 mt-auto">
                            <h3 className="text-3xl font-black text-white mb-4 leading-tight">
                                Built to <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Perform.</span>
                            </h3>
                            <p className="text-white/60 mb-8 leading-relaxed font-light">
                                I specialize in crafting solutions using the ultimate tools: custom highly-interactive applications in <strong className="text-white">React</strong> and highly manageable, SEO-rich sites via <strong className="text-white">WordPress</strong>.
                            </p>
                            
                            <div className="flex flex-col gap-3">
                                {/* Hosting Highlight */}
                                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-start gap-4">
                                    <div className="mt-1 w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white shrink-0 shadow-lg">
                                        <FaServer size={18} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold mb-1">End-to-End Hosting</h4>
                                        <p className="text-white/50 text-sm leading-relaxed">
                                            I provide complete hosting deployment and ongoing server management for all projects.
                                        </p>
                                    </div>
                                </div>

                                {/* SEO Highlight */}
                                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-start gap-4">
                                    <div className="mt-1 w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 flex items-center justify-center text-white shrink-0 shadow-lg">
                                        <FaChartLine size={18} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold mb-1">Basic SEO Included</h4>
                                        <p className="text-white/50 text-sm leading-relaxed">
                                            Your website is delivered fully optimized with foundational SEO out of the box to rank faster.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Panel: Service Cards Grid */}
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="lg:col-span-7 flex flex-col gap-6"
                    >
                        {services.map((service, idx) => (
                            <motion.div 
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-[2rem] p-8 transition-all duration-300 flex flex-col md:flex-row items-start md:items-center gap-6"
                            >
                                <div className={`w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br ${service.color} p-[1px] shadow-lg shadow-black/20`}>
                                    <div className="w-full h-full bg-[#0a0a0a] rounded-2xl flex items-center justify-center text-white text-2xl group-hover:bg-transparent transition-colors">
                                        <service.icon className="text-white drop-shadow-md" />
                                    </div>
                                </div>
                                
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                                    <p className="text-white/50 leading-relaxed font-light text-sm md:text-base">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Service;