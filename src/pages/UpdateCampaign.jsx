import React, { useEffect, useState } from "react";
import { useStateContext } from "../context";
import { money } from "../assets";
import { CustomButton, FormField, Loader } from "../components";
import { checkIfImage } from "../utils";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const UpdateCampaign = () => {
  const { campaignId } = useParams();
  const navigate = useNavigate();

  const {
    updateCampaign,
    campaigns,
    address,
    contract,
    isLoading,
    setIsLoading,
  } = useStateContext();
  const [isUpdating, setIsUpdating] = useState(false);
  const [form, setForm] = useState(null);
  const [initialForm, setInitialForm] = useState(null);

  useEffect(() => {
    if (campaigns?.length > 0 && address) {
      const campaign = campaigns.find((c) => c.id === Number(campaignId));
      if (campaign.owner !== address) {
        toast.warning(
          "Unauthorized access. Please connect the campaign owner's wallet.",
          {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
          }
        );
        navigate("/");
        return;
      }
      if (campaign) {
        const formattedDeadline = new Date(campaign.deadline)
          .toISOString()
          .substring(0, 10);

        setForm({
          ...campaign,
          deadline: formattedDeadline,
        });
        setInitialForm({
          ...campaign,
          deadline: formattedDeadline,
        });
      }
    }
  }, [campaigns, campaignId, address, contract]);

  const handleFormFieldChange = (fieldName, e) => {
    setForm((prevForm) => ({
      ...prevForm,
      [fieldName]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    console.log("Submitting form...");
    e.preventDefault();

    if (isUpdating || !form) return;

    setIsUpdating(true);

    const isFormChanged = JSON.stringify(form) !== JSON.stringify(initialForm);

    if (isFormChanged) {
      checkIfImage(form?.image, async (exists) => {
        if (exists) {
          setIsLoading(true);
          console.log("before calling updateCampaign");
          await updateCampaign(form);
          console.log("after calling updateCampaign");

          setIsLoading(false);
          setIsUpdating(false);
          navigate("/");
        } else {
          toast.warning(
            "Provide a valid image URL before submitting the form.",
            {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "dark",
            }
          );
          setForm({ ...form, image: "" });
          setIsUpdating(false);
        }
      });
    } else {
      toast.warning("No changes made. Please make changes before updating.", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
      setIsUpdating(false);
      return;
    }
    console.log("Form submitted.");
  };

  return (
    <div className="bg-[#f2f2f2] dark:bg-[#1c1c24] rounded-2xl sm:p-10 p-5 shadow-md">
      {(isLoading || isUpdating) && <Loader />}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="font-epilogue font-semibold text-2xl sm:text-3xl text-[#0f0f0f] dark:text-white">
          Edit Campaign
        </h1>
        <div className="inline-flex items-center gap-3 text-xs text-[#6e7682] dark:text-[#808191]">
          <img src={money} alt="money" className="w-5 h-5" />
          <span>100% of funds go to the creator</span>
        </div>
      </div>

      {form && (
        <form onSubmit={handleSubmit} className="w-full mt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              labelName="Your Name *"
              placeholder="e.g. Kiran Mahajan"
              inputType="text"
              value={form.name}
              handleChange={(e) => handleFormFieldChange("name", e)}
            />

            <FormField
              labelName="Campaign Title *"
              placeholder="e.g. Community relief fund"
              inputType="text"
              value={form.title}
              handleChange={(e) => handleFormFieldChange("title", e)}
            />

            <FormField
              labelName="Select Category *"
              isCategory
              value={form.category}
              handleChange={(e) => handleFormFieldChange("category", e)}
            />
          </div>

          <FormField
            labelName="Story *"
            placeholder="Tell people what your campaign is about"
            isTextArea
            value={form.description}
            handleChange={(e) => handleFormFieldChange("description", e)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              labelName="Goal *"
              placeholder="e.g. ETH 0.50"
              inputType="number"
              value={form.target}
              handleChange={(e) => handleFormFieldChange("target", e)}
            />

            <FormField
              labelName="End Date *"
              inputType="date"
              value={form.deadline}
              handleChange={(e) => handleFormFieldChange("deadline", e)}
            />
          </div>

          <FormField
            labelName="Campaign Image *"
            placeholder="Paste a valid image URL"
            inputType="url"
            value={form.image}
            handleChange={(e) => handleFormFieldChange("image", e)}
          />

          <div className="flex justify-end">
            <CustomButton
              btnType="submit"
              title="Edit Campaign"
              styles="bg-[#6F01Ec] text-white"
              isDisabled={isUpdating || isLoading || !form}
            />
          </div>
        </form>
      )}
    </div>
  );
};

export default UpdateCampaign;
