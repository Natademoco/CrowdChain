import React from "react";
import { useStateContext } from "../context";
import { DisplayCampaigns } from "../components";

const Home = () => {
  const { campaigns, isLoading } = useStateContext();

  return (
    <div className="flex flex-col gap-10">
      {/* Minimalist hero */}
      <section className="rounded-2xl bg-[#f2f2f2] dark:bg-[#1c1c24] px-6 sm:px-10 py-12 text-center shadow-md">
        <h1 className="font-epilogue text-3xl sm:text-5xl font-semibold tracking-tight text-[#0f0f0f] dark:text-white">
          Fund the future, transparently.
        </h1>
        <p className="mt-4 text-[#4d4d4d] dark:text-[#9ca3af] max-w-2xl mx-auto">
          A next-generation crowdfunding platform that brings trust and
          transparency to everyone — all on-chain.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 text-xs sm:text-sm text-[#6e7682] dark:text-[#808191]">
          <span>Secure</span>
          <span>•</span>
          <span>Decentralized</span>
          <span>•</span>
          <span>Transparent</span>
        </div>
      </section>

      {/* Existing campaigns grid */}
      <DisplayCampaigns
        title="All Campaigns"
        isLoading={isLoading}
        campaigns={campaigns}
      />
    </div>
  );
};

export default Home;
