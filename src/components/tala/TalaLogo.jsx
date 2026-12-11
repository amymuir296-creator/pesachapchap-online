import React from 'react';

export default function TalaLogo({ className = "h-9", iconSize = "w-10 h-10", textSize = "text-2xl" }) {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Tala Hand & Coin Icon inside purple rounded tile */}
      <div className={`${iconSize} rounded-xl bg-[#2e0d52] flex items-center justify-center p-2 shadow-sm shrink-0`}>
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Dollar coin floating above palm */}
          <circle cx="16" cy="9" r="4.5" fill="#FF5500" />
          <path
            d="M16 6.8V11.2M14.5 7.8C14.5 7.3 15 7 16 7C17 7 17.5 7.4 17.5 8C17.5 9 14.5 8.8 14.5 10C14.5 10.7 15.1 11 16 11C16.9 11 17.5 10.6 17.5 10.1"
            stroke="#2e0d52"
            strokeWidth="1.1"
            strokeLinecap="round"
          />

          {/* Supportive open hand holding/receiving cash */}
          <path
            d="M7 21C7 21 8.5 22.5 11 23C13.5 23.5 19 23.5 22 22C24.5 20.7 25 19.5 25 18C25 16.5 23.5 16 21.5 16.5C19.5 17 16 18 14 17.5C12 17 9.5 16 9.5 16L7 18.5V21Z"
            fill="#FF5500"
          />
          <path
            d="M6 19L9.5 16C9.5 16 11 16.8 13.5 17.2C15.5 17.6 19 16.8 21 16.2C22.5 15.8 23.8 16.2 24.2 17.2"
            stroke="#FF7A33"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Tala Loans Brand Typography */}
      <div className="flex items-center font-extrabold tracking-tight">
        <span className={`text-[#FF5500] ${textSize} font-bold mr-1.5`}>Tala</span>
        <span className={`text-[#2e0b51] ${textSize} font-bold`}>Loans</span>
      </div>
    </div>
  );
}
