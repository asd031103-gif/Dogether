// 할 일 상세·추가 팝업의 줄 앞 아이콘 (16px, 글자색을 따라감)
const ICON_PATHS = {
  title: "M3 13l1-3.5L11.5 2 14 4.5 6.5 12zM10 3.5L12.5 6",
  date: "M2 6.5h12M5 1.5v3M11 1.5v3M3.5 3h9A1.5 1.5 0 0 1 14 4.5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12.5v-8A1.5 1.5 0 0 1 3.5 3z",
  priority: "M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 8.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z",
  category: "M2 2.5h5.5l6.5 6.5-5 5-6.5-6.5V2.5zM5 5.5h.01",
  goal: "M3.5 14.5V1.5M3.5 2.5h9l-2 3 2 3h-9", // 깃발 (연결 목표)
  status: "M2 8.5l3.5 3.5L14 4",
  memo: "M3 2h10v12H3zM5.5 5.5h5M5.5 8h5M5.5 10.5h3",
  clock: "M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM8 4.5V8l2.5 1.5",
  timer: "M8 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM8 6v3l2 1.2M6.5 1.5h3",
};

export default function InfoIcon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d={ICON_PATHS[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
