import { useState } from 'react';

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "The laundry area became a bubble festival. Someone accidentally tipped the detergent. Children came running. Soon we were all laughing, chasing bubbles, soapy water splashing our clothes. We eventually finished the washing, then the playing, then more washing. A tiny boy named Jojo held my finger the whole afternoon. When his guardian came to pick him up, he whispered, 'This was the best day.' I agreed. I am so proud to have been messy and tired and completely joyful alongside these children.",
      name: "Denis Priscus",
      image: "./me.jpeg"
    },
    {
      id: 2,
      text: "Four little girls gathered around me, each holding a brush. 'You're doing it too tight,' one said. 'Watch me,' said another. Patient little hands guided mine until I finally made a proper braid. It was crooked and loose, but they cheered anyway. Later, I helped wash their school cardigans in cold water because that's what the label said. I hung them carefully, straightening each collar. Before I left, a girl named Fatima touched her braid and smiled at me. She didn't say thank you. She didn't need to. I am so proud I stayed long enough to learn.",
      name: "Rahma",
      
      image: "./cr.jpeg"
    },
    {
      id: 3,
      text: "The little girl beside me, maybe six years old, broke her chapati in half and gave me the bigger piece. I didn't expect that. I came to serve, but she served me first. We ate together, cross-legged on the mat, and she laughed at my attempt to eat with my hands without dripping. After lunch, we played skipping rope until my legs ached. Then I helped wash the laundry—tiny shirts and socks—and hung them in the sun. My back hurt. My hands were raw. But when that little girl hugged my knees and said, 'Come back tomorrow,'' I knew I would. I am so proud I attended.",
      name: "Alida",
      
      image: "./isho.jpeg"
    },
    {
      id: 4,
      text: "There were thirty-seven uniforms in that basin. Stains on every knee and elbow. I scrubbed and rinsed and scrubbed again. Beside me, three other volunteers did the same. No one complained. We sang old songs while hanging them on the line, row after row of bright blue and green. The children ran past us, chasing bubbles from the soap. One stopped and said, 'My uniform smells like flowers now.' That small sentence made my entire week. I came to help. I left feeling helped. Proud doesn't even begin to cover it.",
      name: "Frank",
      
      image: "./frank.jpeg"
    }
  ];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Calculate visible testimonials based on screen size
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push({ ...testimonials[index], position: i });
    }
    return visible;
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 flex">
        <div className="bg-white dark:bg-gray-900 w-full md:w-3/4"></div>
        <div className="bg-blue-500 hidden md:block md:w-2/5"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center w-full min-h-screen px-4 py-10 md:px-24 max-w-7xl">
        <h1 className="text-2xl font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
          What our <span className="text-blue-500">Members</span> <br /> are saying
        </h1>

        <div className="grid w-full grid-cols-1 gap-8 mt-8 2xl:grid-cols-4 lg:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {getVisibleTestimonials().map((testimonial, idx) => (
            <div
              key={`${testimonial.id}-${idx}`}
              className={`w-full p-8 bg-white rounded-md shadow-lg dark:bg-gray-800 transition-all duration-500 ease-in-out transform hover:scale-105 hover:shadow-2xl
                ${idx === 2 ? 'md:hidden lg:block' : ''}
                ${idx === 3 ? 'md:hidden 2xl:block' : ''}
              `}
              style={{
                animation: 'fadeIn 0.5s ease-in-out',
                animationDelay: `${idx * 0.1}s`,
                animationFillMode: 'both'
              }}
            >
              <p className="leading-loose text-gray-500 dark:text-gray-400">
                " {testimonial.text} "
              </p>

              <div className="flex items-center mt-6 -mx-2">
                <img
                  className="object-cover mx-2 rounded-full w-14 h-14 ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-800"
                  src={testimonial.image}
                  alt={testimonial.name}
                />

                <div className="mx-2">
                  <h1 className="font-semibold text-gray-800 dark:text-white">
                    {testimonial.name}
                  </h1>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="items-center hidden mt-12 md:flex">
          <button
            onClick={handlePrevious}
            title="Previous testimonial"
            className="p-2 text-gray-800 transition-colors duration-300 border rounded-full rtl:-scale-x-100 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800 hover:bg-gray-100 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            title="Next testimonial"
            className="p-2 text-gray-800 transition-colors duration-300 border rounded-full rtl:-scale-x-100 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800 lg:mx-6 hover:bg-gray-100 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-blue-500'
                  : 'w-2 bg-gray-300 dark:bg-gray-600'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </section>
  );
}