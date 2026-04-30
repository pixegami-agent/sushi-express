export default function Testimonials() {
  const reviews = [
    {
      name: 'Sarah M.',
      text: 'Best sushi in town, and the prices are unbeatable. Always fresh!',
      rating: 5,
    },
    {
      name: 'Marcus J.',
      text: 'Fast service and delicious rolls. Got my order in 12 minutes.',
      rating: 5,
    },
    {
      name: 'Elena R.',
      text: 'Quality is restaurant-level but at a fraction of the price. Highly recommend!',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-sushi-dark text-white">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-gray-900 p-8 rounded-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <span key={j} className="text-sushi-gold text-xl">⭐</span>
                ))}
              </div>
              <p className="mb-6 italic">"{review.text}"</p>
              <p className="font-bold text-sushi-gold">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
