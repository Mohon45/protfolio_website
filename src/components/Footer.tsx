import { motion } from "framer-motion";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-8 border-t border-border/50">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-4"
                >
                    {/* Logo */}
                    <a
                        href="#home"
                        className="font-mono text-lg font-bold text-gradient"
                    >
                        &lt; MOHON /&gt;
                    </a>

                    {/* Copyright */}
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                        © {currentYear} Dev Mohon
                    </p>

                    {/* Back to top */}
                    <motion.button
                        onClick={() =>
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }
                        whileHover={{ y: -3 }}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                        Back to top ↑
                    </motion.button>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
