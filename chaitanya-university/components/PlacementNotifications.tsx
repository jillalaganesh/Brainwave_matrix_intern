interface PlacementItem {
  id: number;
  company: string;
  date: string;
  package: string;
  role: string;
  batch: string;
}

const placements: PlacementItem[] = [
  {
    id: 1,
    company: "Google India",
    date: "FRI, 06 DEC 2024",
    package: "28.5 LPA",
    role: "Software Engineer",
    batch: "2024-2025",
  },
  {
    id: 2,
    company: "Microsoft Corporation",
    date: "WED, 04 DEC 2024",
    package: "24 LPA",
    role: "Software Development Engineer",
    batch: "2024-2025",
  },
  {
    id: 3,
    company: "Amazon Web Services",
    date: "MON, 02 DEC 2024",
    package: "22 LPA",
    role: "Cloud Solutions Architect",
    batch: "2024-2025",
  },
  {
    id: 4,
    company: "Infosys Limited",
    date: "THU, 28 NOV 2024",
    package: "9.5 LPA",
    role: "Systems Engineer",
    batch: "2024-2025",
  },
  {
    id: 5,
    company: "TCS Digital",
    date: "TUE, 26 NOV 2024",
    package: "7 LPA",
    role: "Digital Engineer",
    batch: "2024-2025",
  },
  {
    id: 6,
    company: "Wipro Technologies",
    date: "FRI, 22 NOV 2024",
    package: "6.5 LPA",
    role: "Project Engineer",
    batch: "2024-2025",
  },
];

export default function PlacementNotifications() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b-2 border-green-600 pb-2">
        Placement Notifications
      </h2>
      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {placements.map((item) => (
          <div
            key={item.id}
            className="border-l-4 border-green-500 pl-4 py-2 hover:bg-gray-50 transition-colors duration-150"
          >
            <h3 className="font-semibold text-gray-900 text-sm">
              {item.company}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{item.date}</p>
            <div className="mt-2 space-y-1">
              <p className="text-sm text-gray-700">
                <span className="font-medium">Role:</span> {item.role}
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Package:</span>{" "}
                <span className="text-green-600 font-semibold">{item.package}</span>
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Batch:</span> {item.batch}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
