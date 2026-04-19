import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaSpinner, FaCheckCircle } from 'react-icons/fa';
import * as yup from 'yup';
import { contactSchema } from '../validation';

const Contact = () => {
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const handleBlur = async (e) => {
        const { name, value } = e.target;
        try {
            // Validate the individual field value against its schema rule
            const fieldSchema = yup.reach(contactSchema, name);
            await fieldSchema.validate(value);
            
            // Clear error if valid
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        } catch (err) {
            // Set error message if invalid
            setErrors((prev) => ({
                ...prev,
                [name]: err.message
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatusMessage("");
        setErrors({});
        setIsSuccess(false);

        const formElement = e.target;
        const formData = new FormData(formElement);
        const formValues = Object.fromEntries(formData.entries());

        try {
            // 1. Validate Form using the Yup schema
            await contactSchema.validate(formValues, { abortEarly: false });

            // 2. Append Web3Forms required access key
            formData.append("access_key", "a91610c7-856a-4d73-9f1a-36663bf0d0f9");

            // 3. Submit data to Web3Forms
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setIsSuccess(true);
                setStatusMessage("Message sent successfully! I will get back to you soon.");
                formElement.reset(); // clear form inputs
            } else {
                setStatusMessage(data.message || "Something went wrong. Please try again.");
            }

        } catch (err) {
            // Catch Validation Errors from Yup
            const validationErrors = {};
            if (err.inner) {
                err.inner.forEach((error) => {
                    validationErrors[error.path] = error.message;
                });
            }
            setErrors(validationErrors);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="min-h-screen py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden border-t border-white/5">
            {/* Background glowing blob */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] -z-10" />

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
                        Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Together</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mb-6"></div>
                    <p className="text-lg text-white/50 max-w-2xl font-light">
                        Ready to start your new project? Fill out the form below and let me know how I can help bring your vision to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                    
                    {/* Left Panel: Contact Info */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-4 flex flex-col gap-8"
                    >
                        <h3 className="text-3xl font-bold text-white mb-2">Get In Touch</h3>
                        <p className="text-white/60 mb-4 leading-relaxed font-light">
                            Whether you need a sleek landing page, a robust business website, or a custom e-commerce solution—I am ready to build it. Reach out today!
                        </p>

                        <div className="flex flex-col gap-4 mt-auto">
                            <a href="mailto:hibaf316@gmail.com" className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors cursor-pointer block">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Email Me</p>
                                    <p className="text-white font-medium group-hover:text-pink-400 transition-colors">hibaf316@gmail.com</p>
                                </div>
                            </a>
                            <a href="tel:+919497335901" className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors cursor-pointer block">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Call Me</p>
                                    <p className="text-white font-medium group-hover:text-purple-400 transition-colors">+91 9497335901</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Location</p>
                                    <p className="text-white font-medium">Remote / Worldwide</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Panel: Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-8"
                    >
                        <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 p-8 md:p-10 shadow-2xl flex flex-col gap-6 w-full h-full justify-between relative overflow-hidden">
                            
                            {/* Success Overlay state! */}
                            {isSuccess && (
                                <motion.div 
                                    initial={{ opacity: 0 }} 
                                    animate={{ opacity: 1 }} 
                                    className="absolute inset-0 z-20 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-8 rounded-[2rem]"
                                >
                                    <FaCheckCircle className="text-green-500 text-6xl mb-4" />
                                    <h3 className="text-2xl font-bold text-white mb-2">Proposal Requested!</h3>
                                    <p className="text-white/70">{statusMessage}</p>
                                    <button 
                                        type="button" 
                                        onClick={() => setIsSuccess(false)}
                                        className="mt-6 px-6 py-2 bg-white/10 border border-white/20 rounded-full text-white hover:bg-white/20 transition-colors"
                                    >
                                        Send Another
                                    </button>
                                </motion.div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="name" className="text-white/70 text-sm font-medium ml-1">Full Name</label>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        name="name"
                                        placeholder="John Doe"
                                        onBlur={handleBlur}
                                        className={`w-full bg-[#0a0a0a] border rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 transition-all font-light ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-pink-500 focus:ring-pink-500'}`} 
                                    />
                                    {errors.name && <span className="text-red-400 text-xs ml-1">{errors.name}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email" className="text-white/70 text-sm font-medium ml-1">Email Address</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="email"
                                        placeholder="john@example.com"
                                        onBlur={handleBlur}
                                        className={`w-full bg-[#0a0a0a] border rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 transition-all font-light ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-pink-500 focus:ring-pink-500'}`} 
                                    />
                                    {errors.email && <span className="text-red-400 text-xs ml-1">{errors.email}</span>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="mobile" className="text-white/70 text-sm font-medium ml-1">Mobile Number</label>
                                    <input 
                                        type="tel" 
                                        id="mobile" 
                                        name="mobile"
                                        placeholder="+1 (123) 456-7890"
                                        onBlur={handleBlur}
                                        className={`w-full bg-[#0a0a0a] border rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 transition-all font-light ${errors.mobile ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-purple-500 focus:ring-purple-500'}`} 
                                    />
                                    {errors.mobile && <span className="text-red-400 text-xs ml-1">{errors.mobile}</span>}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="service" className="text-white/70 text-sm font-medium ml-1">Service Needed</label>
                                    <div className="relative">
                                        <select 
                                            id="service" 
                                            name="service"
                                            defaultValue=""
                                            onBlur={handleBlur}
                                            className={`w-full bg-[#0a0a0a] border rounded-xl px-5 py-4 text-white appearance-none focus:outline-none focus:ring-1 transition-all font-light ${errors.service ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-purple-500 focus:ring-purple-500'}`}
                                        >
                                            <option value="" disabled className="text-white/30">Select a Service...</option>
                                            <option value="Portfolio Website" className="bg-[#111] text-white py-2">Portfolio Website</option>
                                            <option value="Business Website" className="bg-[#111] text-white py-2">Business Website</option>
                                            <option value="Landing Page" className="bg-[#111] text-white py-2">Landing Page</option>
                                            <option value="Other" className="bg-[#111] text-white py-2">Other</option>
                                        </select>
                                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-white/50">
                                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                        </div>
                                    </div>
                                    {errors.service && <span className="text-red-400 text-xs ml-1">{errors.service}</span>}
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-white/70 text-sm font-medium ml-1">Additional Details (Optional)</label>
                                <textarea 
                                    id="message" 
                                    name="message"
                                    rows="4" 
                                    placeholder="Tell me a bit more about your project..."
                                    onBlur={handleBlur}
                                    className={`w-full bg-[#0a0a0a] border rounded-xl px-5 py-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 transition-all resize-none ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-purple-500 focus:ring-purple-500'}`} 
                                ></textarea>
                                {errors.message && <span className="text-red-400 text-xs ml-1">{errors.message}</span>}
                            </div>

                            {!isSuccess && statusMessage && (
                                <p className="text-red-400 font-medium text-center">{statusMessage}</p>
                            )}

                            <button 
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none transition-all flex items-center justify-center gap-2 uppercase tracking-wide"
                            >
                                {isSubmitting ? (
                                    <>
                                        <FaSpinner className="animate-spin" /> Submitting...
                                    </>
                                ) : (
                                    "Send Proposal Request"
                                )}
                            </button>

                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;