import { useState } from "react";
import { useSocial } from "../../../contexts/socialContext";
import { useLocation } from "react-router-dom";
import Button from "../../../components/common/ui/Button";
import styles from "../../shared/GoalSocial.module.css";

const GoalForm = ({ onSubmit, initialData = null }) => {
  const { preferences } = useSocial();
  const { state } = useLocation();
  const requestedPeriod = ["day", "week", "month", "year"].includes(state?.periodType)
    ? state.periodType : "year";
  const [formData, setFormData] = useState(() => ({
  title: initialData?.title ?? "",
  description: initialData?.description ?? "",
  type: initialData?.type ?? "quantity",
  targetAmount: initialData?.targetAmount ?? "",
  unit: initialData?.unit ?? "",
  periodType: initialData?.periodType ?? requestedPeriod,
  startDate: initialData?.startDate ?? "",
  endDate: initialData?.endDate ?? "",
  visibility: initialData?.visibility ?? preferences.goalVisibility ?? "private",
}));

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("목표 이름을 입력해주세요.");
      return;
    }

    if (Number(formData.targetAmount) <= 0) {
      alert("목표량은 0보다 커야 합니다.");
      return;
    }

    if (
      formData.startDate &&
      formData.endDate &&
      formData.startDate > formData.endDate
    ) {
      alert("종료 날짜는 시작 날짜보다 빠를 수 없습니다.");
      return;
    }

    if (formData.type === "quantity" && !formData.unit.trim()) {
      alert("수량 단위를 입력해주세요.");
      return;
    }

    onSubmit({
      ...formData,
      targetAmount: Number(formData.targetAmount),
      unit: formData.type === "time" ? "시간" : formData.unit.trim(),
    });
  };

  return (
    <form className={styles.panel} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>{initialData ? "목표 수정" : "새 목표 만들기"}</h2>

      <div className={styles.formFields}>
        <div className={`${styles.field} ${styles.fullField}`}>
          <label htmlFor="goal-title">목표 이름</label>
          <input
            id="goal-title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className={`${styles.field} ${styles.fullField}`}>
          <label htmlFor="goal-description">설명</label>
          <textarea
            id="goal-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-type">목표 유형</label>
          <select
            id="goal-type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="quantity">수량형</option>
            <option value="time">시간형</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-target">목표량</label>
          <input
            id="goal-target"
            name="targetAmount"
            type="number"
            min="0.01"
            step="any"
            value={formData.targetAmount}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-unit">단위</label>
          <input
            id="goal-unit"
            name="unit"
            value={formData.type === "time" ? "시간" : formData.unit}
            readOnly={formData.type === "time"}
            onChange={handleChange}
            placeholder="권, 시간 등"
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-period">기간 유형</label>
          <select
            id="goal-period"
            name="periodType"
            value={formData.periodType}
            onChange={handleChange}
          >
            <option value="day">일간</option>
            <option value="week">주간</option>
            <option value="month">월간</option>
            <option value="year">연간</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-start">시작 날짜</label>
          <input
            id="goal-start"
            name="startDate"
            type="date"
            value={formData.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-end">종료 날짜</label>
          <input
            id="goal-end"
            name="endDate"
            type="date"
            value={formData.endDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="goal-visibility">공개 범위</label>
          <select
            id="goal-visibility"
            name="visibility"
            disabled={initialData?.togetherGroupId != null}
            value={formData.visibility}
            onChange={handleChange}
          >
            <option value="private">비공개</option>
            <option value="friends">친구 공개</option>
            <option value="public">전체 공개</option>
          </select>
        </div>

      </div>

      {initialData?.togetherGroupId != null && <p>같이하기 참여자에게 진행률이 표시됩니다.</p>}

      <div className={styles.actions}>
        <Button type="submit">{initialData ? "수정 완료" : "목표 추가"}</Button>
      </div>
    </form>
  );
};

export default GoalForm;
