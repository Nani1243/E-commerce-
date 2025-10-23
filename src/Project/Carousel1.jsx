
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';

const Carousel1 = () => {
  return (
    <div className="w-full max-w-[1200px] mx-auto mt-5">
      <Carousel
        autoPlay
        infiniteLoop
        interval={1000}
        showThumbs={false}
        showStatus={false}
        stopOnHover
        swipeable
        emulateTouch
      >
        <div>
          <img
            className="object-cover h-[600px] w-full rounded-lg"
            src="https://indian-retailer.s3.ap-south-1.amazonaws.com/s3fs-public/2022-10/beautiful-asian-woman-carrying-colorful-bags-shopping-online-with-mobile-phone.jpg"
            alt="Slide 1"
          />
          <p className="legend">Shop1</p>
        </div>
        <div>
          <img
            className="object-cover h-[600px] w-full rounded-lg"
            src="https://cdn.pixabay.com/photo/2019/10/05/08/53/shop-4527402_1280.jpg"
            alt="Slide 2"
          />
          <p className="legend">Shop2</p>
        </div>
        <div>
          <img
            className="object-cover h-[600px] w-full rounded-lg"
            src="https://cdn.pixabay.com/photo/2016/04/19/13/39/store-1338629_1280.jpg"
            alt="Slide 3"
          />
          <p className="legend">Shop3</p>
        </div>
      </Carousel>
    </div>
  );
};

export default Carousel1;
