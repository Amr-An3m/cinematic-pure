const testimonials = [
    { text: "AETHER STUDIOS redefined our digital presence with unparalleled artistic vision.", author: "Sarah Chen, CEO of Nexus" },
    { text: "The most cinematic experience we've ever integrated into our brand narrative.", author: "Marcus Thorne, Creative Director" },
    { text: "Technical excellence meets pure creative genius. Simply breathtaking.", author: "Elena Rossi, VOGUE Digital" }
];

const contentArea = document.getElementById('content-area');
const videoModal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const closeModal = document.getElementById('close-modal');

// --- Views ---

const views = {
    home: () => `
        <main class="page-transition relative z-20 flex flex-col items-center justify-center min-h-screen pt-20 pb-32 px-6 text-center">
            <div class="max-w-5xl w-full">
                <div class="animate-fade-in-up" style="animation-delay: 0.4s">
                    <span class="inline-block px-4 py-1.5 mb-8 text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.3em] border border-white/10 bg-white/5 backdrop-blur-sm rounded-full text-white/60">
                        Premium Digital Experience
                    </span>
                </div>

                <h1 class="animate-fade-in-up text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tight md:tracking-wide leading-[1.1] md:leading-[0.9] mb-10" style="animation-delay: 0.6s">
                    Crafting <br class="hidden sm:block">
                    <span class="italic font-medium">Cinematic</span> Realities
                </h1>

                <p class="animate-fade-in-up max-w-2xl mx-auto text-base md:text-xl text-white/50 font-light leading-relaxed mb-16 px-4" style="animation-delay: 0.8s">
                    We blend cutting-edge technology with artistic vision to create 
                    unforgettable digital narratives that resonate with global audiences.
                </p>

                <div class="animate-fade-in-up flex flex-col items-center gap-8" style="animation-delay: 1s">
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <div class="flex flex-col items-center gap-4 group/cta">
                            <a href="#" data-route="portfolio" class="group relative px-8 py-4 bg-white text-black rounded-full font-medium overflow-hidden transition-all duration-500 hover:pr-12">
                                <span class="relative z-10">Explore Services</span>
                                <i data-lucide="arrow-right" class="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 w-5 h-5"></i>
                            </a>
                            
                            <div class="flex items-center gap-4 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-500">
                                <a href="#" class="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-white/50 hover:text-white">
                                    <i data-lucide="twitter" class="w-4 h-4"></i>
                                </a>
                                <a href="#" class="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-white/50 hover:text-white">
                                    <i data-lucide="linkedin" class="w-4 h-4"></i>
                                </a>
                            </div>
                        </div>
                        
                        <button id="open-showreel" class="flex items-center gap-3 px-8 py-4 text-white/80 hover:text-white transition-colors group">
                            <div class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all duration-500">
                                <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                            </div>
                            <span class="text-sm font-medium uppercase tracking-widest">Watch Showreel</span>
                        </button>
                    </div>

                    <div id="testimonial-container" class="relative h-32 sm:h-24 w-full max-w-2xl overflow-hidden mt-12 px-4">
                        <!-- Testimonials injected here -->
                    </div>
                </div>
            </div>

            <div class="absolute bottom-12 left-0 w-full px-8 md:px-12 flex items-end justify-between z-30 pointer-events-none">
                <div class="hidden lg:block pointer-events-auto">
                    <div class="text-[9px] uppercase tracking-[0.4em] text-white/30 mb-2">Location</div>
                    <div class="text-[11px] font-light tracking-widest">LONDON / TOKYO / NYC</div>
                </div>

                <div class="flex flex-col items-center gap-4 cursor-pointer group pointer-events-auto">
                    <div class="relative w-[20px] h-[34px] border border-white/10 rounded-full flex justify-center p-1.5 group-hover:border-white/30 transition-all duration-500">
                        <div class="scroll-dot w-[1.5px] h-[5px] bg-white/40 rounded-full"></div>
                    </div>
                </div>

                <div class="hidden lg:block text-right pointer-events-auto">
                    <div class="text-[9px] uppercase tracking-[0.4em] text-white/30 mb-2">Established</div>
                    <div class="text-[11px] font-light tracking-widest">MMXXIV</div>
                </div>
            </div>
        </main>
    `,
    experience: () => `
        <div class="page-transition relative z-20 max-w-7xl mx-auto px-6 py-32">
            <div class="mb-20">
                <span class="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4 block">Our Expertise</span>
                <h2 class="text-4xl md:text-6xl font-light tracking-tight">The Art of <span class="italic">Experience</span></h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div class="p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] transition-all duration-500">
                    <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white/60">
                        <i data-lucide="code" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-xl font-medium mb-4 tracking-tight">Digital Architecture</h3>
                    <p class="text-white/40 font-light leading-relaxed">Building robust, scalable foundations for complex digital ecosystems.</p>
                </div>
                <div class="p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] transition-all duration-500">
                    <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white/60">
                        <i data-lucide="layers" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-xl font-medium mb-4 tracking-tight">Immersive Design</h3>
                    <p class="text-white/40 font-light leading-relaxed">Crafting visual narratives that blur the line between reality and digital.</p>
                </div>
                <div class="p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] transition-all duration-500">
                    <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white/60">
                        <i data-lucide="cpu" class="w-6 h-6"></i>
                    </div>
                    <h3 class="text-xl font-medium mb-4 tracking-tight">Future Tech</h3>
                    <p class="text-white/40 font-light leading-relaxed">Integrating AI and emerging technologies into seamless user experiences.</p>
                </div>
            </div>
        </div>
    `,
    portfolio: () => `
        <div class="page-transition relative z-20 max-w-7xl mx-auto px-6 py-32">
            <div class="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <span class="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4 block">Selected Works</span>
                    <h2 class="text-4xl md:text-6xl font-light tracking-tight">Curated <span class="italic">Gallery</span></h2>
                </div>
                <p class="max-w-md text-white/40 font-light">A collection of narratives that pushed boundaries and redefined expectations.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer">
                    <img src="https://picsum.photos/seed/lumina/1200/800" alt="Lumina" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                        <span class="text-[10px] uppercase tracking-[0.2em] text-white/60 mb-2">Interactive Installation</span>
                        <h3 class="text-2xl font-medium tracking-tight">Lumina</h3>
                    </div>
                </div>
                <div class="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer">
                    <img src="https://picsum.photos/seed/aether/1200/800" alt="Aether" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                        <span class="text-[10px] uppercase tracking-[0.2em] text-white/60 mb-2">Brand Narrative</span>
                        <h3 class="text-2xl font-medium tracking-tight">Aether</h3>
                    </div>
                </div>
                <div class="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer">
                    <img src="https://picsum.photos/seed/nexus/1200/800" alt="Nexus" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                        <span class="text-[10px] uppercase tracking-[0.2em] text-white/60 mb-2">Digital Ecosystem</span>
                        <h3 class="text-2xl font-medium tracking-tight">Nexus</h3>
                    </div>
                </div>
                <div class="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer">
                    <img src="https://picsum.photos/seed/vortex/1200/800" alt="Vortex" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                        <span class="text-[10px] uppercase tracking-[0.2em] text-white/60 mb-2">Cinematic Experience</span>
                        <h3 class="text-2xl font-medium tracking-tight">Vortex</h3>
                    </div>
                </div>
            </div>
        </div>
    `,
    about: () => `
        <div class="page-transition relative z-20 max-w-7xl mx-auto px-6 py-32">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div class="relative aspect-square rounded-2xl overflow-hidden">
                    <img src="https://picsum.photos/seed/studio/1000/1000" alt="Studio" class="w-full h-full object-cover grayscale">
                    <div class="absolute inset-0 bg-black/20"></div>
                </div>
                
                <div>
                    <span class="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4 block">Our Story</span>
                    <h2 class="text-4xl md:text-6xl font-light tracking-tight mb-8">The Visionaries Behind the <span class="italic">Lens</span></h2>
                    <p class="text-white/50 font-light leading-relaxed mb-8 text-lg">
                        Founded in 2024, Aether Studios was born from a simple yet profound realization: the digital world is ready for true cinematic artistry.
                    </p>
                    <p class="text-white/40 font-light leading-relaxed mb-12">
                        We are a collective of designers, developers, and artists dedicated to crafting experiences that don't just function, but feel. Every pixel we place is part of a larger story, every line of code a brushstroke in a digital masterpiece.
                    </p>
                    
                    <div class="grid grid-cols-2 gap-8">
                        <div>
                            <div class="text-3xl font-light mb-2 tracking-tighter">50+</div>
                            <div class="text-[10px] uppercase tracking-[0.2em] text-white/30">Projects Completed</div>
                        </div>
                        <div>
                            <div class="text-3xl font-light mb-2 tracking-tighter">12</div>
                            <div class="text-[10px] uppercase tracking-[0.2em] text-white/30">Global Awards</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    contact: () => `
        <div class="page-transition relative z-20 max-w-7xl mx-auto px-6 py-32">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <span class="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-4 block">Get in Touch</span>
                    <h2 class="text-4xl md:text-6xl font-light tracking-tight mb-8">Let's Create <span class="italic">Something</span> Iconic</h2>
                    <p class="text-white/40 font-light leading-relaxed mb-12 max-w-md">
                        Ready to elevate your digital presence? We're currently accepting new projects and collaborations.
                    </p>
                    
                    <div class="space-y-8">
                        <div class="flex items-center gap-6 group">
                            <div class="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                                <i data-lucide="mail" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <div class="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1">Email</div>
                                <div class="text-lg font-light">hello@aetherstudios.com</div>
                            </div>
                        </div>
                        <div class="flex items-center gap-6 group">
                            <div class="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                                <i data-lucide="map-pin" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <div class="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-1">Studio</div>
                                <div class="text-lg font-light">123 Creative Way, London</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="p-10 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                    <form id="contact-form" class="space-y-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase tracking-[0.2em] text-white/30 ml-1">Name</label>
                                <input type="text" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors" placeholder="John Doe">
                            </div>
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase tracking-[0.2em] text-white/30 ml-1">Email</label>
                                <input type="email" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors" placeholder="john@example.com">
                            </div>
                        </div>
                        <div class="space-y-2">
                            <label class="text-[10px] uppercase tracking-[0.2em] text-white/30 ml-1">Message</label>
                            <textarea rows="5" class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
                        </div>
                        <button type="submit" class="w-full py-4 bg-white text-black rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
                            <i data-lucide="send" class="w-4 h-4"></i>
                            <span>Send Message</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `
};

// --- Router ---

function navigate(route) {
    contentArea.innerHTML = views[route]();
    lucide.createIcons();
    
    // Update active state in nav
    document.querySelectorAll('[data-route]').forEach(link => {
        if (link.getAttribute('data-route') === route) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Special handling for home page (testimonials & showreel)
    if (route === 'home') {
        startTestimonials();
        const openShowreelBtn = document.getElementById('open-showreel');
        if (openShowreelBtn) {
            openShowreelBtn.addEventListener('click', () => {
                videoModal.classList.add('active');
                modalVideo.play();
            });
        }
    }

    window.scrollTo(0, 0);
}

// --- Testimonials ---

let testimonialIndex = 0;
let testimonialInterval;

function startTestimonials() {
    const container = document.getElementById('testimonial-container');
    if (!container) return;

    function updateTestimonial() {
        const item = testimonials[testimonialIndex];
        container.innerHTML = `
            <div class="absolute inset-0 flex flex-col items-center justify-center text-center animate-fade-in-up">
                <p class="text-white/60 italic text-sm md:text-base leading-relaxed mb-3">
                    "${item.text}"
                </p>
                <span class="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/30">
                    — ${item.author}
                </span>
            </div>
        `;
        testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    }

    clearInterval(testimonialInterval);
    updateTestimonial();
    testimonialInterval = setInterval(updateTestimonial, 5000);
}

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    // Navigation events
    document.body.addEventListener('click', (e) => {
        const routeLink = e.target.closest('[data-route]');
        if (routeLink) {
            e.preventDefault();
            const route = routeLink.getAttribute('data-route');
            navigate(route);
        }
    });

    // Modal events
    closeModal.addEventListener('click', () => {
        videoModal.classList.remove('active');
        modalVideo.pause();
    });

    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            videoModal.classList.remove('active');
            modalVideo.pause();
        }
    });

    // Initial navigation
    navigate('home');
});
