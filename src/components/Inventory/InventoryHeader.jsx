
import { useState } from "react";
import { Menu, Bell,  } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function InventoryHeader({ onMenuClick, title }) {
  const { user } = useAuth();




  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white/90 px-5 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {title}
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Inventory Management
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-gray-100 p-3 text-gray-600 hover:bg-gray-50"
        >
          <Bell size={19} />
        </button>

       

        
      </div>
    </header>
  );
}
