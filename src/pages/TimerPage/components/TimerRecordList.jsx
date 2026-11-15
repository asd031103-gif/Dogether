function TimerRecordList({ records, todos, loadError }) {
    return (
        <section>
            <h2>할 일 시간 기록</h2>

            {loadError && <p role="alert">저장된 기록을 불러오지 못했습니다.</p>}
            {!loadError && records.length === 0 && <p>아직 저장된 기록이 없습니다.</p>}

            {records.length > 0 && (
                <ul>
                    {records.map((record) => {
                        const todo = todos.find((item) => item.id === record.todoId);
                        const title =
                            record.todoId === null ? "독립 타이머" : (todo?.title ?? "알 수 없는 할 일");
                        const minutes = Math.floor(record.durationSeconds / 60);
                        const seconds = record.durationSeconds % 60;

                        return (
                            <li key={record.id}>
                                <strong>{title}</strong>
                                {" · "}
                                {minutes}분 {seconds}초
                                {" · "}
                                <time dateTime={record.endedAt}>
                                    {new Date(record.endedAt).toLocaleString("ko-KR")}
                                </time>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    )
}

export default TimerRecordList;