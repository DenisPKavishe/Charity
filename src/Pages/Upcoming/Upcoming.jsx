export default function Upcoming(){
    return(
        <>
           <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
    {/* Background with gradient and pattern */}
    <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
    
    {/* Decorative elements */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-teal-500/10 to-indigo-500/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-blue-500/10 via-pink-500/10 to-red-500/10 rounded-full blur-3xl"></div>
    
    <div className="relative max-w-7xl mx-auto">
        {/* Coming Soon Title with Gradient */}
        <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold lg:text-7xl 2xl:text-8xl">
                <span className="text-transparent bg-gradient-to-br bg-clip-text from-teal-500 via-indigo-500 to-sky-500 dark:from-teal-200 dark:via-indigo-300 dark:to-sky-500">
                    Coming
                </span>
                <span className="text-transparent bg-gradient-to-tr bg-clip-text from-blue-500 via-pink-500 to-red-500 dark:from-sky-300 dark:via-pink-300 dark:to-red-500">
                    Soon
                </span>
            </h1>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Get ready for our biggest charity event of the year!
            </p>
        </div>

        {/* Main Event Card */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Image Card */}
            <div className="relative">
                <article className="overflow-hidden rounded-2xl shadow-lg transition hover:shadow-2xl">
                    <img 
                        alt="God's Plan Charity Season 4" 
                        src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=1160" 
                        className="h-72 w-full object-cover"
                    />
                    
                    <div className="bg-white/95 backdrop-blur-sm dark:bg-gray-800/95 p-6 sm:p-8">
                        {/* Date with Icon */}
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                        <img
                                            src="./s2.jpg"
                                            alt="Calendar"
                                            className="h-5 w-5"
                                        />
                            <time dateTime="2026-04-10" className="font-medium">
                                10 April 2026
                            </time>
                        </div>

                        {/* Title */}
                        <a href="#" className="block mt-4">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                God's Plan Charity Season 4
                            </h3>
                        </a>

                        {/* Location with Icon */}
                        <div className="flex items-center gap-2 mt-3 text-gray-600 dark:text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                            </svg>
                            <span className="text-base">Moshi, Tanzania</span>
                        </div>
                    </div>
                </article>
            </div>

            {/* Right Column - Pricing/Details Card */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-lg bg-white/95 backdrop-blur-sm dark:bg-gray-800/95">
                {/* Header Section */}
                <div className="p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Event Package
                        <span className="sr-only">Details</span>
                    </h2>

                    <p className="mt-2 text-pretty text-gray-600 dark:text-gray-400">
                        Join us in making a difference! Your contribution helps provide:
                    </p>

                    {/* Amount */}
                    <div className="mt-4 sm:mt-6">
                        <strong className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                            20K Tshs
                        </strong>
                        <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                            per person
                        </span>
                    </div>

                    {/* Include Me Button */}
                    <a 
                        className="mt-6 block w-full rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-12 py-4 text-center text-lg font-semibold text-white shadow-lg hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1" 
                        href="#"
                    >
                        Include Me ✨
                    </a>
                </div>

                {/* What's Included Section */}
                <div className="p-6 sm:p-8">
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">
                        What's included:
                    </p>

                    <ul className="mt-4 space-y-4 sm:mt-6">
                        {/* Food */}
                        <li className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            <span className="text-gray-700 dark:text-gray-300 text-lg">
                                Food & Refreshments
                            </span>
                        </li>

                        {/* Transportation */}
                        <li className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            <span className="text-gray-700 dark:text-gray-300 text-lg">
                                Transportation
                            </span>
                        </li>

                        {/* Needs */}
                        <li className="flex items-center gap-3">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            <span className="text-gray-700 dark:text-gray-300 text-lg">
                                Essential Needs Package
                            </span>
                        </li>

                        
                    </ul>

                    {/* Limited Spots Message */}
                    <div className="mt-8 p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-gray-700 dark:to-gray-800 rounded-lg border border-amber-200 dark:border-gray-600">
                        <p className="text-sm font-medium text-amber-800 dark:text-amber-400 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            ⚡ You will receive SMS about this event.
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Countdown Teaser */}
        <div className="mt-16 text-center">
            <p className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
                Don't miss out on this blessed opportunity
            </p>
            <div className="mt-4 flex justify-center gap-4">
                <div className="w-20 h-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg flex flex-col items-center justify-center border border-gray-200 dark:border-gray-700">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">60</span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">Days</span>
                </div>
                <div className="w-20 h-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg flex flex-col items-center justify-center border border-gray-200 dark:border-gray-700">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">12</span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">Hours</span>
                </div>
                <div className="w-20 h-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-lg flex flex-col items-center justify-center border border-gray-200 dark:border-gray-700">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">30</span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">Mins</span>
                </div>
            </div>
        </div>
    </div>
</section>
        </>
    );
}