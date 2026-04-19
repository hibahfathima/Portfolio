import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const Navbar = () => {
    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Service', href: '#service' },
        { name: 'Works', href: '#works' },
        { name: 'Testimonial', href: '#testimonial' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-slate-950/60 border-b border-white/5"
        >
            <div className="flex items-center cursor-pointer">
                <img src={logo} alt="Logo" className="h-10 md:h-10 w-auto object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" />
            </div>

            <ul className="hidden md:flex items-center gap-8">
                {navLinks.map((link, index) => (
                    <motion.li
                        key={index}
                        whileHover={{ scale: 1.1, color: '#60a5fa' }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <a href={link.href} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                            {link.name}
                        </a>
                    </motion.li>
                ))}
            </ul>

            <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:block px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-shadow"
            >
                Hire Me
            </motion.a>

            {/* Mobile Menu Icon Placeholder */}
            <div className="md:hidden text-white text-2xl cursor-pointer hover:text-blue-400 transition-colors">
                &#9776;
            </div>
        </motion.nav>
    )
}
export default Navbar