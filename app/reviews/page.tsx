const reviews = [
  { name: 'Maria S.', review: 'The bubble tea here is the best I have ever had! The atmosphere is so cozy and cute. I will definitely be back!', rating: 5 },
  { name: 'David L.', review: 'I tried the Japanese pancakes and they were incredibly fluffy and delicious. A must-try!', rating: 5 },
  { name: 'Ana G.', review: 'The cheesecakes are to die for! I love the variety of flavors and the quality of the ingredients.', rating: 5 },
  { name: 'Carlos P.', review: 'A great place to hang out with friends. The staff is super friendly and the drinks are amazing.', rating: 4 },
];

const ReviewsPage = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Customer Reviews</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-light-purple rounded-full flex items-center justify-center text-white font-bold text-xl">
                {review.name.charAt(0)}
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold">{review.name}</h3>
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-600">{review.review}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsPage;
