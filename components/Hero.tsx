export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-sushi-dark to-sushi-red text-white py-20 md:py-32">
      <div className="container text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Fresh Sushi, Fast Delivery
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-90">
          Quality ingredients, authentic recipes, express service
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-sushi-gold text-sushi-dark px-8 py-3 rounded-lg font-bold hover:scale-105 transition">
            Order Now
          </button>
          <button className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-sushi-dark transition">
            View Menu
          </button>
        </div>
      </div>
    </section>
  );
}
