"use client";

import { useState } from "react";

function ProductInfo() {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(1);

  const colors = [
    { name: "Red", value: "#D90202" },
    { name: "Blue", value: "#B8CCDA" },
    { name: "Gold", value: "#988755" },
    { name: "Light Blue", value: "#7198C8" },
    { name: "Gray", value: "#5D5D5B" },
  ];

  return (
    <div className="">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center px-4 py-2 bg-white border border-primary rounded-full text-[#BE968E] border-[#BE968E]">
          <span className="text-sm font-semibold text-primary">T-Shirt</span>
        </div>

        <div className="flex gap-2">
          <button className="w-12 h-12 bg-white bg-opacity-30 border border-gray-200 rounded-lg flex items-center justify-center">
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="#BE968E"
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
          </button>
          <button className="w-12 h-12 bg-white bg-opacity-30 border border-gray-200 rounded-lg flex items-center justify-center">
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="#BE968E"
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

      <h1 className="mt-4 text-2xl font-normal text-dark leading-9">
        J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue
      </h1>

      <div className="space-y-1">
        <div className="flex items-center space-x-2">
          <span className="text-xl text-dark">$300.00</span>
          <span className="text-base text-gray-medium line-through text-[#8A8A8A] text-[16px] font-normal ">
            $360.00
          </span>
        </div>
        <p className="text-xs text-gray-600">
          This price is exclusive of taxes.
        </p>
      </div>

      <p className="text-sm text-dark leading-relaxed mt-4 mb-5">
        Lorem ipsum dolor sit , consectetuer adipiscing elit, sed diam nonummy
        Lorem ipsum dolor sit amet, diam nonummy
      </p>

      <hr className="border-gray-200" />

      <div className="mt-8 flex flex-col gap-6">
        <div className="bg-white border border-gray-200 max-w-[74%] h-[45px] rounded-lg p-4 relative flex items-center justify-between">
          <p className="text-[12px] font-normal absolute  py-2 bg-white -top-[18px]">
            Type
          </p>

          <div>
            <p className="font-medium">Cotton</p>
          </div>
          <svg
            className="w-5 h-5 text-dark"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        <div className="bg-white border border-gray-200 max-w-[74%] h-[45px] rounded-lg p-4 relative flex items-center justify-between">
          <p className="text-[12px] font-normal absolute  py-2 bg-white -top-[18px]">
            Size
          </p>

          <div>
            <p className="font-medium">2XL</p>
          </div>
          <svg
            className="w-5 h-5 text-dark"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-xl text-dark">Colors</h3>
        <div className="flex space-x-2 md:space-x-4">
          {colors.map((color, index) => (
            <div key={index} className="flex flex-col items-center">
              <button
                className={`w-10 md:w-15 h-10 md:h-15 rounded-full p-1 flex items-center justify-center
          ${
            selectedColor === index
              ? "bg-[#F4F7F9] border-2 border-dark"
              : "bg-[#F4F7F9]"
          }
        `}
                onClick={() => setSelectedColor(index)}
              >
                <div
                  className="w-4 md:w-8 h-4 md:h-8 rounded-full"
                  style={{ backgroundColor: color.value }}
                />
              </button>

              {selectedColor === index && (
                <p className="text-sm text-gray-dark mt-2">{color.name}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-center space-x-2">
          <h3 className="text-xl font-medium">Quantity</h3>
          <span className="text-base text-[#8A8A8A] font-normal">
            ($300.00 for Piece)
          </span>
        </div>

        <div className="flex items-center items-start md:justify-between flex-col md:flex-row gap-4 mt-4">
          <div className="flex items-center gap-5">
            <div className="bg-[#F5F5F5] rounded-xl flex items-center">
              <button
                className="w-10 h-10 bg-white rounded-xl flex items-center justify-center m-1"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <span className="text-2xl text-gray-400">-</span>
              </button>

              <span className="px-6 text-xl text-[#333333]">
                {quantity.toString().padStart(2, "0")}
              </span>

              <button
                className="w-10 h-10 bg-white rounded-xl flex items-center justify-center m-1"
                onClick={() => setQuantity(quantity + 1)}
              >
                <svg
                  className="w-4 h-4 text-dark"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </button>
            </div>

            <span className="text-2xl font-medium">$300.00</span>
          </div>

          <button className="bg-[#BE968E] text-white cursor-pointer py-4 px-8 rounded-xl flex items-center justify-center space-x-2 font-medium w-full ">
            <span>Add To Cart</span>
            <svg
              class="w-6 h-6 text-primary"
              fill="none"
              stroke="white"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              ></path>
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M12 13v4M10 15h4"
              ></path>
            </svg>{" "}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductInfo;
