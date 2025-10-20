import { Link } from "react-router-dom";
import banner from "../../assets/banner.jpg";

const HomeBanner = () => {
  return (
    <div>
      {" "}
      {/* to be modifies */}
      <div className="hero bg-[#9538E2] min-h-[684px] rounded-3xl text-white relative top-0 pb-60">
        <div className="hero-content text-center">
          <div className="max-w-screen-md">
            <h1 className="text-5xl font-bold">
              Upgrade Your Tech Accessories with Gadget Heaven
            </h1>
            <p className="py-6">
              Explore the latest gadgets that will take your experience to the
              next level. From smart devices to the coolest accessories, we have
              it all!
            </p>
            <Link to={"/dashboard"}>
              <button className="btn btn-primary bg-white text-[#9538E2] font-bold text-lg">
                Get Started
              </button>
            </Link>
          </div>
        </div>
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-140px] lg:bottom-[-240px] w-3/5 p-5 border-4 bg-white/30 backdrop-blur-lg rounded-3xl">
          <img src={banner} alt="Banner" className="rounded-3xl" />
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
