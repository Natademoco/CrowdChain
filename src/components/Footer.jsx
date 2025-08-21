import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#f2f2f2] dark:bg-[#1c1c24] rounded-[20px] w-full flex items-center justify-center text-black dark:text-white gap-2 font-epilogue p-4 mt-10 text-center shadow-md ">
      <span className="text-sm sm:text-base">
        © {1900 + new Date().getYear()} CrowdChain — Empowering transparent
        crowdfunding on-chain.
      </span>
    </div>
  );
};

export default Footer;
