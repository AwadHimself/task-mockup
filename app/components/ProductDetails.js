import ProductInfo from "./ProductInfo";
import Slider from "./Slider";

function ProductDetails() {
  return (
    <>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7 ">
        <Slider />
        <ProductInfo />
      </div>
    </>
  );
}

export default ProductDetails;
