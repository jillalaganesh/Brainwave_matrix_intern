import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoginPanel from "@/components/LoginPanel";
import BulletinBoard from "@/components/BulletinBoard";
import PlacementNotifications from "@/components/PlacementNotifications";
import ExaminationNotifications from "@/components/ExaminationNotifications";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <LoginPanel />
          </div>
          
          <div className="lg:col-span-2" id="bulletin">
            <BulletinBoard />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div id="placements">
            <PlacementNotifications />
          </div>
          
          <div id="examinations">
            <ExaminationNotifications />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
