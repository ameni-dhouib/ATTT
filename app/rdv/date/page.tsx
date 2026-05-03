"use client";
import { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";

interface TimeSlot { id: string; date: string; time: string; available: boolean }

function generateSlots(): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const today = new Date();
  const allTimes = [
    ["10:30","12:30","14:15","16:00"],
    ["08:15","10:30","11:00"],
    ["09:00","13:00","15:30"],
    ["10:00","11:30","14:00","16:30"],
    ["08:30","12:00"],
    ["09:15","13:45","15:00"],
    ["10:30","14:00"],
    ["09:00","11:00","16:00"],
    ["08:15","13:30","15:45"],
    ["10:00","12:30"],
    ["09:30","14:15"],
    ["10:30","13:00","15:00"],
    ["09:00","11:30","14:00"],
    ["08:30","13:00","16:00"],
    ["10:00","13:00","14:15"],
    ["09:15","12:00"],
    ["08:15","10:30","15:30"],
  ];
  let dayOffset = 1;
  let slotIndex = 0;
  while (slotIndex < allTimes.length) {
    const d = new Date(today);
    d.setDate(today.getDate() + dayOffset);
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      const dateStr = d.toISOString().split("T")[0];
      allTimes[slotIndex].forEach((time, i) =>
        slots.push({ id: `${dateStr}-${i}`, date: dateStr, time, available: true })
      );
      slotIndex++;
    }
    dayOffset++;
  }
  return slots;
}

const ALL_SLOTS = generateSlots();
const AVAILABLE_DATES = new Set(ALL_SLOTS.map(s => s.date));

function getDefaultTimesForDate(date: string): string[] {
  return ["09:00", "11:00", "14:00", "16:00"];
}

