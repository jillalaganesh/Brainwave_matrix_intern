export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold text-center mb-4">
          Chaitanya Deemed to be University
        </h1>
        <nav className="flex justify-center gap-8 text-sm font-medium">
          <a
            href="#bulletin"
            className="hover:text-blue-200 transition-colors duration-200"
          >
            Bulletin Board
          </a>
          <a
            href="#examinations"
            className="hover:text-blue-200 transition-colors duration-200"
          >
            Examination Notifications
          </a>
          <a
            href="#placements"
            className="hover:text-blue-200 transition-colors duration-200"
          >
            Placements
          </a>
        </nav>
      </div>
    </header>
  );
}
