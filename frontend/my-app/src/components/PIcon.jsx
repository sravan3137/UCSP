import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CircleUser } from 'lucide-react';

export function PIcon() {
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);
    return (
        <div className="relative inline-block text-left absolute top-1 right-1" ref={menuRef}>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-full hover:bg-gray-200 transition-colors"
          >
            <CircleUser className="text-[#00778A]" size={36} />
          </button>
    
          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
              <div className="px-4 py-3 text-sm text-gray-700">
                Signed in as<br /><span className="font-semibold">user@example.com</span>
              </div>
              <div className="border-t border-gray-200" />
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm text-gray-800 hover:bg-gray-100"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      );
}