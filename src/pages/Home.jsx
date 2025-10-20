import ProductCard from "@/components/ProductCard";
import { mockProducts } from "@/mockProjects";
import { useState, useEffect } from "react";

const Home = () => {
  const [cateWeekly, setCateWeekly] = useState("women");
  const [cateArrival, setCateArrival] = useState("women");
  const [top3Weekly, setTop3Weekly] = useState([]);
  const [top3Arrival, setTop3Arrival] = useState([]);

  const categories = ["women", "men", "kids"];

  useEffect(() => {
    const top3_Weekly = Object.values(mockProducts)
      .flat()
      .filter((p) => p.category === cateWeekly)
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 3);
    const top3_Arrival = Object.values(mockProducts)
      .flat()
      .filter((p) => p.category === cateArrival)
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 3);

    setTop3Weekly(top3_Weekly);
    setTop3Arrival(top3_Arrival);
  }, [cateWeekly, cateArrival]);

  return (
    <div>
      <div className="h-[300px] w-full bg-stone-200"></div>
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="pt-16 pb-8 font-extrabold text-4xl text-center">
          WEEKLY BEST
        </div>
        <div className="flex font-extrabold text-xl pb-16 space-x-16 justify-center">
          {categories.map((cate) => (
            <div
              onClick={() => setCateWeekly(cate)}
              className={`cursor-pointer ${
                cateWeekly === cate ? "" : "text-gray-300"
              }`}
            >
              {cate.toUpperCase()}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-8">
          {top3Weekly.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="pt-16 pb-8 font-extrabold text-4xl text-center">
          NEW ARRIVAL
        </div>
        <div className="flex font-extrabold text-xl pb-16 space-x-16 justify-center">
          {categories.map((cate) => (
            <div
              onClick={() => setCateArrival(cate)}
              className={`cursor-pointer ${
                cateArrival === cate ? "" : "text-gray-300"
              }`}
            >
              {cate.toUpperCase()}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-5 gap-8">
          {top3Arrival.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
