interface ExamItem {
  id: number;
  title: string;
  date: string;
  description: string;
}

const examinations: ExamItem[] = [
  {
    id: 1,
    title: "B.TECH IV YEAR I SEMESTER REGULAR EXAMINATIONS",
    date: "MON, 09 DEC 2024",
    description: "Regular examinations for B.Tech IV Year I Semester (R20, R21 Regulations) - December 2024.",
  },
  {
    id: 2,
    title: "M.TECH II YEAR I SEMESTER EXAMINATIONS",
    date: "FRI, 06 DEC 2024",
    description: "Regular examinations for M.Tech II Year I Semester - December 2024 session.",
  },
  {
    id: 3,
    title: "SUPPLEMENTARY EXAMINATIONS - ALL YEARS",
    date: "WED, 04 DEC 2024",
    description: "Supplementary examinations for all years and all regulations. Registration deadline: 15th December.",
  },
  {
    id: 4,
    title: "MBA II YEAR I SEMESTER EXAMINATIONS",
    date: "MON, 02 DEC 2024",
    description: "Regular examinations for MBA II Year I Semester - December 2024.",
  },
  {
    id: 5,
    title: "B.TECH III YEAR II SEMESTER REGULAR EXAMINATIONS",
    date: "THU, 28 NOV 2024",
    description: "Time table for B.Tech III Year II Semester Regular Examinations - December 2024.",
  },
  {
    id: 6,
    title: "INTERNAL ASSESSMENT MARKS SUBMISSION",
    date: "TUE, 26 NOV 2024",
    description: "Last date for internal assessment marks submission by faculty. Deadline: 30th November 2024.",
  },
];

export default function ExaminationNotifications() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-orange-600 pb-2">
        Examination Notifications
      </h2>
      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {examinations.map((item) => (
          <div
            key={item.id}
            className="border-l-4 border-orange-500 pl-4 py-2 hover:bg-gray-50 transition-colors duration-150"
          >
            <h3 className="font-semibold text-gray-900 text-sm uppercase">
              {item.title}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{item.date}</p>
            <p className="text-sm text-gray-700 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
