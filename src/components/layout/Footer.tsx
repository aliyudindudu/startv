export function Footer() {
    return (
        <footer className="py-12 bg-black border-t border-white/10">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-8">
                <div>
                    <h2 className="text-2xl font-bold text-star-yellow italic mb-4">STARTV</h2>
                    <p className="text-xs text-white/40 max-w-xs">
                        Your ultimate destination for the complete Star Wars universe.
                    </p>
                </div>

                <div className="flex gap-16 text-xs text-white/50">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-white font-bold uppercase tracking-widest">About the Galaxy</h3>
                        <a href="#" className="hover:text-white transition-colors">About Us</a>
                        <a href="#" className="hover:text-white transition-colors">Career</a>
                        <a href="#" className="hover:text-white transition-colors">Press</a>
                        <a href="#" className="hover:text-white transition-colors">Blog</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-white font-bold uppercase tracking-widest">Legal</h3>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h3 className="text-white font-bold uppercase tracking-widest">Support</h3>
                        <a href="#" className="hover:text-white transition-colors">Help Center</a>
                        <a href="#" className="hover:text-white transition-colors">Contact Us</a>
                        <a href="#" className="hover:text-white transition-colors">Supported Devices</a>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/5 text-center text-[10px] text-white/30">
                May the Force be with you. Always.
            </div>
        </footer>
    );
}
