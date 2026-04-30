export default function Footer() {
  return (
    <footer className="bg-sushi-dark text-white py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-sushi-gold mb-4">Sushi Express</h4>
            <p className="text-sm opacity-75">Fresh sushi delivered fast.</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#menu" className="opacity-75 hover:text-sushi-gold">Menu</a></li>
              <li><a href="#about" className="opacity-75 hover:text-sushi-gold">About</a></li>
              <li><a href="#hours" className="opacity-75 hover:text-sushi-gold">Hours</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-75 hover:text-sushi-gold">Instagram</a></li>
              <li><a href="#" className="opacity-75 hover:text-sushi-gold">Facebook</a></li>
              <li><a href="#" className="opacity-75 hover:text-sushi-gold">TikTok</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-sm opacity-75">hello@sushiexpress.com</p>
            <p className="text-sm opacity-75">(555) 123-4567</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm opacity-75">
          <p>&copy; 2026 Sushi Express. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
