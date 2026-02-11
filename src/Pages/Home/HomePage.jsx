import { useState } from 'react';
import AlertInfo from './Alert';
import Badge from './Badge';
import TypingAnimation from './AnimatedBodyText';

export default function HomePage() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            
            
            {/* Navigation */}
            <nav className="bg-white border-b border-gray-100">
                <div className="container px-6 py-4 mx-auto">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <a href="#" className="flex items-center">
                            
                            <span className="ml-2 text-xl font-bold text-gray-800">God's Plan Charity</span>
                        </a>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
                            <a href="#mission" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Mission</a>
                            <a href="#event" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Events</a>
                            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
                            <a href="#upcoming" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                               🥳 Upcoming
                            </a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button 
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden text-gray-700 focus:outline-none"
                        >
                            {!isOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {/* {isOpen && (
                        <div className="md:hidden mt-4 pb-4 space-y-3">
                            <a href="#home" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
                            <a href="#mission" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Mission</a>
                            <a href="#event" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Events</a>
                            <a href="#contact" className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
                            <a href="#upcoming" className="block px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-center">
                            🥳 Upcoming.
                            </a>
                        </div>
                    )} */}

                    
                    {isOpen && (
                        <div className="md:hidden mt-4 pb-4 space-y-3">
                            <a href="#home" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
                            <a href="#mission" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Mission</a>
                            <a href="#event" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Events</a>
                            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
                            <a href="#upcoming" onClick={() => setIsOpen(false)} className="block px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-center">
                                🥳 Upcoming.
                            </a>
                        </div>
                    )}

                </div>
            </nav>

            {/* Hero Section */}
            <section className="bg-gray-50 py-3 md:py-9">
                <div className="container px-6 mx-auto">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Badge */}
                        <div className="flex justify-center mb-6">
                            <Badge />
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Transforming Lives Through
                            <br />
                            
                        </h1>

                        {/* Typing Animation */}
                        <div className="flex justify-center mt-6">
                            <TypingAnimation />
                        </div>

                        {/* Subtitle */}
                        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            Join our community of 200+ changemakers making a real difference. 
                            Together, we turn hope into action and kindness into impact.
                        </p>

                        {/* CTA Button */}
                        <div className="mt-10">
                            <p className="mt-4 text-sm text-gray-500">
                                No fees required • 100% volunteer-driven
                            </p>
                        </div>

                        {/* Hero Image */}
                        <div className="mt-5 rounded-2xl overflow-hidden shadow-2xl">
                            <img 
                                src="./s2.jpg" 
                                alt="People helping in community" 
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-white py-16">
                <div className="container px-6 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
                        <div>
                            <div className="text-4xl font-bold text-blue-600">200+</div>
                            <div className="mt-2 text-gray-600">Active Members</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-600">50+</div>
                            <div className="mt-2 text-gray-600">Lives Impacted</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-blue-600">100%</div>
                            <div className="mt-2 text-gray-600">Transparency</div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}