import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';

export default function DealsPreview({ deals, stores }) {
  return (
    <>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}        
        slidesPerView={1}       
        navigation
        pagination={{ clickable: true, dynamicBullets: true }}
      >
        {deals.map((deal) => {
          const store = stores.find((s) => s.storeID === deal.storeID);
          return (
            <SwiperSlide key={deal.dealID} className="flex justify-center items-center self-center relative">
              <div className="bg-white justify-self-center items-center shadow-md shadow-[#e5383b] rounded-xl overflow-hidden transition-shadow duration-300 max-w-md w-full">
                {/* Image */}
                <img
                  src={deal.thumb}
                  alt={deal.title}
                  className="w-full h-48 object-cover"
                />

                {/* Content */}
                <div className="p-5 flex flex-col gap-2">
                  <h2 className="text-lg font-bold text-gray-900">{deal.title}</h2>
                  <p className="text-sm text-gray-600">
                    Store: {store ? store.storeName : 'Unknown Store'}
                  </p>
                  <p className="text-sm text-gray-600">
                    Rating: {deal.steam_rating ? deal.steam_rating : 'Unknown Rating'}
                  </p>

                  <div className="flex justify-between text-gray-800 mt-2">
                    <p>
                      Normal: <span className="line-through">${deal.normal_price}</span>
                    </p>
                    <p className="font-semibold text-[#e5383b]">
                      Sale: ${deal.sale_price}
                    </p>
                  </div>

                  <p className="text-sm text-[#e5383b] font-medium mt-1">
                    Savings: {Math.round(deal.savings)}%
                  </p>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

<style jsx>{`
  /* Arrows */
  .swiper-button-next,
  .swiper-button-prev {
    color: #e5383b; /* red arrows */
  }

  /* Pagination bullets */
  .swiper-pagination-bullet {
    background-color: #e5383b;
   
    /* space from the slides */

    
    /* normal bullets */
  }
  .swiper-pagination-bullet-active {
    background-color: #660708; /* active bullet darker red */
  }
`}</style>
    </>
  );
}
