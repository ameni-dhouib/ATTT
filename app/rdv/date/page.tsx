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

function MiniCalendar({ year, month, selectedDate, onSelect }: {
  year: number; month: number; selectedDate: string | null; onSelect: (d: string) => void;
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
            const isAvailable = AVAILABLE_DATES.has(key);
            const isSelected = selectedDate === key;
            const isToday = key === todayKey;
            const isPast = key < todayKey;

            const classes = ["cal-day"];
            if (isPast) classes.push("past");
            else if (isAvailable) classes.push("available");
            else classes.push("unavailable");
            if (isSelected) classes.push("selected");
            if (isToday && !isSelected) classes.push("today");

            return (
              <button
                key={key}
                className={classes.join(" ")}
                disabled={!isAvailable || isPast}
                onClick={() => isAvailable && !isPast && onSelect(key)}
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
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [timeFilter, setTimeFilter] = useState("Tous");

  const month2 = baseMonth.month === 11
    ? { year: baseMonth.year + 1, month: 0 }
    : { year: baseMonth.year, month: baseMonth.month + 1 };

  const handleDateSelect = (d: string) => { setSelectedDate(d); setSelectedSlot(null); };

  const visibleSlots = useMemo(() => {
    if (!selectedDate) {
      const todayStr = new Date().toISOString().split("T")[0];
      return ALL_SLOTS.filter(s => s.date >= todayStr);
    }
    return ALL_SLOTS.filter(s => s.date === selectedDate);
  }, [selectedDate]);

  const filteredSlots = useMemo(() => {
    return visibleSlots.filter(s => {
      const hour = parseInt(s.time.split(":")[0]);
      if (timeFilter === "Matin (< 12h)") return hour < 12;
      if (timeFilter === "Après-midi (≥ 12h)") return hour >= 12;
      return true;
    });
  }, [visibleSlots, timeFilter]);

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
                <MiniCalendar year={baseMonth.year} month={baseMonth.month} selectedDate={selectedDate} onSelect={handleDateSelect}/>
                <MiniCalendar year={month2.year} month={month2.month} selectedDate={selectedDate} onSelect={handleDateSelect}/>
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
            <div className="slots-card">
              {filteredSlots.length === 0 ? (
                <p className="no-slots">Aucun créneau disponible pour ce filtre.</p>
              ) : (
                <div className="slots-grid">
                  {filteredSlots.map(slot => (
                    <label key={slot.id} className={`slot-label ${selectedSlot === slot.id ? "selected" : ""}`}>
                      <input type="radio" name="slot" value={slot.id} checked={selectedSlot === slot.id}
                        onChange={() => setSelectedSlot(slot.id)} className="slot-radio"/>
                      <span className="slot-text">{slot.date.slice(5).replace("-", "/")} {slot.time}</span>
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
        .page-body { max-width: 1280px; margin: 0 auto; padding: 2rem 2rem 3rem; }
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
        .legend-dot { width: 14px; height: 14px; border-radius: 4px; flex-shrink: 0; }
        .legend-dot.white { background: #fff; border: 1.5px solid #94a3b8; }
        .legend-dot.lavender { background: #e9d5ff; border: 1px solid #c4b5fd; }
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
        .actions { display: flex; justify-content: center; gap: 1rem; margin-top: 2.5rem; }
        .btn-annuler {
          padding: 0.8rem 2.25rem; border-radius: 50px; border: 2px solid #7c3aed;
          background: transparent; color: #7c3aed; font-size: 1rem; font-weight: 600; cursor: pointer; transition: all 0.15s;
        }
        .btn-annuler:hover { background: #f5f0ff; }
        .btn-valider {
          padding: 0.8rem 2.25rem; border-radius: 50px; border: none; background: #1a2a6c;
          color: #fff; font-size: 1rem; font-weight: 600; cursor: pointer;
          transition: background 0.15s, opacity 0.15s; box-shadow: 0 4px 14px rgba(26,42,108,0.3);
        }
        .btn-valider:hover:not(:disabled) { background: #132058; }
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
          background: #e9d5ff;
          color: #a78bfa;
          cursor: not-allowed;
        }
        .cal-day.available {
          background: #ffffff;
          color: #1e293b;
          cursor: pointer;
          font-weight: 600;
          border: 1.5px solid #cbd5e1;
        }
        .cal-day.available:hover {
          background: #ede9fe;
          border-color: #7c3aed;
          color: #5b21b6;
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
