import { HeroSection } from '../components/HeroSection';
import { RoomsSection } from '../components/RoomsSection';
import { FullRoomShowcase } from '../components/FullRoomShowcase';
import { RestaurantSection } from '../components/RestaurantSection';
import { HoursAddressSection } from '../components/HoursAddressSection';
import { BookingContactSection } from '../components/BookingContactSection';
import { usePageAnimations } from '../hooks/usePageAnimations';
import type { RoomType } from '../data/hotelData';

interface HomePageProps {
  onBookRoom: (room?: RoomType) => void;
  onReserveTable: () => void;
}

export function HomePage({ onBookRoom, onReserveTable }: HomePageProps) {
  usePageAnimations('home');

  return (
    <>
      <HeroSection onBookRoom={() => onBookRoom()} />
      <RoomsSection onSelectRoom={onBookRoom} />
      <FullRoomShowcase />
      <RestaurantSection onReserveTable={onReserveTable} />
      <HoursAddressSection />
      <BookingContactSection />
    </>
  );
}
