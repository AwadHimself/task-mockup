"use client";
import { useState } from "react";

function SimilerItems() {
  const products = [
    {
      id: 1,
      image: "/similer1.png",
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: "AED 900",
      originalPrice: null,
      rating: 4.5,
      reviews: 2910,
      colors: ["#BE968E", "#333333", "#E8E8E8"],
      moreColors: 2,
    },
    {
      id: 2,
      image: "/similer2.png",
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: "AED 900",
      originalPrice: "AED 1300",
      rating: 4.5,
      reviews: 2910,
      colors: ["#BE968E", "#333333", "#E8E8E8"],
      moreColors: 2,
      discount: "25% OFF",
    },
    {
      id: 3,
      image: "/similer3.png",
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: "AED 900",
      originalPrice: null,
      rating: 4.5,
      reviews: 2910,
      colors: ["#BE968E", "#333333", "#E8E8E8"],
      moreColors: 2,
      isLiked: true,
      inCart: true,
    },
    {
      id: 4,
      image: "/similer4.png",
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: "AED 900",
      originalPrice: "AED 1300",
      rating: 4.5,
      reviews: 2910,
      colors: ["#BE968E", "#333333", "#E8E8E8"],
      moreColors: 2,
      discount: "25% OFF",
    },
    {
      id: 5,
      image: "/similer4.png",
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: "AED 900",
      originalPrice: "AED 1300",
      rating: 4.5,
      reviews: 2910,
      colors: ["#BE968E", "#333333", "#E8E8E8"],
      moreColors: 2,
      discount: "25% OFF",
    },
  ];

  const [index, setIndex] = useState(0);
  const visibleCount = 4;
  const itemWidth = 280;
  const gap = 16;

  const handlePrev = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setIndex((prev) => Math.min(prev + 1, products.length - visibleCount));
  };

  return (
    <section className="mt-24 relative pb-[154px] ">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-dark mb-1">Similar Items</h2>
        <div className="w-10 h-1 bg-[#BE968E] rounded"></div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${index * (itemWidth + gap)}px)` }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-[280px] mr-4 space-y-3"
            >
              <div className="relative bg-gray-light rounded-2xl px-11 pt-15 h-67 border border-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
                {product.discount && (
                  <div className="absolute top-4 left-4 bg-white bg-opacity-30 border border-[#BE968E] rounded-lg px-3 py-1">
                    <span className="text-xs font-semibold text-[#BE968E]">
                      {product.discount}
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button className="w-9 h-9 bg-white bg-opacity-30 border border-[#BE968E] rounded-lg flex items-center justify-center">
                    {product.inCart ? (
                      <svg
                        className="w-5 h-5 text-[#BE968E]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M7 4V2C7 1.45 7.45 1 8 1H16C16.55 1 17 1.45 17 2V4H20C20.55 4 21 4.45 21 5S20.55 6 20 6H19V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V6H4C3.45 6 3 5.55 3 5S3.45 4 4 4H7Z" />
                        <path d="M9 8V18H11V8H9ZM13 8V18H15V8H13Z" />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5 text-[#BE968E]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 13v4M10 15h4"
                        />
                      </svg>
                    )}
                  </button>
                  <button className="w-9 h-9 bg-white bg-opacity-30 border border-[#BE968E] rounded-lg flex items-center justify-center">
                    <svg
                      className={`w-5 h-5 ${
                        product.isLiked
                          ? "text-black fill-current"
                          : "text-[#BE968E]"
                      }`}
                      fill={product.isLiked ? "currentColor" : "none"}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-dark">
                    {product.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <svg
                      className="w-4 h-4 text-[#BE968E]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-xs text-dark">{product.rating}</span>
                    <span className="text-xs text-gray-dark">
                      ({product.reviews})
                    </span>
                  </div>
                </div>

                <h3 className="text-sm text-dark leading-5 line-clamp-3">
                  {product.title}
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-base text-dark">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-medium line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      {product.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-5 h-5 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-dark">
                      +{product.moreColors}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center space-x-3 mt-8">
        <button
          className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center"
          onClick={handlePrev}
          disabled={index === 0}
        >
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          className="w-12 h-12 bg-[#BE968E] rounded-full flex items-center justify-center"
          onClick={handleNext}
          disabled={index >= products.length - visibleCount}
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default SimilerItems;
