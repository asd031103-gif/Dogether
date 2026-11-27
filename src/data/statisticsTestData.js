import { formatDate, formatDateTime } from "../utils/date";


/* 사용 방법 : 개발 서버를 실행하고 앱이 열린 브라우저의 개발자 도구 콘솔에서 아래 코드를 실행. 
 
const { createStatisticsTestData } = await import(
  "/src/data/statisticsTestData.js"
);

const testData = createStatisticsTestData();

const keys = [
  "dogether-todos",
  "dogether-todo-next-id",
  "dogether-timer-records",
];

const backupKey = "dogether-statistics-test-backup";

// 반복 실행해도 최초 백업을 유지합니다.
if (localStorage.getItem(backupKey) === null) {
  const backup = Object.fromEntries(
    keys.map((key) => [key, localStorage.getItem(key)])
  );
  localStorage.setItem(backupKey, JSON.stringify(backup));
}

localStorage.setItem("dogether-todos", JSON.stringify(testData.todos));
localStorage.setItem("dogether-todo-next-id", String(testData.nextTodoId));
localStorage.setItem(
  "dogether-timer-records",
  JSON.stringify(testData.timeRecords)
);

console.log({
  todoCount: testData.todos.length,
  timeRecordCount: testData.timeRecords.length,
});

location.reload();

*/

/* 테스트 전 데이터로 돌아가려면 콘솔에서 다음을 실행.


const backup = JSON.parse(
  localStorage.getItem("dogether-statistics-test-backup")
);

if (backup) {
  for (const [key, value] of Object.entries(backup)) {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, value);
    }
  }

  localStorage.removeItem("dogether-statistics-test-backup");
  location.reload();
}

*/

export function createStatisticsTestData() {
    const todos = [];
    const timeRecords = [];

    // 같은 날짜에 실행하면 같은 데이터를 생성합니다.
    let seed = 20261121;

    function randomInt(min, max) {
        seed = (seed * 16807) % 2147483647;
        return min + (seed % (max - min + 1));
    }

    const categoryIds = [1, 2, 3, 4, 5, null];
    const titles = {
        1: ["React 복습", "알고리즘 문제 풀이", "영어 단어 암기"],
        2: ["근력 운동", "스트레칭", "달리기"],
        3: ["소설 읽기", "기술 서적 읽기", "독서 메모"],
        4: ["컴포넌트 개발", "버그 수정", "코드 리뷰"],
        5: ["방 정리", "주간 계획", "자료 정리"],
        unassigned: ["자유 활동", "개인 작업", "아이디어 정리"],
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let todoId = 10000;
    let recordId = 10000;

    // 오래된 날짜부터 오늘까지 생성합니다.
    for (let daysAgo = 119; daysAgo >= 0; daysAgo -= 1) {
        const date = new Date(today);
        date.setDate(date.getDate() - daysAgo);

        // 데이터가 없는 날짜도 포함합니다.
        if (daysAgo > 0 && daysAgo % 17 === 0) continue;

        const dateText = formatDate(date);
        const todoCount = randomInt(6, 12);

        for (let index = 0; index < todoCount; index += 1) {
            const id = todoId++;
            const categoryId = categoryIds[index % categoryIds.length];
            const candidates = titles[categoryId ?? "unassigned"];
            const title = candidates[randomInt(0, candidates.length - 1)];

            const scheduledAt = new Date(date);
            scheduledAt.setHours(7 + index, 0, 0, 0);

            const createdAt = new Date(date);
            createdAt.setDate(createdAt.getDate() - randomInt(0, 3));
            createdAt.setHours(6, 0, 0, 0);

            const completionChance = date.getDay() === 0 ? 45 : 75;
            const isCompleted = randomInt(1, 100) <= completionChance;
            const completedAt = new Date(scheduledAt);
            completedAt.setMinutes(completedAt.getMinutes() + 55);

            const allocatedTimeSeconds =
                [600, 900, 1800, 2700][randomInt(0, 3)];

            // 완료 여부와 별개로 실제 시간 측정이 없는 Todo도 있습니다.
            const segmentCount = randomInt(0, 3);

            for (let segmentIndex = 0; segmentIndex < segmentCount; segmentIndex += 1) {
                const startedAt = new Date(scheduledAt);
                startedAt.setMinutes(segmentIndex * 20);

                const durationSeconds = randomInt(60, 900);
                const endedAt = new Date(
                    startedAt.getTime() + durationSeconds * 1000
                );

                // 오늘 데이터에서는 미래 시각의 기록을 만들지 않습니다.
                if (endedAt.getTime() > Date.now()) continue;

                timeRecords.push({
                    id: recordId++,
                    todoId: id,
                    startedAt: formatDateTime(startedAt),
                    endedAt: formatDateTime(endedAt),
                    durationSeconds,
                });
            }

            todos.push({
                id,
                userId: 1,
                title: `${title} (${dateText})`,
                memo: "통계 화면 확인용 테스트 데이터",
                dueDate: dateText,
                scheduledTime: `${String(7 + index).padStart(2, "0")}:00`,
                isCompleted: isCompleted && completedAt.getTime() <= Date.now(),
                priority: ["low", "medium", "high"][randomInt(0, 2)],
                categoryId,
                goalId: null,
                createdAt: formatDateTime(createdAt),
                completedAt:
                    isCompleted && completedAt.getTime() <= Date.now()
                        ? formatDateTime(completedAt)
                        : null,
                allocatedTimeSeconds,
            });
        }

        // 지난 날짜에 독립 타이머 기록을 추가합니다.
        if (daysAgo > 0 && daysAgo % 7 === 0) {
            const startedAt = new Date(date);
            startedAt.setHours(21, 0, 0, 0);

            const durationSeconds = randomInt(300, 1800);

            timeRecords.push({
                id: recordId++,
                todoId: null,
                startedAt: formatDateTime(startedAt),
                endedAt: formatDateTime(new Date(
                    startedAt.getTime() + durationSeconds * 1000
                )),
                durationSeconds,
            });
        }
    }

    timeRecords.sort(
        (a, b) => new Date(b.startedAt) - new Date(a.startedAt)
    );

    return { todos, timeRecords, nextTodoId: todoId };
}
