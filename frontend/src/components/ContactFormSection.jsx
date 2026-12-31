import React from "react";
import useData from "../hooks/useData";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaSpinner,
} from "react-icons/fa";
import Button from "./ui/Button";
import { contactAPI } from "../api/api";
import { notify } from "./ui/Toastify";

// Helper component for error messages
const ErrorMessage = ({ error }) => {
  if (!error) return null;
  return <p className="text-red-400 text-sm mt-1">{error.message}</p>;
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.1,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2 },
  },
};

const socialLabels = ["WhatsApp", "Instagram", "LinkedIn", "GitHub"];

const ContactFormSection = () => {
  const { services, social } = useData();
  // Initialize useForm hook
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      businessName: "",
      serviceRequired: "",
      message: "",
    },
  });

  // Define the submission logic
  const onSubmit = async (data) => {
    // Omit blank optional fields from the API payload.
    const submitData = { ...data };
    ["email", "businessName", "serviceRequired", "message"].forEach((field) => {
      if (!submitData[field]?.trim()) delete submitData[field];
    });

    try {
      const result = await contactAPI.create(submitData);

      if (result.success) {
        reset();
        notify.success(result.data?.message || "Message sent successfully!");
      } else {
        notify.error(result.error?.message || "Unable to send your message.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      notify.error("Network error. Please check your connection and try again.");
    }
  };

  return (
    <motion.div
      className="space-y-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* Header Section */}
      <motion.div className="text-center mb-12" variants={itemVariants}>
        <h2 className="text-4xl font-bold mb-4">
          Let&apos;s Talk About{" "}
          <span className="bg-gradient-to-r from-[#60a5fa] to-[#818cf8] bg-clip-text text-transparent">
            Your Business
          </span>
        </h2>
        <p className="text-gray-300 text-lg max-w-3xl mx-auto">
          Have a project idea or a business challenge? Let&apos;s explore how
          websites, software and AI automation can help your business grow.
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row gap-8 rounded-2xl p-6 md:p-10 shadow-lg backdrop-blur-lg">
        {/* Left: Form */}
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          variants={itemVariants}
          className="flex-1 flex flex-col gap-4 bg-gray-700/15 shadow-gray-900 shadow-5xl rounded-xl p-6 backdrop-blur-xl shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:scale-[1.005] transition-all duration-300 border border-white/10"
        >
          <div className="mb-4">
            <h3 className="text-2xl font-bold text-white mb-2">
              Get a Free Consultation
            </h3>
            <p className="text-gray-400">
              Share your requirements with us, and our team will suggest a
              suitable solution based on your needs and budget.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={itemVariants}>
              <label htmlFor="contact-name" className="text-white font-bold">
                Full Name<span className="text-cyan-400">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                {...register("name", {
                  required: "Full name is required.",
                  minLength: {
                    value: 2,
                    message: "Full name must be at least 2 characters.",
                  },
                })}
                className="mt-1 w-full rounded-md bg-transparent border border-cyan-500 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200"
                placeholder="Enter your full name"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
              />
              <ErrorMessage error={errors.name} />
            </motion.div>
            <motion.div variants={itemVariants}>
              <label htmlFor="contact-phone" className="text-white font-bold">
                Phone Number<span className="text-cyan-400">*</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                {...register("phone", {
                  required: "Phone number is required.",
                  pattern: {
                    value: /^[0-9+() -]{7,20}$/,
                    message: "Invalid phone number format.",
                  },
                })}
                className="mt-1 w-full rounded-md bg-transparent border border-cyan-500 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200"
                placeholder="Enter your WhatsApp number"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.phone)}
              />
              <ErrorMessage error={errors.phone} />
            </motion.div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={itemVariants}>
              <label htmlFor="contact-email" className="text-white font-bold">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                {...register("email", {
                  validate: (value) =>
                    !value ||
                    /^\S+@\S+\.\S+$/.test(value) ||
                    "Enter a valid email address.",
                })}
                className="mt-1 w-full rounded-md bg-transparent border border-cyan-500 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200"
                placeholder="Enter your email address"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
              />
              <ErrorMessage error={errors.email} />
            </motion.div>
            <motion.div variants={itemVariants}>
              <label
                htmlFor="contact-business-name"
                className="text-white font-bold"
              >
                Business Name
              </label>
              <input
                id="contact-business-name"
                type="text"
                {...register("businessName", {
                  maxLength: {
                    value: 120,
                    message: "Business name must be 120 characters or fewer.",
                  },
                })}
                className="mt-1 w-full rounded-md bg-transparent border border-cyan-500 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200"
                placeholder="Enter your business name"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.businessName)}
              />
              <ErrorMessage error={errors.businessName} />
            </motion.div>
          </div>
          <motion.div variants={itemVariants}>
            <label
              htmlFor="contact-service"
              className="text-white font-bold"
            >
              Select Service
            </label>
            <select
              id="contact-service"
              {...register("serviceRequired")}
              className="mt-1 w-full rounded-md bg-slate-900 border border-cyan-500 px-3 py-2 text-white focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200"
              disabled={isSubmitting}
            >
              <option value="">Select a service</option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>

                  {service.title}
                </option>
              ))}
            </select>
          </motion.div>
          <motion.div variants={itemVariants}>
            <label htmlFor="contact-message" className="text-white font-bold">
              Project Details
            </label>
            <textarea
              id="contact-message"
              rows={4}
              maxLength={5000}
              {...register("message", {
                maxLength: {
                  value: 5000,
                  message: "Project details must be 5000 characters or fewer.",
                },
              })}
              className="mt-1 w-full rounded-md bg-transparent border border-cyan-500 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200 resize-none"
              placeholder="Tell us about your business, challenges or requirements..."
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.message)}
            />
            <ErrorMessage error={errors.message} />
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-4 flex justify-center w-full"
          >
            <Button
              className="justify-center w-full max-w-xs relative z-10 min-h-[48px] px-6 py-3 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
              variant="secondary"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="animate-spin mr-2" />
                  Sending Request...
                </>
              ) : (
                <>
                  Request Free Consultation
                  <span className="text-2xl ml-2">&#8594;</span>
                </>
              )}
            </Button>
          </motion.div>
        </motion.form>

        {/* Right: Info */}
        <motion.div
          variants={itemVariants}
          className="flex-1 bg-gray-700/15 shadow-gray-900 shadow-5xl rounded-xl p-6 flex flex-col justify-between backdrop-blur-xl shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:scale-[1.005] transition-all duration-300 border border-white/10"
        >
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Let&apos;s Find the Right Solution{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                for Your Business
              </span>
            </h2>
            <p className="text-gray-400 mb-6">
              From building your online presence to automating daily tasks,
              we&apos;re here to make technology work for your business.
            </p>

            <div className="space-y-4">
              <motion.div
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors duration-200"
                whileHover={{ x: 5 }}
              >
                <FaMapMarkerAlt
                  aria-hidden="true"
                  className="text-amber-400 bg-transparent border border-cyan-400 rounded-lg text-4xl p-2 flex-shrink-0"
                />
                <div>
                  <h3 className="font-semibold text-white">Our Location</h3>
                  <p className="text-gray-300">
                    Aligarh, Uttar Pradesh, India
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors duration-200"
                whileHover={{ x: 5 }}
              >
                <FaEnvelope
                  aria-hidden="true"
                  className="text-amber-400 bg-transparent border border-cyan-400 rounded-lg text-4xl p-2 flex-shrink-0"
                />
                <div>
                  <h3 className="font-semibold text-white">Email Us</h3>
                  <a
                    href="mailto:novacoders007@gmail.com"
                    className="text-amber-400 hover:underline break-all"
                  >
                    novacoders007@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors duration-200"
                whileHover={{ x: 5 }}
              >
                <FaPhoneAlt
                  aria-hidden="true"
                  className="text-amber-400 bg-transparent border border-cyan-400 rounded-lg text-4xl p-2 flex-shrink-0"
                />
                <div>
                  <h3 className="font-semibold text-white">Call or WhatsApp</h3>
                  <a
                    href="tel:+916397973513"
                    className="text-amber-400 hover:underline"
                  >
                    +91 6397973513
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="mt-8">
            <div className="text-white mb-4 font-semibold">Connect With Us</div>
            <div className="flex flex-wrap gap-3">
              {social.map(({ icon: Icon, url }, index) => (
                <motion.div
                  key={url}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Nova Coders on ${socialLabels[index] || "social media"}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan-400 bg-transparent px-3 py-2 text-sm text-white transition-all duration-200 hover:bg-cyan-400 hover:text-black"
                  >
                    <Icon aria-hidden="true" className="text-lg" />
                    <span>{socialLabels[index] || "Social media"}</span>
                  </a>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-500/20">
              <p className="text-sm text-gray-300">
                <span className="text-cyan-400 font-semibold">
                  Quick Response:
                </span>{" "}
                We typically respond within 24 hours on business days.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ContactFormSection;
