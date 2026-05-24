import { useState } from "react";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";

import interactionPlugin, {
  type DateClickArg,
} from "@fullcalendar/interaction";

export default function Calendar() {
  const [events, setEvents] = useState([
    {
      title: "Meeting",
      date: "2026-05-20",
    },
  ]);

  const handleDateClick = (info: DateClickArg) => {
    const title = prompt("Enter Event Title");

    if (title) {
      setEvents([
        ...events,
        {
          title,
          date: info.dateStr,
        },
      ]);
    }
  };

  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      dateClick={handleDateClick}
      events={events}
    />
  );
}
