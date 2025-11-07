interface BulletinItem {
  id: number;
  title: string;
  date: string;
  description: string;
}

const bulletins: BulletinItem[] = [
  {
    id: 1,
    title: "B.TECH IV YEAR I SEMESTER REGULAR EXAMINATIONS - DECEMBER 2024",
    date: "MON, 02 DEC 2024",
    description: "Time table for B.Tech IV Year I Semester Regular Examinations scheduled for December 2024.",
  },
  {
    id: 2,
    title: "WORKSHOP ON ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING",
    date: "FRI, 29 NOV 2024",
    description: "Three-day workshop on AI/ML applications in modern technology. Registration open for all students.",
  },
  {
    id: 3,
    title: "SEMESTER FEE PAYMENT NOTIFICATION",
    date: "WED, 27 NOV 2024",
    description: "Last date for semester fee payment extended to 10th December 2024. Late fee applicable after deadline.",
  },
  {
    id: 4,
    title: "ANNUAL CULTURAL FEST - SPANDANA 2024",
    date: "MON, 25 NOV 2024",
    description: "Annual cultural festival Spandana 2024 scheduled for 15th-17th December. Student registrations open.",
  },
  {
    id: 5,
    title: "GUEST LECTURE ON BLOCKCHAIN TECHNOLOGY",
    date: "THU, 21 NOV 2024",
    description: "Guest lecture by industry expert on Blockchain and Cryptocurrency. Venue: Auditorium, Time: 2:00 PM.",
  },
  {
    id: 6,
    title: "SPORTS DAY CELEBRATIONS",
    date: "TUE, 19 NOV 2024",
    description: "Annual Sports Day celebrations on 5th December 2024. All students encouraged to participate.",
  },
];

export default function BulletinBoard() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-blue-600 pb-2">
        Bulletin Board
      </h2>
      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {bulletins.map((item) => (
          <div
            key={item.id}
            className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-gray-50 transition-colors duration-150"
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
