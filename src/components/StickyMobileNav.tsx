import React from "react";
import BookFreeTrialButton from "./BookFreeTrialButton";
import { FaPhoneAlt } from "react-icons/fa";

const StickyMobileNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-[999] shadow-[0_-4px_10px_rgba(0,0,0,0.1)] p-3 flex gap-4">
      <a
        href="tel:+919175784968"
        className="flex-1 flex items-center justify-center gap-2 bg-[#0097B2] text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
      >
        <FaPhoneAlt size={16} />
        Call Us
      </a>
      <div className="flex-1">
        <BookFreeTrialButton className="w-full h-full bg-[#FFBC36] text-white py-3 rounded-xl font-bold shadow-md active:scale-95 transition-transform" />
      </div>
    </div>
  );
};

export default StickyMobileNav;
