import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 sm:px-10 py-4 flex justify-between items-center top-0 z-50">
      <Link to="/" className="text-xl font-bold tracking-tight text-gray-900 group flex items-center gap-2">
        <div className="w-6 h-6 bg-black rounded-sm flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
        ShopSwift
      </Link>

      <div className="flex items-center space-x-6 sm:space-x-8 text-sm font-medium text-gray-600">
        <Link to="/" className="hover:text-black transition-colors">Catalog</Link>
        <Link to="/admin/orders" className="hover:text-black transition-colors">Admin</Link>
        
        <Link to="/cart" className="relative group flex items-center hover:text-black transition-colors">
          <svg className="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          Cart
          {cartCount > 0 && (
            <span className="ml-1.5 bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
