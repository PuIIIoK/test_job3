import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { EventsSliderProps } from './types';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const EventsSlider: React.FC<EventsSliderProps> = ({ events, periodId }) => {
    const swiperRef = useRef<SwiperType | null>(null);
    const prevButtonRef = useRef<HTMLButtonElement>(null);
    const nextButtonRef = useRef<HTMLButtonElement>(null);

    // Reset slider to first slide when period changes
    useEffect(() => {
        if (swiperRef.current) {
            swiperRef.current.slideTo(0, 0);
        }
    }, [periodId]);

    return (
        <div className="events-slider">
            <div className="events-slider__controls">
                <div className="events-slider__counter">
                    <span className="events-slider__counter-current">01</span>
                    <span className="events-slider__counter-separator">/</span>
                    <span className="events-slider__counter-total">
                        {String(events.length).padStart(2, '0')}
                    </span>
                </div>
                <div className="events-slider__buttons">
                    <button
                        ref={prevButtonRef}
                        className="events-slider__button events-slider__button--prev"
                        aria-label="Предыдущий слайд"
                    >
                        <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                            <path d="M8.5 1L2 7L8.5 13" stroke="#42567A" strokeWidth="2" />
                        </svg>
                    </button>
                    <button
                        ref={nextButtonRef}
                        className="events-slider__button events-slider__button--next"
                        aria-label="Следующий слайд"
                    >
                        <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                            <path d="M1.5 1L8 7L1.5 13" stroke="#42567A" strokeWidth="2" />
                        </svg>
                    </button>
                </div>
            </div>

            <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={25}
                slidesPerView={1.5}
                navigation={{
                    prevEl: prevButtonRef.current,
                    nextEl: nextButtonRef.current,
                }}
                pagination={{
                    clickable: true,
                    el: '.events-slider__pagination',
                }}
                breakpoints={{
                    320: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 40,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 80,
                    },
                }}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                    const counter = document.querySelector('.events-slider__counter-current');
                    if (counter) {
                        counter.textContent = String(swiper.activeIndex + 1).padStart(2, '0');
                    }
                }}
                onInit={(swiper) => {
                    // Connect navigation buttons after swiper init
                    if (prevButtonRef.current && nextButtonRef.current) {
                        const navigation = swiper.params.navigation;
                        if (navigation && typeof navigation !== 'boolean') {
                            navigation.prevEl = prevButtonRef.current;
                            navigation.nextEl = nextButtonRef.current;
                        }
                        swiper.navigation.init();
                        swiper.navigation.update();
                    }
                }}
                className="events-slider__swiper"
            >
                {events.map((event, index) => (
                    <SwiperSlide key={index} className="events-slider__slide">
                        <article className="event-card">
                            <h3 className="event-card__year">{event.year}</h3>
                            <p className="event-card__description">{event.description}</p>
                        </article>
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="events-slider__pagination"></div>
        </div>
    );
};
