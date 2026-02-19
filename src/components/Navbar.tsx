import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = (href: string) => {
        setIsOpen(false);
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
    };

    const handleDownloadResume = () => {
        // Create a link to download the resume
        const link = document.createElement("a");
        link.href = "/MD_MOHON_FULLSTACK_DEVELOPER_RESUME.pdf";
        link.download = "MD_MOHON_FULLSTACK_DEVELOPER_RESUME.pdf";
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 right-0 z-50 glass-card"
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <motion.a
                        href="#home"
                        onClick={(e) => {
                            e.preventDefault();
                            handleScroll("#home");
                        }}
                        whileHover={{ scale: 1.05 }}
                        className="font-mono text-xl font-bold text-gradient"
                    >
                        &lt; MOHON /&gt;
                    </motion.a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {navItems.map((item, index) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleScroll(item.href);
                                }}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -2 }}
                                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
                            >
                                {item.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </motion.a>
                        ))}
                    </div>

                    {/* Resume Button */}
                    <div className="hidden md:block">
                        <Button
                            variant="hero"
                            size="sm"
                            className="gap-2"
                            onClick={handleDownloadResume}
                        >
                            <Download className="w-4 h-4" />
                            Download Resume
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-foreground"
                    >
                        {isOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                <motion.div
                    initial={false}
                    animate={
                        isOpen
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                    }
                    className="md:hidden overflow-hidden"
                >
                    <div className="py-4 space-y-4">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleScroll(item.href);
                                }}
                                className="block text-muted-foreground hover:text-primary transition-colors"
                            >
                                {item.name}
                            </a>
                        ))}
                        <Button
                            variant="hero"
                            size="sm"
                            className="w-full gap-2"
                            onClick={handleDownloadResume}
                        >
                            <Download className="w-4 h-4" />
                            Download Resume
                        </Button>
                    </div>
                </motion.div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
