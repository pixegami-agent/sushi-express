export default function Hours() {
  const hours = [
    { day: 'Monday - Friday', time: '11:00 AM - 10:00 PM' },
    { day: 'Saturday', time: '12:00 PM - 11:00 PM' },
    { day: 'Sunday', time: '12:00 PM - 9:00 PM' },
  ];

  return (
    <section id="hours" className="py-20 bg-gray-50">
      <div className="container">
        <h2 className="text-4xl font-bold text-center mb-12 text-sushi-dark">
          Hours & Location
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-sushi-red mb-6">Hours</h3>
            <div className="space-y-4">
              {hours.map((h, i) => (
                <div key={i} className="flex justify-between">
                  <span className="font-semibold">{h.day}</span>
                  <span className="text-gray-600">{h.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 text-sm text-gray-600">
              <p>Closed major holidays</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-sushi-red mb-6">Location</h3>
            <div className="space-y-3">
              <p>
                <span className="font-semibold">📍</span> 123 Main Street<br />
                Your City, ST 12345
              </p>
              <p>
                <span className="font-semibold">📞</span> (555) 123-4567
              </p>
              <p>
                <span className="font-semibold">📧</span> hello@sushiexpress.com
              </p>
            </div>
            <button className="mt-6 w-full bg-sushi-red text-white py-2 rounded-lg font-bold hover:scale-105 transition">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
