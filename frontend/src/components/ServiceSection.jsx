import React from "react";
import useData from "../hooks/useData";
import ServiceCard from "../components/ServiceCard";
import Button from "./ui/Button";
import { useNavigate } from "react-router-dom";


const ServicesSection = () => {
  const { services } = useData();
  const navigate = useNavigate();
  const allServicesHandler = () => {
    navigate("/services");
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-white md:text-4xl">
            Our{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <h3 className="mb-3 text-xl font-semibold text-cyan-200 md:text-2xl">
            Digital Solutions for Your Business Growth
          </h3>
          <p className="leading-relaxed text-gray-300">
            From building your online presence to automating daily operations,
            we provide practical and affordable technology solutions tailored
            to your business needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services
            .filter((service) => service.showOnHome)
            .map((service) => (
            <ServiceCard
              key={service.slug}
              {...service}
              title={service.homeTitle || service.title}
              description={service.homeDescription || service.description}
            />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <Button onClick={allServicesHandler}>View All Services →</Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
