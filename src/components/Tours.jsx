import Title from "./Title.jsx";
import { tours } from "../data.js";
import Tour from "./Tour.jsx";

function Tours() {
  return (
    <section className="section" id="tours">
      <Title title={"featured"} subtitle={"tours"} />

      <div className="section-center featured-center">
        {tours.map((tour) => (
          <Tour tour={tour} key={tour.id} />
        ))}
      </div>
    </section>
  );
}
export default Tours;
