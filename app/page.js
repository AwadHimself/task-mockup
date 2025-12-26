import Image from "next/image";
import Breadcrump from "./components/Breadcrump";
import ProductDetails from "./components/ProductDetails";
import ProductRarting from "./components/ProductRarting";
import SimilerItems from "./components/SimilerItems";

export default function Home() {
  return (
    <>
      <div className="relative w-full h-60 flex items-center justify-center">
        <Image
          src="/background.jpg"
          fill
          className="object-cover opacity-5"
          alt="bg"
        />
        <p className="text-[20px] md:text-[32px] font-semibold realtive z-10">
          Product Details
          <span className="text-[25px] md:text-[80px] font-bold absolute top-[50%] left-[50%] translate-[-50%] opacity-5">
            Product Details
          </span>
        </p>
      </div>
      <div className="w-[83.33%] mx-auto mt-4">
        <Breadcrump />
        <ProductDetails />
        <ProductRarting />
        <SimilerItems />
      </div>
    </>
  );
}
