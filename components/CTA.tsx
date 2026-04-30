export default function CTA() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-r from-sushi-red to-sushi-dark text-white">
      <div className="container text-center">
        <h2 className="text-4xl font-bold mb-6">
          Craving Fresh Sushi?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          Order now and get it fresh in 15 minutes or less
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-sushi-gold text-sushi-dark px-10 py-4 rounded-lg font-bold text-lg hover:scale-105 transition">
            Order Online
          </button>
          <button className="border-2 border-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-sushi-dark transition">
            Call Us: (555) 123-4567
          </button>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-4xl mb-2">🚀</div>
            <p className="font-semibold">Express Delivery</p>
          </div>
          <div>
            <div className="text-4xl mb-2">💰</div>
            <p className="font-semibold">Best Prices</p>
          </div>
          <div>
            <div className="text-4xl mb-2">✅</div>
            <p className="font-semibold">Quality Guaranteed</p>
          </div>
        </div>
      </div>
    </section>
  );
}
