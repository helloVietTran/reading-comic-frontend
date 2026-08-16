import Slider from 'react-slick';
import { useQuery } from '@tanstack/react-query';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faAngleLeft } from '@fortawesome/free-solid-svg-icons';

import SliderCard from './SliderCard/SliderCard';
import PrimaryHeading from '@/components/Heading/PrimaryHeading/PrimaryHeading';
import StoryCardSkeleton from '@/components/StoryCardSkeleton/StoryCardSkeleton';
import { getTopStories } from '@/api/storyApi';
import { queryKey } from '@/config/queryKey';

function NextArrow({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-[55px] h-[55px] bg-[#d0d0ce] text-[#868484] opacity-50 flex items-center justify-center rounded shadow-md hover:opacity-65 cursor-pointer z-10"
    >
      <FontAwesomeIcon icon={faAngleRight} className="text-2xl" />
    </div>
  );
}

function PrevArrow({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[55px] h-[55px] bg-[#d0d0ce] text-[#868484] opacity-50 flex items-center justify-center rounded shadow-md hover:opacity-65 cursor-pointer z-10"
    >
      <FontAwesomeIcon icon={faAngleLeft} className="text-2xl" />
    </div>
  );
}

function SliderHome() {
  const { data, isLoading } = useQuery({
    queryKey: [queryKey.TOP_STORIES],
    queryFn: getTopStories,
    staleTime: 5 * 60 * 1000,
  });

  const stories = Array.isArray(data) ? data.filter(Boolean) : [];

  const settings = {
    dots: false,
    infinite: stories.length > 1,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    swipeToSlide: true,
    autoplay: stories.length > 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: Math.min(4, Math.max(1, stories.length)),
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: Math.min(3, Math.max(1, stories.length)),
        },
      },
      {
        breakpoint: 575,
        settings: {
          slidesToShow: Math.min(2, Math.max(1, stories.length)),
        },
      },
    ],
  };

  return (
    <>
      <PrimaryHeading
        className="text-lg !pb-2"
        title="Truyện đề cử"
        icon={faAngleRight}
      />
      <div className="relative">
        <Slider {...settings}>
          {isLoading
            ? Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="px-2">
                  <StoryCardSkeleton />
                </div>
              ))
            : stories.length > 0 &&
              stories.map((item) => (
                <div key={item.id}>
                  <SliderCard data={item} />
                </div>
              ))}
        </Slider>
      </div>
    </>
  );
}

export default SliderHome;

