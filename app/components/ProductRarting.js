function ProductRarting() {
  const reviews = [
    {
      name: "Alex Daewn",
      rating: 5,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      name: "Alex Daewn",
      rating: 1,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      name: "Alex Daewn",
      rating: 3,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
  ];

  const ratingBreakdown = [
    { stars: 5, percentage: 67 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 6 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 9 },
  ];

  return (
    <section className="mt-24">
      {/* Section Title */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-dark mb-1">
          Rating & Reviews
        </h2>
        <div className="w-10 h-1 bg-[#BE968E] rounded"></div>
      </div>

      <div className="flex flex-col">
        {/* Overall Rating */}
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="flex items-end space-x-2">
            <span className="text-[120px] font-medium ">4,5</span>
            <span className="text-2xl text-[#B0B0B0] mb-4">/5</span>
          </div>

          {/* Rating Breakdown */}
          <div className=" flex-1 w-full">
            {ratingBreakdown.map((item, index) => (
              <div key={index} className="flex  items-center space-x-4">
                <div className="flex  items-center space-x-2 w-12">
                  <svg
                    className="w-6 h-6 text-[#BE968E]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-xl text-[#545454]">{item.stars}</span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-[#BE968E] h-1.5 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <span className="text-xl text-[#545454] w-12">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>

          <div className="hidden md:block space-y-4">
            <div className="text-center">
              <p className="text-gray-dark mb-2">Total Reviews</p>
              <p className="text-5xl font-semibold text-dark">3.0K</p>
            </div>
            <button className="w-full bg-[#BE968E] text-white py-4 px-8 rounded-xl flex items-center justify-center space-x-2">
              <span>Add Comment</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16ZM7 9H17V11H7V9ZM7 12H15V14H7V12Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div className="lg:col-span-2  mt-16">
          {reviews.map((review, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h4 className="text-xl font-semibold text-dark">
                    {review.name}
                  </h4>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 text-[#BE968E] ${
                          i < review.rating ? "opacity-100" : "opacity-40"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <span className="text-sm text-gray-dark">{review.date}</span>
              </div>
              <p className="text-base text-dark leading-6">{review.comment}</p>
              {index < reviews.length - 1 && <hr className="border-gray-100" />}
            </div>
          ))}
        </div>

        {/* Add Comment Section */}
      </div>

      {/* View More Comments */}
      <div className="text-center mt-8">
        <button className="bg-[#F5F5F5] text-[#BE968E]  font-semibold py-4 px-8 rounded-xl">
          View More Comments
        </button>
      </div>
    </section>
  );
}

export default ProductRarting;
