function Breadcrump() {
  return (
    <div className=" bg-[#ECECEC66] bg-opacity-40 rounded-2xl px-4 md:px-8 py-4 ">
      <nav className="flex items-center space-x-2 text-sm">
        <span className="text-[12px] md:text-[16px] font-medium">Home</span>
        <svg
          className="w-4 md:w-6 h-4 md:h-6"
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
        <span className="text-[12px] md:text-[16px] font-medium">
          Our Category
        </span>
        <svg
          className="w-4 md:w-6 h-4 md:h-6"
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
        <span className="text-[12px] md:text-[16px] font-medium text-[#8A8A8A]">
          Product Details
        </span>
      </nav>
    </div>
  );
}

export default Breadcrump;
