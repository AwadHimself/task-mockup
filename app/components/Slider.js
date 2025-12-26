function Slider() {
  return (
    <div className="flex flex-col gap-2 items-center relative">
      <div
        className="
          relative w-full flex justify-center
          bg-[#F5F5F5] rounded-3xl
          before:content-['']
          before:absolute
          before:top-0
          before:left-0
          before:w-full
          before:h-[12%]
          before:rounded-3xl
          before:bg-gradient-to-t
          before:from-[rgba(244,244,244,0.2)]
          before:to-[rgba(0,0,0,0.3)]
        "
      >
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex justify-center gap-4 w-full">
          <div className="w-[20%] h-1 rounded-3xl bg-[#D4D4D4]"></div>
          <div className="w-[20%] h-1 rounded-3xl bg-white"></div>
          <div className="w-[20%] h-1 rounded-3xl bg-[#D4D4D4]"></div>
          <div className="w-[20%] h-1 rounded-3xl bg-[#D4D4D4]"></div>
        </div>

        <img src="/sliderMain.png" alt="pic" className="mt-[50px]" />

        <div className="w-full flex justify-between items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:px-4">
          <button className="w-7 md:w-12 h-7 md:h-12 rounded-full bg-[#C4C4C4] shadow flex items-center justify-center">
            <svg
              className="w-3 md:w-5 h-3 md:h-5"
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

          <button className="w-7 md:w-12 h-7 md:h-12 rounded-full bg-[#BE968E] shadow flex items-center justify-center">
            <svg
              className="w-3 md:w-5 h-3 md:h-5"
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
      </div>

      <div className="grid grid-cols-3 gap-2 w-full">
        <div className="flex justify-center items-center bg-[#F5F5F5] rounded-3xl">
          <img src="/slider1.png" alt="" />
        </div>
        <div className="flex justify-center items-center bg-[#F5F5F5] rounded-3xl">
          <img src="/slider2.png" alt="" />
        </div>
        <div className="flex justify-center items-center bg-[#020202B2]  relative rounded-3xl ">
          <img src="/slider3.png" className="opacity-70" alt="" />
          <span className="text-3xl font-semibold absolute text-white ">
            +2
          </span>
        </div>
      </div>
    </div>
  );
}

export default Slider;
