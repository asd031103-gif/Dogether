import { addDays, formatDate } from "../utils/date.js";
import { exampleUsers } from "./socialMockData.js";

export const mockGoals = [
  {
    id: 1,
    userId: 101,
    title: "올해 책 30권 읽기",
    description: "꾸준히 독서하는 습관 만들기",
    type: "quantity",
    targetAmount: 30,
    unit: "권",
    periodType: "year",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    visibility: "public",
    togetherGroupId: null,
    isShownOnHome: false,
  },
  {
    id: 2,
    userId: 101,
    title: "코딩 100시간",
    description: "개인 프로젝트와 알고리즘 공부",
    type: "time",
    targetAmount: 100,
    unit: "시간",
    periodType: "year",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    visibility: "private",
    togetherGroupId: null,
    isShownOnHome: false,
  },
  {
    id: 3,
    userId: 102,
    title: "함께 독서 5권",
    description: "읽고 싶은 책을 한 권씩 끝내요.",
    type: "quantity",
    targetAmount: 5,
    unit: "권",
    periodType: "year",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    visibility: "public",
    togetherGroupId: null,
    isShownOnHome: false,
  },
  {
    id: 4,
    userId: 103,
    title: "함께 집중 10시간",
    description: "타이머로 집중한 시간을 쌓아요.",
    type: "time",
    targetAmount: 10,
    unit: "시간",
    periodType: "year",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    visibility: "public",
    togetherGroupId: null,
    isShownOnHome: false,
  },
];

const exploreTopics = [
  ["아침 산책", "산책한 날마다 한 번씩 기록해요", 12, "회"],
  ["한국 소설 읽기", "읽고 싶은 소설을 한 권씩 골라요", 4, "권"],
  ["영어 회화 연습", "짧은 문장을 입으로 반복해요", 8, "시간"],
  ["코딩 문제 풀이", "매일 한 문제씩 풀이를 정리해요", 15, "문제"],
  ["드로잉 연습", "일상에서 관찰한 장면을 스케치해요", 6, "시간"],
  ["주말 등산", "가까운 산책로부터 시작해요", 4, "회"],
  ["기타 연습", "좋아하는 곡을 천천히 연습해요", 10, "시간"],
  ["독서 노트 쓰기", "마음에 남은 문장과 생각을 기록해요", 8, "편"],
  ["기초 체력 운동", "내 페이스로 스트레칭과 근력 운동을 해요", 12, "회"],
  ["자격증 공부", "기출문제와 오답을 차례로 복습해요", 20, "시간"],
  ["집밥 만들기", "간단한 요리를 한 가지씩 직접 해봐요", 6, "회"],
  ["사진 산책 기록", "산책하면서 발견한 장면을 남겨요", 15, "장"],
  ["웹 개발 실습", "작은 기능을 나눠 구현해요", 12, "시간"],
  ["영어 단어 복습", "헷갈리는 단어부터 다시 익혀요", 50, "개"],
  ["프레젠테이션 연습", "발표를 소리 내서 읽고 시간을 재요", 5, "시간"],
  ["동네 카페 탐방", "방문한 곳마다 분위기를 짧게 정리해요", 5, "곳"],
  ["피아노 연습", "어려운 마디를 천천히 반복해요", 8, "시간"],
  ["일기 쓰기", "하루 중 기억에 남은 일을 한 줄씩 적어요", 14, "편"],
  ["수영 연습", "쉬는 날을 끼워 꾸준히 수영해요", 8, "회"],
  ["포트폴리오 정리", "작업 사례와 맡았던 역할을 정리해요", 10, "시간"],
  ["읽은 책 소개", "친구에게 소개할 책을 짧게 요약해요", 5, "편"],
  ["주간 식단 계획", "한 주치 메뉴를 미리 적어봐요", 4, "회"],
  ["일본어 듣기 연습", "짧은 영상을 듣고 표현을 받아 적어요", 6, "시간"],
  ["러닝 기록", "무리하지 않고 일정한 페이스를 유지해요", 10, "회"],
  ["글쓰기 연습", "관심 있는 주제로 짧은 글을 써요", 8, "시간"],
  ["책상 정리", "한 번에 한 서랍씩 정리해요", 5, "회"],
  ["데이터 분석 실습", "작은 데이터로 차트와 보고서를 만들어요", 15, "시간"],
  ["감사 기록", "하루에 감사한 일을 한 가지 적어요", 20, "편"],
  ["새 레시피 익히기", "처음 보는 조리법을 하나씩 시도해요", 6, "개"],
  ["온라인 강의 복습", "강의 노트를 보며 핵심을 다시 정리해요", 12, "시간"],
];

export function addExploreExamples(goals, firstId, today = formatDate()) {
  let nextId = firstId;
  const examples = exploreTopics.flatMap(([title, description, targetAmount, unit], index) => {
    const userId = exampleUsers[index % exampleUsers.length].id;
    if (goals.some((goal) => goal.userId === userId && goal.title === title)) return [];
    return [{
      id: nextId++,
      userId, title, description, targetAmount, unit,
      type: unit === "시간" ? "time" : "quantity",
      periodType: "month",
      startDate: today,
      endDate: addDays(today, 30),
      visibility: "public",
      togetherGroupId: null,
      isShownOnHome: false,
    }];
  });
  return [...goals, ...examples];
}
