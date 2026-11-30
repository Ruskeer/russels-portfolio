import React, { useState, useRef } from 'react'
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { hobbies } from '../../data/hobbies';
import FadeIn from '../animations/FadeIn';

const Hobbies = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      });
    }
  };

  // finds which card is on screen, also when you swipe or scroll by hand
  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const index = Math.round(container.scrollLeft / container.offsetWidth);
    if (index !== currentIndex) setCurrentIndex(index);
  };

  const nextHobby = () => {
    scrollToIndex((currentIndex + 1) % hobbies.length);
  };

  const prevHobby = () => {
    scrollToIndex((currentIndex - 1 + hobbies.length) % hobbies.length);
  };

  return (
    <section id="hobbies" className='relative py-20 bg-black overflow-hidden'>
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute top-1/3 right-0 w-96 h-96 bg-primary/20 opacity-50 rounded-full blur-3xl'/>
      </div>

      <div className='relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>

        {/* Heading */}
        <FadeIn delayed={0}>
          <div className='text-center mb-12'>
            <div className='inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 rounded-full mb-6'>
              <Sparkles className='w-4 h-4 text-primary'/>
              <span className='text-sm text-primary font-medium'>Beyond Work</span>
            </div>
            <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4'>
              Hobbies
            </h2>
            <p className='text-lg text-white/60 max-w-2xl mx-auto'>
              What I enjoy doing when I'm not working.
            </p>
          </div>
        </FadeIn>

        {/* Carousel */}
        <FadeIn delayed={100}>
          <div className='relative'>

            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className='overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar rounded-2xl'
              style={{ scrollSnapType: 'x mandatory' }}
            >
              <div className='flex'>
                {hobbies.map((item, index) => {
                  // only the card on screen gets a real video
                  const isActive = index === currentIndex;

                  return (
                    <div
                      key={item.id}
                      className='w-full shrink-0 snap-start'
                      style={{ scrollSnapAlign: 'start' }}
                    >
                      <div className='grid md:grid-cols-2 bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300'>

                        {/* Video or image */}
                        <div className='aspect-video bg-black'>

                          {/* not on screen: show a thumbnail */}
                          {!isActive && item.type === 'youtube' && (
                            <img
                              className='w-full h-full object-cover'
                              src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
                              alt={item.title}
                            />
                          )}

                          {/* on screen: YouTube video */}
                          {isActive && item.type === 'youtube' && (
                            <iframe
                              className='w-full h-full'
                              src={`https://www.youtube.com/embed/${item.videoId}`}
                              title={item.title}
                              referrerPolicy='strict-origin-when-cross-origin'
                              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                              allowFullScreen
                            />
                          )}

                          {/* on screen: video file */}
                          {isActive && item.type === 'file' && (
                            <video
                              className='w-full h-full object-contain'
                              src={item.src}
                              controls
                              preload='metadata'
                            />
                          )}

                          {/* picture (like gym.png) */}
                          {item.type === 'image' && (
                            <img
                              className='w-full h-full object-cover'
                              src={item.src}
                              alt={item.title}
                            />
                          )}
                        </div>

                        {/* Info */}
                        <div className='p-6 md:p-8 flex flex-col justify-center'>
                          <h3 className='text-2xl font-normal text-white mb-2'>{item.title}</h3>
                          <p className='text-white/60'>{item.description}</p>
                        </div>

                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Arrows */}
            <button
              onClick={prevHobby}
              className='flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 lg:-translate-x-6 items-center justify-center h-10 w-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/20 transition-all duration-300 z-10'
              aria-label='Previous hobby'
            >
              <ChevronLeft className='w-6 h-6 text-white'/>
            </button>

            <button
              onClick={nextHobby}
              className='flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 lg:translate-x-6 items-center justify-center h-10 w-10 lg:w-12 lg:h-12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full hover:bg-white/20 transition-all duration-300 z-10'
              aria-label='Next hobby'
            >
              <ChevronRight className='w-6 h-6 text-white'/>
            </button>
          </div>

          {/* Dots (outside the relative div, so the arrows stay centered) */}
          <div className='flex items-center justify-center gap-2 mt-8'>
            {hobbies.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'bg-primary w-6 h-2'
                    : 'bg-white/30 w-2 h-2 hover:bg-white/50'
                }`}
                aria-label={`Go to hobby ${index + 1}`}
              />
            ))}
          </div>
        </FadeIn>

      </div>
    </section>
  )
}

export default Hobbies