import { formatDate } from "./date";

// 날짜와 단위(일, 주, 월)를 받아서 통계 범위를 계산하여 객체로 반환하는 유틸 함수 return {시작범위,종료범위}
export function getStatisticsRange(period, selectedDate) {
    const [year, month, day] = selectedDate.split("-").map(Number);
    const start = new Date(year, month - 1, day);
    const end = new Date(year, month - 1, day);

    if (period === "month") {
        start.setDate(1);
        end.setMonth(end.getMonth() + 1, 0);
    } else if (period == "week") {
        const daysSinceMonday = (start.getDay() + 6) % 7;
        start.setDate(start.getDate() - daysSinceMonday);
        end.setTime(start.getTime());
        end.setDate(end.getDate() + 6);
    }

    return {
        startDate: formatDate(start),
        endDate: formatDate(end),
    };
}

// todo 목록과 시간 측정 기록 목록과 통계 측정 범위를 받아서 객체로 반환하는 유틸 함수 return {총 todo 수, 완료된 todo 수, 총 시간}
export function calculateStatistics(todos, timeRecords, range, categories) {
    const isInRange = (date) =>
        date >= range.startDate && date <= range.endDate;

    // 집계 대상 todos
    const periodTodos = todos.filter((todo) => isInRange(todo.dueDate));

    //  집계 대상 기록
    const periodRecords = timeRecords.filter((record) => {
        const startedAt = new Date(record.startedAt);

        return (
            !Number.isNaN(startedAt.getTime()) &&
            Number.isFinite(record.durationSeconds) &&
            record.durationSeconds > 0 &&
            isInRange(formatDate(startedAt))
        );
    });

    const todosById = new Map(todos.map((todo) => [todo.id, todo]));

    const categoryMap = new Map(
        categories.map((category) => [
            category.id,
            {
                categoryId: category.id,
                categoryName: category.name,
                todoCount: 0,
                completedTodoCount: 0,
                durationSeconds: 0,
            },
        ])
    );

    categoryMap.set(null, {
        categoryId: null,
        categoryName: "미분류",
        todoCount: 0,
        completedTodoCount: 0,
        durationSeconds: 0,
    });

    const getCategoryStat = (todo) =>
        categoryMap.get(todo?.categoryId) ?? categoryMap.get(null);

    // 카테고리 별 todo 및 완료된 todo 집계
    for (const todo of periodTodos) {
        const stat = getCategoryStat(todo);
        stat.todoCount += 1;

        if (todo.isCompleted) {
            stat.completedTodoCount += 1;
        }
    }

    // 카테고리 별 누적 시간 집계
    for (const record of periodRecords) {
        const todo = todosById.get(record.todoId);
        getCategoryStat(todo).durationSeconds += record.durationSeconds;
    }

    return {
        totalTodoCount: periodTodos.length,
        completedTodoCount: periodTodos.filter((todo) => todo.isCompleted).length,
        totalDurationSeconds: periodRecords.reduce(
            (total, record) => total + record.durationSeconds,
            0
        ),
        categoryStats: [...categoryMap.values()],
    };
}