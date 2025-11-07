export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">
          Copyright © {new Date().getFullYear()} Chaitanya Deemed to be University. All Rights Reserved
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Design & Developed by Chaitanya Deemed to be University
        </p>
      </div>
    </footer>
  );
}
