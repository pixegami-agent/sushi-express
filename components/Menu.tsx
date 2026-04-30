export default function Menu() {
  const menu = [
    { name: 'California Roll', price: '$8', desc: 'Crab, cucumber, avocado' },
    { name: 'Spicy Tuna', price: '$9', desc: 'Tuna, sriracha mayo' },
    { name: 'Dragon Roll', price: '$12', desc: 'Shrimp tempura, avocado, eel' },
    { name: 'Philadelphia Roll', price: '$10', desc: 'Salmon, cream cheese, cucumber' },
    { name: 'Vegetarian', price: '$7', desc: 'Cucumber, carrot, avocado, radish' },
    { name: 'Nigiri Sampler', price: '$15', desc: '8 pieces - salmon, tuna, shrimp' },
  ];

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 text-sushi-dark">
          Popular Items
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menu.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-sushi-red mb-2">{item.name}</h3>
              <p className="text-gray-600 mb-4">{item.desc}</p>
              <p className="text-2xl font-bold text-sushi-gold">{item.price}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-sushi-red text-white px-8 py-3 rounded-lg font-bold hover:scale-105 transition">
            See Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}
