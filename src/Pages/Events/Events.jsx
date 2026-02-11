export default function EventsPage() {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white sm:text-4xl md:text-5xl">
                        Our Events
                    </h1>

                    <div className="mt-6 flex justify-center items-center space-x-2">
                        <span className="inline-block w-40 h-1.5 bg-blue-500 rounded-full"></span>
                        <span className="inline-block w-8 h-1.5 bg-blue-500 rounded-full"></span>
                        <span className="inline-block w-4 h-1.5 bg-blue-500 rounded-full"></span>
                    </div>

                    <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
                        You can get All Access by selecting your plan!
                    </p>

                </div>

                {/* Cards Grid - Responsive Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {/* Card 1 */}
                    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                        <div className="relative overflow-hidden">
                            <img 
                                alt="Event" 
                                src="./s1.jpg" 
                                className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4">
                                <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                                    Season 1
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <time dateTime="2022-10-10" className="block text-sm text-gray-500 dark:text-gray-400 mb-2">
                                22nd Jun 2024
                            </time>

                            <a href="#" className="group">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    LEGANGA USA
                                </h3>
                            </a>

                            <p className="mt-4 text-gray-600 dark:text-gray-300 line-clamp-3">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae dolores, possimus
                                pariatur animi temporibus nesciunt praesentium dolore sed nulla ipsum eveniet corporis
                                quidem, mollitia itaque minus soluta, voluptates neque explicabo tempora nisi culpa eius
                                atque dignissimos.
                            </p>
                            
                            <a href="#" className="group mt-6 inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                                Find out more
                                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                        <div className="relative overflow-hidden">
                            <img 
                                alt="Event" 
                                src="./s2.jpg" 
                                className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4">
                                <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded-full">
                                    Season 2
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <time dateTime="2022-10-10" className="block text-sm text-gray-500 dark:text-gray-400 mb-2">
                                10th Apr 2025
                            </time>

                            <a href="#" className="group">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    Moshi Tanzania
                                </h3>
                            </a>

                            <p className="mt-4 text-gray-600 dark:text-gray-300 line-clamp-3">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae dolores, possimus
                                pariatur animi temporibus nesciunt praesentium dolore sed nulla ipsum eveniet corporis
                                quidem, mollitia itaque minus soluta, voluptates neque explicabo tempora nisi culpa eius
                                atque dignissimos.
                            </p>
                            
                            <a href="#" className="group mt-6 inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                                Find out more
                                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </a>
                        </div>
                    </div>

                    {/* Card 3 - Added to make it a proper grid */}
                    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                        <div className="relative overflow-hidden">
                            <img 
                                alt="Event" 
                                src="./s4.jpeg" 
                                className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4">
                                <span className="px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full">
                                    Season 3
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <time dateTime="2022-10-10" className="block text-sm text-gray-500 dark:text-gray-400 mb-2">
                                10th Jan 2026
                            </time>

                            <a href="#" className="group">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    SHALOM CENTER - KISONGO
                                </h3>
                            </a>

                            <p className="mt-4 text-gray-600 dark:text-gray-300 line-clamp-3">
                                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae dolores, possimus
                                pariatur animi temporibus nesciunt praesentium dolore sed nulla ipsum eveniet corporis
                                quidem, mollitia itaque minus soluta, voluptates neque explicabo tempora nisi culpa eius
                                atque dignissimos.
                            </p>
                            
                            <a href="#" className="group mt-6 inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors">
                                Find out more
                                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </a>
                        </div>
                        
                    </div>
                   
                        
                </div>
            </div>
        </div>
    );
}