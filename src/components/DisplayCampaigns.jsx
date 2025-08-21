import React from "react";
import { useNavigate } from "react-router-dom";
import { loader } from "../assets";
import FundCard from "./FundCard";
import { v4 as uuidv4 } from "uuid";

const DisplayCampaigns = ({ title, isLoading, campaigns }) => {
  const navigate = useNavigate();

  const handleNavigateDetails = (campaign) => {
    console.log("campaigns from DisplayCampaigns", campaign);
    navigate(`/campaign-details/${campaign.id}`);
  };
  return (
    <div>
      <h1 className="font-epilogue font-semibold text-lg text-black dark:text-white text-left">
        {title} ({campaigns?.length})
      </h1>
      <div className="mt-5">
        {isLoading && (
          <div className="flex items-center justify-center py-10">
            <img
              src={loader}
              alt="loader"
              className="w-24 h-24 object-contain"
            />
          </div>
        )}
        {!isLoading && campaigns?.length === 0 && (
          <p className="font-epilogue font-semibold text-sm leading-8 text-[#4e4e4e] dark:text-[#818183]">
            You have not created any campaigns yet
          </p>
        )}

        {!isLoading && campaigns?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {campaigns?.map((campaign) => (
              <FundCard
                key={uuidv4()}
                {...campaign}
                handleClick={() => handleNavigateDetails(campaign)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DisplayCampaigns;
