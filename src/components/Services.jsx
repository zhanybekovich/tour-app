import Title from "./Title.jsx";
import { services } from "../data.js";
import Service from "./Service.jsx";

function Services() {
  return (
    <section className="section services" id="services">
      <Title title={"our"} subtitle={"services"} />

      <div className="section-center services-center">
        {services.map((service) => (
          <Service key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
export default Services;
