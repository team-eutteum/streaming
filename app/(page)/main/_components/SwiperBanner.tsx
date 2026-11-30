'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

function BannerSwiper() {
  /* 
    썸네일 추출 방법 
    https://img.youtube.com/vi/동영상고유아이디/maxresdefault.jpg
    동영상고유아이디 예시) 
    https://www.youtube.com/watch?v=vLUtHODdLzk&list=PLVtDfG0ugTx7Z_XHyRiN54Z3jyQCUUYw1
    영상 url에서 v= 뒤에 있는 "vLUtHODdLzk"이 동영상고유아이디
  **/

  return (
    <Swiper
      className="swiper-banner"
      modules={[Pagination, Autoplay]}
      speed={600}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
    >
      <SwiperSlide>
        <Link
          href="https://youtu.be/e5CWgZVzsvQ?si=6Jj0-kewCFxzyEHw"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/lowkey.jpg" alt="lowkey" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/RgkoXU4BlOE?si=6jtNygoNFhjVPW-h"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/insomnia.jpg" alt="Insomnia" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/RsDXsGIst-s?si=XrOnucrGPIg09mHJ"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/sunburst.jpg" alt="Sunburst" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/HDGCTtuW-Yo?si=2VtiftXL4--THZeo"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/dyd.jpg" alt="Do your Dance" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/yfKBI5l81-A?si=UDUZlicQahBATOOB"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/allOfYou.jpg" alt="All of You" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/TVqEwvbZP30?si=2KU1xVvBr1Q4bC1I"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/fame.jpg" alt="Fame" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/vLUtHODdLzk?si=swRHDlE8IGXsrNCq"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/flyup.jpg" alt="Fly Up" fill />
        </Link>
      </SwiperSlide>
      <SwiperSlide>
        <Link
          href="https://youtu.be/vmL-XgxwQZU?si=U38cNrhJT6DsdeLq"
          target="_blank"
          className="banner-slide"
        >
          <Image src="/images/main/banner/bbb.png" alt="Bag Bad Back" fill />
        </Link>
      </SwiperSlide>
    </Swiper>
  );
}

export default BannerSwiper;
