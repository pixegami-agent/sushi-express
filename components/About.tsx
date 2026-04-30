export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-sushi-dark mb-6">
              Why Choose Sushi Express?
            </h2>
            <ul className="space-y-4 text-lg">
              <li className="flex gap-3">
                <span className="text-sushi-gold text-2xl">✓</span>
                <span>Fresh fish delivered daily</span>
              </li>
              <li className="flex gap-3">
                <span className="text-sushi-gold text-2xl">✓</span>
                <span>Expert chefs with 10+ years experience</span>
              </li>
              <li className="flex gap-3">
                <span className="text-sushi-gold text-2xl">✓</span>
                <span>Ready in 15 minutes or less</span>
              </li>
              <li className="flex gap-3">
                <span className="text-sushi-gold text-2xl">✓</span>
                <span>Affordable prices, premium quality</span>
              </li>
              <li className="flex gap-3">
                <span className="text-sushi-gold text-2xl">✓</span>
                <span>Free delivery on orders over $25</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-sushi-red to-sushi-dark rounded-lg p-8 text-white text-center">
            <div className="text-6xl mb-4">🍱</div>
            <h3 className="text-2xl font-bold mb-4">Taste the Difference</h3>
            <p>Authentic Japanese techniques, local ingredients, genuine care in every roll.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