// Jours fériés (format YYYY-MM-DD)
const HOLIDAYS = new Set([
  "2026-01-01", // Jour de l'an
  "2026-04-09", // Aïd al-Fitr (estimation)
  "2026-05-01", // Fête du Travail
  "2026-06-17", // Aïd al-Adha (estimation)
  "2026-07-30", // Fête du Trône (Maroc)
  "2026-08-21", // Révolution
  "2026-09-06", // Indépendance
  "2026-11-06", // Marche verte
  "2026-12-25", // Noël
]);

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}
function pad(n: number) { return String(n).padStart(2, "0"); }
function toKey(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

const DAY_LABELS = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const MONTH_NAMES = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const TIME_FILTERS = ["Tous", "Matin (< 12h)", "Après-midi (≥ 12h)"];

function MiniCalendar({ year, month, selectedRange, onSelect }: {
  year: number; month: number; selectedRange: { start: string | null; end: string | null }; onSelect: (d: string) => void;
}) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month);
  const today = new Date();
  const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate());

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const prevDays = getDaysInMonth(year, month === 0 ? 11 : month - 1);
  const rows = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  const isInRange = (dateKey: string) => {
    if (!selectedRange.start || !selectedRange.end) return false;
    return dateKey >= selectedRange.start && dateKey <= selectedRange.end;
  };

  return (
    <div className="mini-cal">
      <div className="cal-header">{MONTH_NAMES[month]} {year}</div>
      <div className="cal-grid">
        {DAY_LABELS.map(d => <div key={d} className="cal-dow">{d}</div>)}
        {rows.map((row, ri) =>
          row.map((day, ci) => {
            if (day === null) {
              let displayDay: number;
              if (ri === 0) displayDay = prevDays - (firstDay - ci - 1);
              else displayDay = ci + 1 - (7 - (cells.length - daysInMonth - firstDay));
              return <div key={`x-${ri}-${ci}`} className="cal-day other">{isNaN(displayDay) ? "" : displayDay}</div>;
            }
            const key = toKey(year, month, day);
            const dateObj = new Date(year, month, day);
            const dayOfWeek = dateObj.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const isHoliday = HOLIDAYS.has(key);
            const isStart = selectedRange.start === key;
            const isEnd = selectedRange.end === key;
            const inRange = isInRange(key);
            const isToday = key === todayKey;
            const isPast = key < todayKey;

            const classes = ["cal-day"];
            if (isPast) classes.push("past");
            else if (isWeekend || isHoliday) classes.push("unavailable");
            else classes.push("available");
            if (isStart || isEnd) classes.push("selected");
            if (inRange && !isStart && !isEnd) classes.push("in-range");
            if (isToday && !isStart && !isEnd) classes.push("today");

            return (
              <button
                key={key}
                className={classes.join(" ")}
                disabled={isWeekend || isHoliday || isPast}
                onClick={() => !isPast && !isWeekend && !isHoliday && onSelect(key)}
              >
                {day}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function ChoixDatePage() {
  const router = useRouter();
  const params = useSearchParams();
  const centre = params.get("centre") ?? "";

  const today = new Date();
  const [baseMonth, setBaseMonth] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [selectedRange, setSelectedRange] = useState<{ start: string | null; end: string | null }>({ start: null, end: null });
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState("Tous");

  const handleDateSelect = (d: string) => {
    setSelectedRange(prev => {
      if (!prev.start) {
        // First selection
        return { start: d, end: d };
      } else if (d === prev.start && d === prev.end) {
        // Deselect if clicking same date
        return { start: null, end: null };
      } else if (d < prev.start) {
        // New start is before current start
        return { start: d, end: prev.end || prev.start };
      } else if (d > (prev.end ?? prev.start)) {
        // Extend end
        return { start: prev.start, end: d };
      } else {
        // Within range - reset to new single selection
        return { start: d, end: d };
      }
    });
    setSelectedSlot(null);
  };

  const visibleSlots = useMemo(() => {
    if (!selectedRange.start || !selectedRange.end) {
      return [];
    }
    
    // Generate all slots for the range
    const slots: TimeSlot[] = [];
    const [startYear, startMonth, startDay] = selectedRange.start.split("-").map(Number);
    const [endYear, endMonth, endDay] = selectedRange.end.split("-").map(Number);
    
    const currentDate = new Date(startYear, startMonth - 1, startDay);
    const endDate = new Date(endYear, endMonth - 1, endDay);
    
    while (currentDate <= endDate) {
      const y = currentDate.getFullYear();
      const m = String(currentDate.getMonth() + 1).padStart(2, "0");
      const d = String(currentDate.getDate()).padStart(2, "0");
      const dateStr = `${y}-${m}-${d}`;
      const dayOfWeek = currentDate.getDay();

      if (dayOfWeek === 0 || dayOfWeek === 6) {
        currentDate.setDate(currentDate.getDate() + 1);
        continue;
      }
      
      // Check if slots exist for this date
      const existingSlots = ALL_SLOTS.filter(s => s.date === dateStr);
      if (existingSlots.length > 0) {
        slots.push(...existingSlots);
      } else {
        // Generate default slots for any other selected weekday
        const times = getDefaultTimesForDate(dateStr);
        times.forEach((time, i) => {
          slots.push({
            id: `${dateStr}-${i}`,
            date: dateStr,
            time,
            available: true
          });
        });
      }
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return slots;
  }, [selectedRange]);

  const filteredSlots = useMemo(() => {
    const filtered = visibleSlots.filter(s => {
      const hour = parseInt(s.time.split(":")[0]);
      if (timeFilter === "Matin (< 12h)") return hour < 12;
      if (timeFilter === "Après-midi (≥ 12h)") return hour >= 12;
      return true;
    });
    // Sort by date and then by time
    return filtered.sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    });
  }, [visibleSlots, timeFilter]);

  const shouldScrollSlots = filteredSlots.length > 10;

  const month2 = baseMonth.month === 11
    ? { year: baseMonth.year + 1, month: 0 }
    : { year: baseMonth.year, month: baseMonth.month + 1 };

  const handlePrevMonth = () => setBaseMonth(prev =>
    prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 }
  );
  const handleNextMonth = () => setBaseMonth(prev =>
    prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 }
  );

  return (
    <main>
      <Navbar />
      <Breadcrumb currentStep={2} />

      <div className="page-body">
        <div className="top-grid">

          <section>
            <h2 className="section-title">Choisir une date</h2>
            <div className="calendar-wrapper">
              <button className="nav-btn prev" onClick={handlePrevMonth} aria-label="Mois précédent">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" strokeLinecap="round"/></svg>
              </button>
              <div className="dual-cal">
                <MiniCalendar year={baseMonth.year} month={baseMonth.month} selectedRange={selectedRange} onSelect={handleDateSelect}/>
                <MiniCalendar year={month2.year} month={month2.month} selectedRange={selectedRange} onSelect={handleDateSelect}/>
              </div>
              <button className="nav-btn next" onClick={handleNextMonth} aria-label="Mois suivant">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" strokeLinecap="round"/></svg>
              </button>
            </div>
            <div className="legend">
              <span className="legend-item"><span className="legend-dot white"></span>Disponible</span>
              <span className="legend-item"><span className="legend-dot lavender"></span>Indisponible</span>
              <span className="legend-item"><span className="legend-dot purple"></span>Sélectionné</span>
            </div>
          </section>

          <section>
            <h2 className="section-title">Heures disponibles</h2>
            <div className="time-filter">
              {TIME_FILTERS.map(f => (
                <button key={f} className={`filter-btn ${timeFilter === f ? "active" : ""}`} onClick={() => setTimeFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
            <div className={`slots-card ${shouldScrollSlots ? "scrollable" : ""}`}>
              {filteredSlots.length === 0 ? (
                <p className="no-slots">Aucun créneau disponible pour ce filtre.</p>
              ) : (
                <div className="slots-grid">
                  {filteredSlots.map(slot => (
                    <label key={slot.id} className={`slot-label ${selectedSlot === slot.id ? "selected" : ""}`}>
                      <input type="radio" name="slot" value={slot.id} checked={selectedSlot === slot.id}
                        onChange={() => setSelectedSlot(slot.id)} className="slot-radio"/>
                      <span className="slot-text">{slot.date.slice(-5).split("-").reverse().join("/")} {slot.time}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>

        <div className="actions">
          <button className="btn-annuler" onClick={() => router.push("/rdv/centre")}>Annuler</button>
          <button className="btn-valider" disabled={!selectedSlot} onClick={() => selectedSlot && router.push(`/rdv/formulaire?centre=${centre}&slot=${selectedSlot}`)}>Valider</button>
        </div>
      </div>

      <style jsx>{`
        .page-body { max-width: 1280px; margin: 0 auto; padding: 2rem 2rem 7rem; }
        .top-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
        .section-title { font-size: 1.6rem; font-weight: 800; color: #1a2a6c; margin-bottom: 1.5rem; }
        .calendar-wrapper {
          position: relative; background: #fff; border: 1px solid #e2e5f0;
          border-radius: 16px; padding: 1.25rem 2.5rem; box-shadow: 0 2px 12px rgba(0,0,0,0.05);
        }
        .dual-cal { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .nav-btn {
          position: absolute; top: 1.4rem; background: none; border: none; cursor: pointer;
          color: #475569; padding: 4px; border-radius: 4px; transition: color 0.15s; display: flex; align-items: center;
        }
        .nav-btn:hover { color: #1a2a6c; }
        .nav-btn.prev { left: 0.75rem; }
        .nav-btn.next { right: 0.75rem; }
        .legend { display: flex; gap: 1.25rem; margin-top: 1rem; padding-left: 0.25rem; }
        .legend-item { display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: #64748b; }
        .legend-dot { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
        .legend-dot.white { background: transparent; border: 1.5px solid #1e293b; }
        .legend-dot.lavender { background: #9ca3af; border: none; }
        .legend-dot.purple { background: #5b21b6; }
        .time-filter { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .filter-btn {
          padding: 0.4rem 1rem; border-radius: 50px; border: 1.5px solid #c4c9e8;
          background: #fff; color: #475569; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: all 0.15s;
        }
        .filter-btn:hover { border-color: #1a2a6c; color: #1a2a6c; }
        .filter-btn.active { background: #1a2a6c; border-color: #1a2a6c; color: #fff; }
        .slots-card {
          background: #f8f8fc; border: 1px solid #e2e5f0;
          border-radius: 16px; padding: 1.25rem; min-height: 200px;
        }
        .slots-card.scrollable {
          max-height: 340px;
          overflow-y: auto;
        }
        .no-slots { color: #94a3b8; text-align: center; padding: 2rem 0; font-size: 0.9rem; }
        .slots-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
        .slot-label {
          display: flex; align-items: center; gap: 0.6rem; cursor: pointer;
          padding: 0.5rem 0.75rem; border-radius: 8px; transition: background 0.15s;
        }
        .slot-label:hover { background: #eeeef8; }
        .slot-label.selected { background: #ede9fe; }
        .slot-radio { accent-color: #5b21b6; width: 18px; height: 18px; cursor: pointer; }
        .slot-text { font-size: 0.93rem; color: #334155; font-weight: 500; }
        .actions {
          position: fixed;
          left: 50%;
          bottom: 2rem;
          transform: translateX(-50%);
          z-index: 20;
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 0;
        }
        .btn-annuler {
          padding: 0.72rem 1.8rem; border-radius: 9999px; border: 3px solid #3f4fdf;
          background: #fff; color: #3f4fdf; font-size: 0.92rem; font-weight: 500; cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s, background 0.15s, color 0.15s;
          box-shadow: none;
        }
        .btn-annuler:hover { background: #f6f7ff; transform: translateY(-1px); }
        .btn-valider {
          padding: 0.72rem 1.9rem; border-radius: 9999px; border: 3px solid #3f4fdf;
          background: #4b4ce6; color: #fff; font-size: 0.92rem; font-weight: 500; cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s, filter 0.15s, opacity 0.15s;
          box-shadow: 0 8px 20px rgba(68, 74, 220, 0.35);
        }
        .btn-valider:hover:not(:disabled) { filter: brightness(0.97); transform: translateY(-1px); }
        .btn-valider:disabled { opacity: 0.45; cursor: not-allowed; }
        @media (max-width: 900px) {
          .top-grid { grid-template-columns: 1fr; }
          .dual-cal { grid-template-columns: 1fr; }
        }
      `}</style>

      <style jsx global>{`
        .mini-cal { font-family: inherit; }
        .cal-header {
          text-align: center; font-weight: 700; font-size: 0.92rem; color: #1a2a6c;
          margin-bottom: 0.75rem; text-decoration: underline; text-underline-offset: 3px;
        }
        .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
        .cal-dow { text-align: center; font-size: 0.75rem; color: #94a3b8; font-weight: 600; padding: 4px 0; }
        .cal-day {
          text-align: center; padding: 5px 2px; font-size: 0.82rem; border-radius: 6px;
          border: none; background: transparent; color: #e2e8f0;
          cursor: default; transition: background 0.15s, color 0.15s; line-height: 1.6;
        }
        .cal-day.other { color: #f0f0f0; }
        .cal-day.past { color: #e2e8f0; background: transparent; }
        .cal-day.unavailable {
          color: #9ca3af;
          cursor: not-allowed;
        }
        .cal-day.available {
          color: #1e293b;
          cursor: pointer;
          font-weight: 600;
        }
        .cal-day.available:hover {
          color: #5b21b6;
        }
        .cal-day.in-range {
          background: #ede9fe;
          color: #1e293b;
        }
        .cal-day.selected {
          background: #5b21b6 !important;
          color: #fff !important;
          font-weight: 700;
          border-color: transparent !important;
        }
        .cal-day.today {
          border: 2px solid #5b21b6 !important;
          color: #5b21b6;
          font-weight: 700;
        }
      `}</style>
    </main>
  );
}
