import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import ProductCard from "@/components/ProductCard";

import { mockProducts } from "@/mockProjects";

const sizes = [230, 235, 240, 245, 250, 255, 260, 265, 270, 275, 280, 285, 290];

export default function ProductList() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isToggleOn, setIsToggleOn] = useState(true);
  const [selectedSize, setSelectedSize] = useState([]);

  const visibleProducts =
    filteredProducts.length > 0 ? filteredProducts : products;

  /**
   * >> setState <<
   * -> setState()는 변수를 즉시 바꾸는 게 아니라, React에게 "다음 렌더 때 이 값으로 업데이트해줘"라고 요청을 예약하는 함수
   *
   * >> useEffect가 두 개 이상일 때 코드 순서대로 '직렬 실행'되는가? <<
   *
   * -> "거의 동시에 비동기적으로 실행된다"는 표현이 맞습니다!
   * -> 다만, "정확히 동시에는 아니고, "렌더링 커밋 이후 순차적으로 스케줄링된 비동기 실행"이에요.
   *
   * -> 코드 순서대로 보이지만 사실상 동시에 예약되어 실행되는 구조
   * -> 두 Effect는 "서로 독립적인 비동기 동작" (두 Effect 모두 DOM 커밋 이후에 비동기로 호출된다.)
   */
  useEffect(() => {
    const flatedProducts = Object.values(mockProducts).flat();

    // 대분류
    let filteredProducts = flatedProducts
      .filter((p) => (category === "new" ? p.isNew : true))
      .filter((p) => (category === "best" ? p.isBest : true))
      .filter((p) => p.category === category);

    setProducts(filteredProducts);
  }, [category]);

  useEffect(() => {
    // 소분류(사이즈 등)
    setFilteredProducts(() =>
      products.filter((p) =>
        selectedSize.length > 0
          ? p.sizes.some((s) => selectedSize.includes(s.size)) // 상품의 sizes 배열 중 하나라도 selectedSize에 포함되어 있으면 true
          : true
      )
    );
  }, [selectedSize, products]);

  const toggle = () => setIsToggleOn((prev) => !prev);

  const handleClickSelectedSize = (s) => {
    setSelectedSize(
      (prev) =>
        prev.includes(s)
          ? prev.filter((size) => size !== s) // 이미 있으면 제거
          : [...prev, s] // 없으면 추가
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4">
      <div className="py-8 grid grid-cols-5 gap-8">
        <div className="grid_col_1">
          <div className="font-bold text-3xl mb-2">
            {category.toUpperCase()}
          </div>
          <div className="font-bold text-xl mb-8 text-gray-500">
            275 Results
          </div>
          {isToggleOn && (
            <div className="border-t py-4">
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm font-semibold">사이즈</div>
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1"
                    stroke="currentColor"
                    className="size-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    ></path>
                  </svg>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {sizes.map((s) => (
                  <div
                    onClick={() => handleClickSelectedSize(s)}
                    className={`border rounded text-center py-2 font-semibold text-xs border-gray-300 cursor-pointer ${
                      selectedSize.includes(s)
                        ? "bg-[#0063ba] text-white"
                        : "text-gray-600"
                    }`}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="col-span-4">
          <div className="flex h-[100px] justify-end items-center space-x-8">
            <div>상품명순</div>
            {/* 필터 Toggle */}
            <div className="flex items-center space-x-2">
              <span>{isToggleOn ? "필터닫기" : "필터열기"}</span>
              <button
                type="button"
                onClick={toggle}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                  isToggleOn ? "bg-[#0063ba]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                    isToggleOn ? "translate-x-6" : "translate-x-1"
                  }`}
                ></span>
              </button>
            </div>
            {/*  */}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="flex justify-center mt-16">
            <div className="flex items-center space-x-4 w-fit px-10 py-3 rounded hover:text-[#203864] hover:border-[#203864] text-[#3382c8] border-2 border-[#3382c8] cursor-pointer">
              <div className="font-bold">LOAD MORE</div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
