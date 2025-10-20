import KakaoMap from "@/components/KakaoMap";
import { useState, useRef } from "react";

const regions = [
  { value: "seoul", label: "서울" },
  { value: "busan", label: "부산" },
  { value: "daegu", label: "대구" },
  { value: "incheon", label: "인천" },
  { value: "gwangju", label: "광주" },
  { value: "daejeon", label: "대전" },
  { value: "ulsan", label: "울산" },
  { value: "sejong", label: "세종" },
  { value: "gyeonggi", label: "경기" },
  { value: "gangwon", label: "강원" },
  { value: "chungbuk", label: "충북" },
  { value: "chungnam", label: "충남" },
  { value: "jeonbuk", label: "전북" },
  { value: "jeonnam", label: "전남" },
  { value: "gyeongbuk", label: "경북" },
  { value: "gyeongnam", label: "경남" },
  { value: "jeju", label: "제주" },
];

const stores = [
  {
    id: 1,
    concept: "SPORTS",
    title: "대구상사",
    address: "대구광역시 달서구 달서대로 435, 1층 스케쳐스",
    phone: "053-583-0707",
    lat: 37.5665,
    lng: 126.978,
  },
  {
    id: 2,
    concept: "SPORTS",
    title: "부산서면점",
    address: "부산광역시 부산진구 서면로 20",
    phone: "051-803-1234",
    lat: 35.1576,
    lng: 129.059,
  },
  {
    id: 3,
    concept: "KIDS",
    title: "대구동성로점",
    address: "대구광역시 중구 동성로4길 12",
    phone: "053-425-5678",
    lat: 35.8685,
    lng: 128.598,
  },
  {
    id: 4,
    concept: "SPORTS",
    title: "인천구월점",
    address: "인천광역시 남동구 구월로 120",
    phone: "032-432-7788",
    lat: 37.4483,
    lng: 126.701,
  },
  {
    id: 5,
    concept: "SPORTS",
    title: "광주충장로점",
    address: "광주광역시 동구 충장로 55",
    phone: "062-224-9900",
    lat: 35.146,
    lng: 126.919,
  },
  {
    id: 6,
    concept: "KIDS",
    title: "대전은행동점",
    address: "대전광역시 중구 중앙로 123",
    phone: "042-252-4455",
    lat: 36.327,
    lng: 127.427,
  },
  {
    id: 7,
    concept: "SPORTS",
    title: "제주중앙점",
    address: "제주특별자치도 제주시 중앙로 45",
    phone: "064-752-8800",
    lat: 33.4996,
    lng: 126.5312,
  },
];

export default function Store() {
  const [activeId, setActiveId] = useState(null);
  const addressRef = useRef({
    city: null,
    street: null,
  });
  const [store, setStore] = useState(stores);

  const searchStore = () => {
    const city = addressRef.current["city"].value;
    const street = addressRef.current["street"].value;
    console.log(city, street);

    console.log(store);
    // const filteredStores = store.filter((st) => st.address.includes(city));
    // console.log(filteredStores);
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4">
      <div className="py-8 space-y-4">
        <div className="font-bold text-3xl pb-4">매장찾기</div>
        <div className="bg-gray-100 px-10 py-8 space-y-2">
          <div className="flex items-center space-x-1">
            <div className="w-[100px]">주소검색</div>
            <div className="relative inline-block">
              <select
                ref={(el) => (addressRef.current.city = el)}
                defaultValue=""
                className="min-w-[150px] text-sm rounded border border-gray-200 bg-white px-4 py-2 pr-8 appearance-none"
              >
                <option value="">주소 선택</option>
                {regions.map((region) => (
                  <option vale={region.value}>{region.label}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                <svg
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 9l6 6 6-6"
                  ></path>
                </svg>
              </div>
            </div>
            <input
              ref={(el) => (addressRef.current.street = el)}
              className="min-w-[150px] w-[300px] text-sm rounded border border-gray-200 bg-white px-4 py-2 pr-8"
              placeholder="상세주소 입력"
              type="text"
            />
            <button
              onClick={searchStore}
              className="cursor-pointer border border-[#0063ba] font-semibold flex items-center bg-[#0063ba] text-white px-4 h-[38px] text-sm"
            >
              <div>매장검색</div>
            </button>
            <div className="flex-grow"></div>
            <button className="cursor-pointer border border-[#0063ba] font-semibold flex items-center text-[#0063ba] bg-white px-4 h-[38px] text-sm">
              <div>고객센터</div>
            </button>
            <button className="cursor-pointer border border-[#0063ba] font-semibold flex items-center text-[#0063ba] bg-white px-4 h-[38px] text-sm">
              <div>매장 개설 문의</div>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-[100px]">컨셉별</div>
            <div className="relative inline-block">
              <select
                defaultValue=""
                className="min-w-[150px] text-sm rounded border border-gray-200 bg-white px-4 py-2 pr-8 appearance-none"
              >
                <option value="">전체</option>
                <option>SPORTS</option>
                <option>KIDS</option>
                <option>USA</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                <svg
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 9l6 6 6-6"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
        <div className="flex bg-gray-100 px-8 py-6 space-x-16">
          <div className="w-[500px] h-[420px] overflow-auto flex flex-col -space-y-0.5">
            {stores.map((store) => (
              <div
                key={store.id}
                className="border-2 cursor-pointer hover:z-10 flex p-4 hover:bg-gray-200 border-white"
              >
                <div className="pt-1 pr-8">
                  <img width="24" src="/images/icon_marker.png" />
                </div>
                <div className="flex-grow">
                  <div className="text-[#0063ba] text-sm">
                    [{store.concept}] {store.title}
                  </div>
                  <div className="text-xs">{store.address}</div>
                  <div className="text-gray-500 text-xs">{store.phone}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex-grow">
            <KakaoMap
              markers={stores}
              activeId={activeId} // ← 현재 포커스
              focusLevel={5} // ← 클릭 시 줌 레벨(원하면 조정)
              animate // ← panTo 애니메이션
              markerIconUrl="/images/icon_marker.png"
              markerIconSize={{ w: 24, h: 28 }}
              markerIconAnchor={{ x: 12, y: 28 }}
              level={7} // 초기 레벨
              height={420}
              showMapType
              showZoom
              onMarkerClick={setActiveId} // 마커 클릭해도 카드와 동기화
            />
          </div>
        </div>
      </div>
    </div>
  );
}
