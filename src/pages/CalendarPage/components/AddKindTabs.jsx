import segmentedStyles from "../../../components/common/ui/Segmented.module.css"; // 머리 일·주·월 탭과 같은 모양
import styles from "./AddKindTabs.module.css";

const kindOptions = [
  { value: "event", label: "일정" },
  { value: "todo", label: "할 일" },
];

// 머리 [⊕ 추가]로 연 창 맨 위: [일정 | 할 일] (구글 캘린더 만들기 창처럼, D19)
// value: "event" | "todo" / onChange(kind): 탭을 누르면 그 종류의 창으로 바꾼다
export default function AddKindTabs({ value, onChange }) {
  return (
    <div className={styles.place}>
      <div className={segmentedStyles.segmented} role="group" aria-label="추가할 종류">
        {kindOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${segmentedStyles.segment} ${value === option.value ? segmentedStyles.active : ""}`}
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
