import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { useStateContext } from "../context";
import { cross, logo, menu } from "../assets";
import { navlinks } from "../constants";
import Jazzicon, { jsNumberForAddress } from "react-jazzicon";
import { ConnectWallet, darkTheme, lightTheme } from "@thirdweb-dev/react";

const Navbar = () => {
  const [toggleDrawer, setToggleDrawer] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const { address, themeMode, disconnect } = useStateContext();
  const navLinksForNav = navlinks.filter((l) => l.name !== "Disconnect");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur bg-white/70 dark:bg-[#13131a]/70 border-b border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-7xl sm:px-8 px-4 relative">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="CrowdChain" className="w-9 h-9" />
            <span className="hidden sm:inline font-epilogue text-lg font-semibold text-[#0f0f0f] dark:text-white">
              CrowdChain
            </span>
          </NavLink>

          {/* Center: Nav links (desktop) */}
          <nav className="hidden sm:flex items-center gap-6">
            {navLinksForNav.map((link) => (
              <NavLink
                key={link.name}
                to={link.route}
                className={({ isActive }) =>
                  `font-epilogue text-sm transition-colors ${
                    isActive
                      ? "text-[#6F01Ec]"
                      : "text-[#4d4d4d] dark:text-[#9ca3af] hover:text-[#111827] dark:hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right: wallet, profile (desktop) */}
          <div className="hidden sm:flex items-center gap-2">
            <ConnectWallet
              className={
                "!font-epilogue !bg-[#03dac5] !shadow-md !outline-none !font-semibold !h-10 !py-2 !px-3 !rounded-xl !text-sm"
              }
              theme={
                (themeMode === "Light" &&
                  lightTheme({
                    colors: {
                      accentButtonBg: "#03dac5",
                      primaryButtonBg: "#03dac5",
                      accentText: "#03dac5",
                    },
                  })) ||
                (themeMode === "Dark" &&
                  darkTheme({
                    colors: {
                      accentButtonBg: "#03dac5",
                      primaryButtonBg: "#03dac5",
                      accentText: "#03dac5",
                    },
                  }))
              }
              modalTitle={"CrowdChain"}
              modalSize={"wide"}
              welcomeScreen={{
                img: {
                  src: `${logo}`,
                  width: 200,
                  height: 200,
                },
                title:
                  "Welcome To CrowdChain: A Decentralised CrowdFunding Application",
              }}
              modalTitleIconUrl={logo}
              showThirdwebBranding={false}
            />
            <div className="relative" ref={profileRef}>
              <NavLink to="/profile">
                <div
                  className="w-9 h-9 rounded-full bg-[#f0f0f0] dark:bg-[#2c2f32] flex justify-center items-center cursor-pointer overflow-hidden shadow-md"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsProfileOpen((v) => !v);
                  }}
                >
                  <Jazzicon
                    className="w-[60%] h-[60%] object-contain"
                    diameter={36}
                    seed={jsNumberForAddress(`${address}`)}
                  />
                </div>
              </NavLink>
              {/* Click dropdown */}
              <div
                className={`absolute right-0 mt-2 w-40 rounded-md bg-[#f2f2f2] dark:bg-[#1c1c24] shadow-secondary border border-black/5 dark:border-white/10 ${
                  isProfileOpen ? "block" : "hidden"
                }`}
              >
                <button
                  type="button"
                  className="w-full text-left px-4 py-2 font-epilogue text-sm text-[#b91c1c] hover:bg-[#e5e5e5] dark:hover:bg-[#3a3a43]"
                  onClick={disconnect}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Mobile: logo and menu button */}
          <button
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#f0f0f0] dark:bg-[#2c2f32] shadow-md"
            onClick={() => setToggleDrawer((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <img
              src={toggleDrawer ? cross : menu}
              alt="menu"
              className={`transition-transform ${
                toggleDrawer ? "-rotate-90 w-7 h-7" : "w-6 h-6"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`sm:hidden absolute inset-x-0 top-full origin-top transform transition-all duration-200 ${
          toggleDrawer ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4">
          <nav className="bg-[#f2f2f2] dark:bg-[#1c1c24] rounded-xl shadow-secondary overflow-hidden border border-black/5 dark:border-white/10">
            <ul className="py-2">
              {navLinksForNav.map((link) => (
                <NavLink key={link.name} to={link.route}>
                  {({ isActive }) => (
                    <li
                      className={`flex items-center gap-3 px-4 py-3 ${
                        isActive && "bg-[#e5e5e5] dark:bg-[#3a3a43]"
                      }`}
                      onClick={() => setToggleDrawer(false)}
                    >
                      <img
                        src={link.imgUrl}
                        alt={link.name}
                        className="w-5 h-5"
                      />
                      <span
                        className={`font-epilogue text-sm ${
                          isActive
                            ? "text-[#6F01Ec]"
                            : "text-[#4d4d4d] dark:text-[#808191]"
                        }`}
                      >
                        {link.name}
                      </span>
                    </li>
                  )}
                </NavLink>
              ))}
            </ul>
            <div className="flex items-center justify-end gap-3 px-4 py-3 border-t border-black/5 dark:border-white/10">
              <ConnectWallet
                className={
                  "!font-epilogue !bg-[#03dac5] !shadow-md !outline-none !font-semibold"
                }
                theme={
                  (themeMode === "Light" &&
                    lightTheme({
                      colors: {
                        accentButtonBg: "#03dac5",
                        primaryButtonBg: "#03dac5",
                        accentText: "#03dac5",
                      },
                    })) ||
                  (themeMode === "Dark" &&
                    darkTheme({
                      colors: {
                        accentButtonBg: "#03dac5",
                        primaryButtonBg: "#03dac5",
                        accentText: "#03dac5",
                      },
                    }))
                }
                modalTitle={"CrowdChain"}
                modalSize={"wide"}
                welcomeScreen={{
                  img: {
                    src: `${logo}`,
                    width: 200,
                    height: 200,
                  },
                  title:
                    "Welcome To CrowdChain: A Decentralised CrowdFunding Application",
                }}
                modalTitleIconUrl={logo}
                showThirdwebBranding={false}
              />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
