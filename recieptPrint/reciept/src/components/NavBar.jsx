import {
  ArrowLeft,

  LucideChartSpline,
} from "lucide-react";

const NavBar = () => {
  return (
    <div className="flex items-center justify-between">
      <ArrowLeft />

      <p className="text-lg font-bold">Payment Status</p>

      <LucideChartSpline />
    </div>
  );
};

export default NavBar;
