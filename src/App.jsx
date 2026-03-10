import React, { useEffect, useRef, useState } from 'react';
import { ScanFace } from 'lucide-react';

function App() {
    const cursorRef = useRef(null);
    const [activeModal, setActiveModal] = useState(null);

    useEffect(() => {
        // Custom Cursor
        const handleMouseMove = (e) => {
            if (cursorRef.current) {
                cursorRef.current.style.left = e.clientX + 'px';
                cursorRef.current.style.top = e.clientY + 'px';
            }
        };

        const handleMouseDown = () => {
            if (cursorRef.current) cursorRef.current.style.transform = 'scale(0.8)';
        };

        const handleMouseUp = () => {
            if (cursorRef.current) cursorRef.current.style.transform = 'scale(1)';
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);

        // Hover effects for cursor - apply to static elements only
        const links = document.querySelectorAll('a, button, input, textarea');
        const handleMouseEnter = () => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = 'scale(2)';
                cursorRef.current.style.background = 'rgba(0, 242, 254, 0.3)';
            }
        };
        const handleMouseLeave = () => {
            if (cursorRef.current) {
                cursorRef.current.style.transform = 'scale(1)';
                cursorRef.current.style.background = 'var(--primary)';
            }
        };

        links.forEach(link => {
            link.addEventListener('mouseenter', handleMouseEnter);
            link.addEventListener('mouseleave', handleMouseLeave);
        });

        // Intersection Observer for Scroll Reveals
        const revealOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        document.querySelectorAll('.reveal-up').forEach(el => {
            revealObserver.observe(el);
        });

        // Smooth Scrolling for Nav Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Glitch Effect Randomization
        const glitchText = document.querySelector('.glitch');
        let glitchInterval;
        if (glitchText) {
            glitchInterval = setInterval(() => {
                glitchText.style.setProperty('--glitch-offset', Math.random() * 5 + 'px');
            }, 100);
        }

        // Magnetic Buttons
        const magneticBtns = document.querySelectorAll('.btn');
        const handleBtnMouseMove = (e) => {
            const btn = e.currentTarget;
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        };
        const handleBtnMouseLeave = (e) => {
            e.currentTarget.style.transform = 'translate(0, 0)';
        };
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', handleBtnMouseMove);
            btn.addEventListener('mouseleave', handleBtnMouseLeave);
        });

        // Tilt Effect for Project Cards
        const cards = document.querySelectorAll('.project-card');
        const handleCardMouseMove = (e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (centerY - y) / 10;
            const rotateY = (x - centerX) / 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        };
        const handleCardMouseLeave = (e) => {
            e.currentTarget.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        };
        cards.forEach(card => {
            card.addEventListener('mousemove', handleCardMouseMove);
            card.addEventListener('mouseleave', handleCardMouseLeave);
        });

        // Navbar background change on scroll
        const handleScroll = () => {
            const header = document.querySelector('header');
            if (header) {
                if (window.scrollY > 50) {
                    header.style.background = 'rgba(5, 5, 5, 0.8)';
                } else {
                    header.style.background = 'transparent';
                }
            }
        };
        window.addEventListener('scroll', handleScroll);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
            links.forEach(link => {
                link.removeEventListener('mouseenter', handleMouseEnter);
                link.removeEventListener('mouseleave', handleMouseLeave);
            });
            if (glitchInterval) clearInterval(glitchInterval);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const openModal = (id) => {
        setActiveModal(id);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setActiveModal(null);
        document.body.style.overflow = 'auto';
    };

    return (
        <>
            <div id="custom-cursor" ref={cursorRef}></div>
            <div className="bg-gradient"></div>

            <header>
                <nav>
                    <div className="logo">WAY TO DREAM<span>.</span></div>
                    <ul className="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Work</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                    <div className="menu-toggle">
                        <span></span>
                        <span></span>
                    </div>
                </nav>
            </header>

            <main>
                <section id="home" className="hero">
                    <div className="hero-content">
                        <h2 className="reveal-text">Hello, I'm</h2>
                        <h1 className="glitch" data-text="Vinoth.V">Vinoth.V</h1>
                        <p className="hero-subtitle">Web Developer | Graphic Designer | Canva | <span>Vibe Coding</span></p>
                        <div className="hero-btns">
                            <a href="#projects" className="btn primary">View My Work</a>
                            <a href="#contact" className="btn secondary">Lets Talk</a>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="blob"></div>
                    </div>
                    <div className="scroll-indicator">
                        <span>SCROLL TO DISCOVER</span>
                        <div className="mouse"></div>
                    </div>
                </section>

                <section id="about" className="about section-reveal">
                    <div className="container">
                        <div className="section-title">
                            <span>01</span>
                            <h2>About Me</h2>
                        </div>
                        <div className="about-grid">
                            <div className="about-text">
                                <p>I am a passionate developer and designer dedicated to building modern web applications and
                                    creative digital designs. Skilled in Python, React, HTML, CSS, and Flask.</p>
                                <div className="skills-tags">
                                    <span>Python</span>
                                    <span>React</span>
                                    <span>HTML</span>
                                    <span>CSS</span>
                                    <span>Flask</span>
                                    <span>Canva</span>
                                    <span>Vibe Coding</span>
                                    <span>PHP</span>
                                    <span>MySQL</span>
                                    <span>MangoDB</span>
                                </div>
                                <div className="stats">
                                    <div className="stat-item">
                                        <h3>5+</h3>
                                        <p>Years Experience</p>
                                    </div>
                                    <div className="stat-item">
                                        <h3>50+</h3>
                                        <p>Projects Completed</p>
                                    </div>
                                </div>
                            </div>
                            <div className="about-image">
                                <div className="glass-card">
                                    <img src="/about-img.png" alt="About Me" id="about-placeholder" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="projects" className="projects">
                    <div className="container">
                        <div className="section-header">
                            <div className="section-title">
                                <span>02</span>
                                <h2>Selected Projects</h2>
                            </div>
                            <p>A collection of some of my favorite work.</p>
                        </div>
                        <div className="project-grid">
                            <div className="project-card reveal-up">
                                <div className="project-img-wrapper">
                                    <img src="/project1.png" alt="Project 1" id="p1-img" />
                                    <div className="project-overlay">
                                        <a href="javascript:void(0)" className="view-btn hrms-trigger" onClick={() => openModal('hrms')}>Over view</a>
                                    </div>
                                </div>
                                <div className="project-info">
                                    <h3>HRMS Portal</h3>
                                    <p>Management System / College</p>
                                </div>
                            </div>
                            <div className="project-card reveal-up">
                                <div className="project-img-wrapper">
                                    <img src="/project2.png" alt="Project 2" id="p2-img" />
                                    <div className="project-overlay">
                                        <a href="javascript:void(0)" className="view-btn healthcare-trigger" onClick={() => openModal('healthcare')}>Over View </a>
                                    </div>
                                </div>
                                <div className="project-info">
                                    <h3>HealthCare+ Portal</h3>
                                    <p>Online Medical Consultation / Patient Care</p>
                                </div>
                            </div>
                            <div className="project-card reveal-up">
                                <div className="project-img-wrapper">
                                    <img src="/project3.png" alt="Project 3" id="p3-img" />
                                    <div className="project-overlay">
                                        <a href="javascript:void(0)" className="view-btn face-trigger" onClick={() => openModal('face')}>Over view</a>
                                    </div>
                                </div>
                                <div className="project-info">
                                    <h3>FaceAttend System</h3>
                                    <p>Live Facial Recognition / Professional Attendance</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="contact" className="contact">
                    <div className="container">
                        <div className="glass-container">
                            <div className="contact-header">
                                <h2>Ready to start a project?</h2>
                                <p>Let's create something together that stands out.</p>
                            </div>
                            <form id="contact-form" action="https://formsubmit.co/vinothvelmurugan22@gmail.com" method="POST">
                                <input type="hidden" name="_captcha" value="false" />
                                <div className="form-row">
                                    <div className="input-group">
                                        <input type="text" id="name" name="name" required placeholder=" " />
                                        <label htmlFor="name">Name</label>
                                    </div>
                                    <div className="input-group">
                                        <input type="email" id="email" name="email" required placeholder=" " />
                                        <label htmlFor="email">Email</label>
                                    </div>
                                </div>
                                <div className="input-group">
                                    <textarea id="message" name="message" required placeholder=" "></textarea>
                                    <label htmlFor="message">Message</label>
                                </div>
                                <button type="submit" className="btn primary">Send Message</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-logo">V<span>.</span></div>
                        <p>&copy; 2026 Vinoth V. Built with &hearts;</p>
                    </div>
                </div>
            </footer>

            <div id="face-modal" className={`modal ${activeModal === 'face' ? 'active' : ''}`} onClick={(e) => e.target.id === 'face-modal' ? closeModal() : null}>
                <div className="modal-content glass-container">
                    <span className="close-modal" onClick={closeModal}>&times;</span>
                    <div className="modal-body">
                        <h1>FaceAttend System Overview</h1>
                        <p className="modal-description">A professional-grade attendance management system powered by real-time
                            facial recognition technology.</p>

                        <div className="dashboard-gallery">
                            <div className="screenshot-container">
                                <h3>Live Recognition Hub</h3>
                                <div className="mock-screenshot"
                                    style={{ background: 'var(--bg-darker)', height: '400px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--glass-border)' }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <ScanFace style={{ color: 'var(--primary)', width: '80px', height: '80px' }} />
                                        <h4 style={{ marginTop: '2rem', color: 'var(--text-dim)' }}>Live AI Recognition Active</h4>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="hrms-features">
                            <h2>Advanced AI Features</h2>
                            <ul className="feature-bullets">
                                <li><strong>Live Recognition:</strong> Real-time facial scan and identification using
                                    high-performance AI models.</li>
                                <li><strong>Automated Logging:</strong> Contactless attendance marking with smart proximity
                                    detection.</li>
                                <li><strong>Secure Registration:</strong> Encrypted biometric descriptor storage for user
                                    privacy and security.</li>
                                <li><strong>Detailed Records:</strong> Comprehensive logs and reporting dashboards for data
                                    analysis.</li>
                                <li><strong>Cross-Platform:</strong> Responsive interface optimized for both desktop and mobile
                                    attendance kiosks.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div id="healthcare-modal" className={`modal ${activeModal === 'healthcare' ? 'active' : ''}`} onClick={(e) => e.target.id === 'healthcare-modal' ? closeModal() : null}>
                <div className="modal-content glass-container">
                    <span className="close-modal" onClick={closeModal}>&times;</span>
                    <div className="modal-body">
                        <h1>HealthCare+ Application Overview</h1>
                        <p className="modal-description">A modern online medical consultation system designed to connect patients
                            with specialists seamlessly.</p>

                        <div className="dashboard-gallery">
                            <div className="screenshot-container">
                                <h3>Patient Control Hub</h3>
                                <img src="/healthcare_dashboard.png" alt="HealthCare Dashboard" />
                            </div>
                        </div>

                        <div className="hrms-features">
                            <h2>Core Functionality</h2>
                            <ul className="feature-bullets">
                                <li><strong>Secure Consultations:</strong> Real-time messaging and tele-health integration for
                                    patients.</li>
                                <li><strong>Digital Health Records:</strong> Securely stored patient history and medical reports
                                    accessible only to authorized roles.</li>
                                <li><strong>Smart Scheduling:</strong> Appointment booking with specialist doctors across
                                    departments.</li>
                                <li><strong>Profile Management:</strong> Detailed accounts for both Patients and Doctors.</li>
                                <li><strong>Prescription Tracking:</strong> Access digital prescriptions and health history
                                    anytime.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div id="hrms-modal" className={`modal ${activeModal === 'hrms' ? 'active' : ''}`} onClick={(e) => e.target.id === 'hrms-modal' ? closeModal() : null}>
                <div className="modal-content glass-container">
                    <span className="close-modal" onClick={closeModal}>&times;</span>
                    <div className="modal-body">
                        <h1>HRMS Dashboard Overview</h1>
                        <p className="modal-description">A high-performance, role-based Human Resource Management System built for
                            streamlined college administration.</p>

                        <div className="dashboard-gallery">
                            <div className="screenshot-container">
                                <h3>Admin Control Center</h3>
                                <img src="/hrms_dashboard.png" alt="HRMS Admin Dashboard" />
                            </div>
                            <div className="screenshot-grid">
                                <div className="screenshot-item">
                                    <h4>Staff Management</h4>
                                    <img src="/hrms_staff.png" alt="HRMS Staff Management" />
                                </div>
                                <div className="screenshot-item">
                                    <h4>Attendance Tracking</h4>
                                    <img src="/hrms_attendance.png" alt="HRMS Attendance" />
                                </div>
                            </div>
                        </div>

                        <div className="hrms-features">
                            <h2>Advanced Capabilities</h2>
                            <ul className="feature-bullets">
                                <li><strong>Multi-Role Ecosystem:</strong> Specialized dashboards for Admin, Principal, HODs,
                                    and Staff.</li>
                                <li><strong>Analytical Intelligence:</strong> Real-time statistics for staff distribution and
                                    attendance percentages.</li>
                                <li><strong>Payroll Automation:</strong> Complete payroll processing with automated payslip
                                    generation.</li>
                                <li><strong>Presence Monitoring:</strong> Daily attendance logging with department-wise
                                    reporting and filters.</li>
                                <li><strong>Governance Tools:</strong> Digital circulars and notice boards for campus-wide
                                    communication.</li>
                                <li><strong>Secure Framework:</strong> CSRF protection, secure password hashing, and role-based
                                    access control (RBAC).</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
