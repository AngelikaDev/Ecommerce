import TvListing from '../pages/TvListing';
import PhoneListing from '../pages/PhoneListing';
import LaptopListing from '../pages/LaptopListing';
import Cart from '../pages/Cart';

function Content({ pageType, setPageType, cart, setCart }) {
  return (
    <main className="content">
      {pageType === 'tv' && (
        <TvListing 
          cart={cart} 
          setCart={setCart}
          setPageType={setPageType}
        />
      )}
      {pageType === 'phone' && (
        <PhoneListing 
          cart={cart} 
          setCart={setCart}
          setPageType={setPageType}
        />
      )}
      {pageType === 'laptop' && (
        <LaptopListing 
          cart={cart} 
          setCart={setCart}
          setPageType={setPageType}
        />
      )}
      {pageType === 'cart' && (
        <Cart 
          cart={cart} 
          setCart={setCart}
          setPageType={setPageType}
        />
      )}
    </main>
  );
}

export default Content;