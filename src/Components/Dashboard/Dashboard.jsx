import { Outlet, useNavigate, useLocation } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div>
      <div className="h-[263px] w-full bg-[#9538E2] text-center text-white p-12">
        <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
        <p>
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <button
            onClick={() => navigate("cart")}
            className={`btn rounded-full w-24 text-lg border border-white ${
              location.pathname.endsWith("cart")
                ? "bg-white text-purple-600 font-bold"
                : "bg-transparent text-white"
            }`}
          >
            Cart
          </button>

          <button
            onClick={() => navigate("wishlist")}
            className={`btn rounded-full w-24 text-lg border border-white ${
              location.pathname.endsWith("wishlist")
                ? "bg-white text-purple-600 font-bold"
                : "bg-transparent text-white"
            }`}
          >
            Wishlist
          </button>
        </div>
      </div>

      <Outlet />
    </div>
  );
};

export default Dashboard;
