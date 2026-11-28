import { formatDate } from "../../../utils/date";


// 오늘 날짜를 기준으로 3시간 넘은 기록을 체크
const toDayRecord = (data) =>(
  data.timerRecords
  .filter(record=>record.endedAt && formatDate(new Date(record.endedAt)) === formatDate())
  .reduce((total, record) => total + record.durationSeconds,0) >= 3 * 3600
  )


export const timerMedals = [
  { id: 201, group: "timer", isHidden: false, name: "첫 집중", description: "타이머로 1번 집중하기", badgeText: "1", isEarned: (data) => data.timerRecords.length >= 1},
  { id: 202, group: "timer", isHidden: false, name: "누적 10시간", description: "집중 10시간 채우기", badgeText: "10", isEarned: (data) => data.timerRecords.reduce((total, record)=> total + record.durationSeconds,0) >= 10 * 3600 },
  { id: 203, group: "timer", isHidden: false, name: "하루 3시간", description: "하루 3시간 집중하기", badgeText: "3", isEarned: (data) => toDayRecord(data)},
];
