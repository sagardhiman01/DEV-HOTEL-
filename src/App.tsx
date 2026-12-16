import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ShortlistProvider } from './context/ShortlistContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal, type BookingModalState } from './components/BookingModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { RestaurantPage } from './pages/RestaurantPage';
import { VisitPage } from './pages/VisitPage';
import type { RoomType } from './data/hotelData';

export function App() {
  const location = useLocation();
  const [modal, setModal] = useState<BookingModalState>({
    open: false,
    mode: 'room',
  });
  const [modalKey, setModalKey] = useState(0);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [location.pathname, location.hash]);

  const openModal = (mode: 'room' | 'table' = 'room', roomId?: string) => {
    setModalKey((k) => k + 1);
    setModal({ open: true, mode, roomId });
  };

  const handleBookRoom = (room?: RoomType) => {
    openModal('room', room?.id);
  };

  return (
    <ShortlistProvider>
      <div className="min-h-screen bg-paper text-ink">
        <Navbar onOpenBooking={(mode, roomId) => openModal(mode, roomId)} />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onBookRoom={handleBookRoom}
                  onReserveTable={() => openModal('table')}
                />
              }
            />
            <Route
              path="/rooms"
              element={<RoomsPage onSelectRoom={(room) => handleBookRoom(room)} />}
            />
            <Route
              path="/restaurant"
              element={<RestaurantPage onReserveTable={() => openModal('table')} />}
            />
            <Route path="/visit" element={<VisitPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <BookingModal
          key={modalKey}
          state={modal}
          onClose={() => setModal((prev) => ({ ...prev, open: false }))}
        />

        <ShortlistDrawer />
      </div>
    </ShortlistProvider>
  );
}

export default App;
