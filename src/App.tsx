import { useCallback, useEffect, useState } from 'react';
import { BookingRecord, CoachingProgram, ProgramId } from './data/studioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { StudioPillarsSection } from './components/StudioPillarsSection';
import { ResultsSection } from './components/ResultsSection';
import { BookingBanner } from './components/BookingBanner';
import { Footer } from './components/Footer';
import { ProgramModal } from './components/ProgramModal';
import { BookingModal } from './components/BookingModal';

const STORAGE_KEY = 'spfit_booking_request_v1';
const SECTION_IDS = ['programs', 'studio', 'results', 'location'];

function loadSavedBooking(): BookingRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BookingRecord;
    if (parsed && typeof parsed.fullName === 'string' && typeof parsed.email === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [forceBookingForm, setForceBookingForm] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<ProgramId>(
    '1-on-1 Custom Personal Training'
  );
  const [inspectedProgram, setInspectedProgram] = useState<CoachingProgram | null>(null);
  const [savedBooking, setSavedBooking] = useState<BookingRecord | null>(() => loadSavedBooking());

  // Highlight active navigation link based on scroll position
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const openGeneralBooking = useCallback(() => {
    setForceBookingForm(false);
    setIsBookingOpen(true);
  }, []);

  const openProgramBooking = useCallback((programId: ProgramId) => {
    setInspectedProgram(null);
    setSelectedProgramId(programId);
    setForceBookingForm(true);
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsBookingOpen(false);
  }, []);

  const handleSaveBooking = useCallback((booking: BookingRecord) => {
    setSavedBooking(booking);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Storage quota or restricted frame fallback
    }
  }, []);

  const handleCancelBooking = useCallback(() => {
    setSavedBooking(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header activeSection={activeSection} onOpenBooking={openGeneralBooking} />

      <main className="flex-1">
        <HeroSection onOpenBooking={openGeneralBooking} />
        <ProgramsSection
          onSelectBooking={openProgramBooking}
          onInspectProgram={setInspectedProgram}
        />
        <StudioPillarsSection />
        <ResultsSection />
        <BookingBanner onOpenBooking={openGeneralBooking} savedBooking={savedBooking} />
      </main>

      <Footer onOpenBooking={openGeneralBooking} />

      <ProgramModal
        program={inspectedProgram}
        onClose={() => setInspectedProgram(null)}
        onBookProgram={openProgramBooking}
      />

      <BookingModal
        isOpen={isBookingOpen}
        initialProgram={selectedProgramId}
        savedBooking={savedBooking}
        forceFormView={forceBookingForm}
        onClose={closeBooking}
        onSaveBooking={handleSaveBooking}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
