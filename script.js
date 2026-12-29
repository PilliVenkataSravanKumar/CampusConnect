// ===================================
// CAMPUSCONNECT JAVASCRIPT (MULTI-PAGE SAFE)
// ===================================

// 1. DARK / LIGHT MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", function () {
        const isDark = document.body.classList.toggle("dark-mode");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}


// 2. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 3. NIT SILCHAR ACADEMIC CALENDAR & 2027 HOLIDAYS DATA
const academicEvents = [
    {
        id: "technoesis",
        title: "Technoesis",
        category: "TECHNICAL",
        icon: "💻",
        start: "2026-10-29",
        end: "2026-11-01",
        dateLabel: "29 Oct (evening) – 1 Nov 2026",
        venue: "NIT Silchar Campus",
        description: "Annual Gymkhana techno-management festival featuring coding, robotics and workshops.",
        isFest: true
    },
    {
        id: "winter-break",
        title: "Winter Break (Students)",
        category: "BREAK",
        icon: "❄️",
        start: "2026-12-14",
        end: "2027-01-03",
        dateLabel: "14 Dec 2026 – 3 Jan 2027",
        venue: "Campus / Home",
        description: "Official winter vacation for students between odd and even semesters.",
        isFest: false
    },
    {
        id: "even-sem-reg",
        title: "Even Semester Registration",
        category: "ACADEMIC",
        icon: "📝",
        start: "2027-01-04",
        end: "2027-01-06",
        dateLabel: "4 Jan – 6 Jan 2027",
        venue: "Academic Section / Department",
        description: "Provisional roll sheet publishes on 6th Jan 2027. Late registration with fine ends 15th Jan 2027.",
        isFest: false
    },
    {
        id: "first-day",
        title: "First Day of Instructions",
        category: "ACADEMIC",
        icon: "📚",
        start: "2027-01-07",
        end: "2027-01-07",
        dateLabel: "7 Jan 2027",
        venue: "Respective Classrooms",
        description: "Classes begin for the Even Semester 2026–27.",
        isFest: false
    },
    {
        id: "incandescence",
        title: "Incandescence 2027",
        category: "CULTURAL",
        icon: "🎭",
        start: "2027-02-04",
        end: "2027-02-07",
        dateLabel: "4 Feb (evening) – 7 Feb 2027",
        venue: "NIT Silchar Campus",
        description: "Flagship annual cultural festival with pro-nights, music, dance, drama and art competitions.",
        isFest: true
    },
    {
        id: "mid-sem",
        title: "Mid-Semester Theory Exams",
        category: "EXAMS",
        icon: "⏰",
        start: "2027-02-22",
        end: "2027-03-02",
        dateLabel: "22 Feb – 2 Mar 2027",
        venue: "Exam Halls",
        description: "Theory mid-semester examinations. Mid-sem marks are shown by 12th March 2027.",
        isFest: false
    },
    {
        id: "end-sem-lab",
        title: "End-Semester Lab Exams",
        category: "EXAMS",
        icon: "🔬",
        start: "2027-04-23",
        end: "2027-04-30",
        dateLabel: "23 Apr – 30 Apr 2027",
        venue: "Department Labs",
        description: "Practical/lab examinations before the last day of instructions (30th April 2027).",
        isFest: false
    },
    {
        id: "end-sem-theory",
        title: "End-Semester Theory Exams",
        category: "EXAMS",
        icon: "📄",
        start: "2027-05-03",
        end: "2027-05-12",
        dateLabel: "3 May – 12 May 2027",
        venue: "Exam Halls",
        description: "Even semester theory examinations. Results are declared on 28th May 2027.",
        isFest: false
    },
    {
        id: "summer-break",
        title: "Summer Break (Students)",
        category: "BREAK",
        icon: "☀️",
        start: "2027-05-13",
        end: "2027-07-11",
        dateLabel: "13 May – 11 Jul 2027",
        venue: "Campus / Home",
        description: "Summer vacation before Odd Semester registration (12–14 July 2027).",
        isFest: false
    },

    // --- GAZETTED HOLIDAYS (17) ---
    { id: "hol-1", title: "Makar Sankranti / Magh Bihu / Pongal", category: "HOLIDAY", icon: "🎉", start: "2027-01-14", end: "2027-01-14", dateLabel: "14 Jan 2027 (Thursday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-2", title: "Republic Day", category: "HOLIDAY", icon: "🇮🇳", start: "2027-01-26", end: "2027-01-26", dateLabel: "26 Jan 2027 (Tuesday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-3", title: "Holi", category: "HOLIDAY", icon: "🎨", start: "2027-03-04", end: "2027-03-04", dateLabel: "4 Mar 2027 (Thursday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-4", title: "Id-ul-Fitr", category: "HOLIDAY", icon: "🌙", start: "2027-03-21", end: "2027-03-21", dateLabel: "21 Mar 2027 (Sunday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-5", title: "Mahavir Jayanti", category: "HOLIDAY", icon: "🎉", start: "2027-03-31", end: "2027-03-31", dateLabel: "31 Mar 2027 (Wednesday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-6", title: "Good Friday", category: "HOLIDAY", icon: "🎉", start: "2027-04-03", end: "2027-04-03", dateLabel: "3 Apr 2027 (Saturday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-7", title: "Buddha Purnima", category: "HOLIDAY", icon: "🎉", start: "2027-05-01", end: "2027-05-01", dateLabel: "1 May 2027 (Saturday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-8", title: "Idu'l Zuha (Bakrid)", category: "HOLIDAY", icon: "🌙", start: "2027-05-27", end: "2027-05-27", dateLabel: "27 May 2027 (Thursday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-9", title: "Muharram", category: "HOLIDAY", icon: "🌙", start: "2027-06-26", end: "2027-06-26", dateLabel: "26 Jun 2027 (Saturday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-10", title: "Independence Day", category: "HOLIDAY", icon: "🇮🇳", start: "2027-08-15", end: "2027-08-15", dateLabel: "15 Aug 2027 (Sunday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-11", title: "Milad-un-Nabi / Id-e-Milad", category: "HOLIDAY", icon: "🌙", start: "2027-08-26", end: "2027-08-26", dateLabel: "26 Aug 2027 (Thursday)", venue: "NIT Silchar", description: "Birthday of Prophet Mohammad (Gazetted Holiday).", isFest: false },
    { id: "hol-12", title: "Mahatma Gandhi's Birthday", category: "HOLIDAY", icon: "🇮🇳", start: "2027-10-02", end: "2027-10-02", dateLabel: "2 Oct 2027 (Saturday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-13", title: "Dussehra (Mahashtami)", category: "HOLIDAY", icon: "🎉", start: "2027-10-19", end: "2027-10-19", dateLabel: "19 Oct 2027 (Tuesday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-14", title: "Dussehra (Bijoya Dashami)", category: "HOLIDAY", icon: "🎉", start: "2027-10-20", end: "2027-10-20", dateLabel: "20 Oct 2027 (Wednesday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-15", title: "Diwali (Deepavali)", category: "HOLIDAY", icon: "🪔", start: "2027-11-08", end: "2027-11-08", dateLabel: "8 Nov 2027 (Monday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-16", title: "Guru Nanak's Birthday", category: "HOLIDAY", icon: "🎉", start: "2027-11-24", end: "2027-11-24", dateLabel: "24 Nov 2027 (Wednesday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },
    { id: "hol-17", title: "Christmas Day", category: "HOLIDAY", icon: "🎄", start: "2027-12-25", end: "2027-12-25", dateLabel: "25 Dec 2027 (Saturday)", venue: "NIT Silchar", description: "Gazetted Holiday.", isFest: false },

    // --- RESTRICTED HOLIDAYS (32) ---
    { id: "rh-1", title: "New Year's Day", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-01-01", end: "2027-01-01", dateLabel: "1 Jan 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-2", title: "Hazarat Ali's Birthday", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-01-03", end: "2027-01-03", dateLabel: "3 Jan 2027 (Sunday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-3", title: "Basant Panchami / Sri Panchami", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-01-23", end: "2027-01-23", dateLabel: "23 Jan 2027 (Saturday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-4", title: "Guru Ravidas's Birthday", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-02-01", end: "2027-02-01", dateLabel: "1 Feb 2027 (Monday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-5", title: "Birthday of Swami Dayananda Saraswati", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-02-12", end: "2027-02-12", dateLabel: "12 Feb 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-6", title: "Maha Shivratri", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-02-15", end: "2027-02-15", dateLabel: "15 Feb 2027 (Monday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-7", title: "Shivaji Jayanti", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-02-19", end: "2027-02-19", dateLabel: "19 Feb 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-8", title: "Holika Dahan / Dolyatra", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-03-03", end: "2027-03-03", dateLabel: "3 Mar 2027 (Wednesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-9", title: "Chaitra Sukladi / Gudi / Padava / Ugadi / Cheti Chand", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-03-19", end: "2027-03-19", dateLabel: "19 Mar 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-10", title: "Jamat-Ul-Vida", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-03-20", end: "2027-03-20", dateLabel: "20 Mar 2027 (Saturday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-11", title: "Ram Navami", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-03-26", end: "2027-03-26", dateLabel: "26 Mar 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-12", title: "Easter Sunday", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-04-05", end: "2027-04-05", dateLabel: "5 Apr 2027 (Monday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-13", title: "Vaishaki / Vishu / Meshadi (Tamil New Year's Day)", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-04-14", end: "2027-04-14", dateLabel: "14 Apr 2027 (Wednesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-14", title: "Vaisakhadi (Bengal) / Bahag Bihu (Assam)", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-04-15", end: "2027-04-15", dateLabel: "15 Apr 2027 (Thursday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-15", title: "Guru Rabindranath's Birthday", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-05-09", end: "2027-05-09", dateLabel: "9 May 2027 (Sunday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-16", title: "Rath Yatra", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-07-16", end: "2027-07-16", dateLabel: "16 Jul 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-17", title: "Parsi New Year's Day / Nauraj", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-08-15", end: "2027-08-15", dateLabel: "15 Aug 2027 (Sunday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-18", title: "Onam or Thiru Onam Day", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-08-26", end: "2027-08-26", dateLabel: "26 Aug 2027 (Thursday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-19", title: "Raksha Bandhan", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-08-28", end: "2027-08-28", dateLabel: "28 Aug 2027 (Saturday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-20", title: "Janmasthami (Vaishnva)", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-09-04", end: "2027-09-04", dateLabel: "4 Sep 2027 (Saturday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-21", title: "Ganesh Chaturthi / Vinayaka Chaturthi", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-09-14", end: "2027-09-14", dateLabel: "14 Sep 2027 (Tuesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-22", title: "Dussehra (Saptami)", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-10-18", end: "2027-10-18", dateLabel: "18 Oct 2027 (Monday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-23", title: "(Dussehra) Maha Navami", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-10-20", end: "2027-10-20", dateLabel: "20 Oct 2027 (Wednesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-24", title: "Maharshi Valmiki's Birthday", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-10-26", end: "2027-10-26", dateLabel: "26 Oct 2027 (Tuesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-25", title: "Karaka Chaturthi (Karwa Chouth)", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-10-29", end: "2027-10-29", dateLabel: "29 Oct 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-26", title: "Naraka Chaturdasi", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-11-08", end: "2027-11-08", dateLabel: "8 Nov 2027 (Monday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-27", title: "Govardhan Puja", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-11-09", end: "2027-11-09", dateLabel: "9 Nov 2027 (Tuesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-28", title: "Bhai Duj", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-11-11", end: "2027-11-11", dateLabel: "11 Nov 2027 (Thursday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-29", title: "Pratihar Sashthi or Surya Sasthi (Chhat Puja)", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-11-15", end: "2027-11-15", dateLabel: "15 Nov 2027 (Monday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-30", title: "Guru Teg Bahadur's Martyrdom Day", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-11-24", end: "2027-11-24", dateLabel: "24 Nov 2027 (Wednesday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-31", title: "Hazarat Ali's Birthday", category: "RESTRICTED HOLIDAY", icon: "✨", start: "2027-12-23", end: "2027-12-23", dateLabel: "23 Dec 2027 (Thursday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false },
    { id: "rh-32", title: "Christmas Eve", category: "RESTRICTED HOLIDAY", icon: "🎄", start: "2027-12-24", end: "2027-12-24", dateLabel: "24 Dec 2027 (Friday)", venue: "NIT Silchar", description: "Restricted Holiday.", isFest: false }
];


// 4. EVENT DETAILS POPUP (Used by both Event Cards & Calendar)
const eventDialog = document.getElementById("eventDialog");
const dialogCategory = document.getElementById("dialogCategory");
const dialogTitle = document.getElementById("dialogTitle");
const dialogDate = document.getElementById("dialogDate");
const dialogVenue = document.getElementById("dialogVenue");
const dialogDescription = document.getElementById("dialogDescription");
const closeDialog = document.getElementById("closeDialog");
const dialogDone = document.getElementById("dialogDone");

function openEventPopup(ev) {
    if (!eventDialog) return;
    dialogCategory.textContent = ev.category;
    dialogTitle.textContent = ev.title;
    dialogDate.textContent = ev.dateLabel;
    dialogVenue.textContent = ev.venue;
    dialogDescription.textContent = ev.description;
    eventDialog.showModal();
}

if (eventDialog) {
    document.querySelectorAll(".details-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const ev = academicEvents.find(item => item.id === button.dataset.event);
            if (ev) openEventPopup(ev);
        });
    });

    if (closeDialog) closeDialog.addEventListener("click", () => eventDialog.close());
    if (dialogDone) dialogDone.addEventListener("click", () => eventDialog.close());
    eventDialog.addEventListener("click", (event) => {
        if (event.target === eventDialog) eventDialog.close();
    });
}


// 5. CALENDAR (Runs ONLY on calendar.html)
const monthYearEl = document.getElementById("monthYear");
const calendarDaysEl = document.getElementById("calendarDays");
const notificationListEl = document.getElementById("notificationList");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

if (monthYearEl && calendarDaysEl && notificationListEl && prevMonthBtn && nextMonthBtn) {
    let currentMonth = 0; // 0 = January 2027
    let currentYear = 2027;

    function toDateStr(year, month, day) {
        const m = String(month + 1).padStart(2, "0");
        const d = String(day).padStart(2, "0");
        return `${year}-${m}-${d}`;
    }

    function getEventsForDate(dateStr) {
        return academicEvents.filter(ev => dateStr >= ev.start && dateStr <= ev.end);
    }

    function renderCalendar() {
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        monthYearEl.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        calendarDaysEl.innerHTML = "";

        const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
        const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
        const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

        const today = new Date();
        const todayStr = toDateStr(today.getFullYear(), today.getMonth(), today.getDate());

        for (let i = firstDayIndex - 1; i >= 0; i--) {
            const cell = document.createElement("div");
            cell.className = "day-cell muted";
            cell.textContent = prevMonthDays - i;
            calendarDaysEl.appendChild(cell);
        }

        for (let day = 1; day <= totalDays; day++) {
            const dateStr = toDateStr(currentYear, currentMonth, day);
            const dayEvents = getEventsForDate(dateStr);

            const cell = document.createElement("div");
            cell.className = "day-cell";
            cell.textContent = day;

            if (dateStr === todayStr) cell.classList.add("today");

            if (dayEvents.length > 0) {
                cell.classList.add("has-event");

                // Priority: Fest > Exam > Gazetted Holiday > Restricted Holiday > Academic/Break
                if (dayEvents.some(e => e.isFest)) {
                    cell.classList.add("type-fest");
                } else if (dayEvents.some(e => e.category === "EXAMS")) {
                    cell.classList.add("type-exam");
                } else if (dayEvents.some(e => e.category === "HOLIDAY")) {
                    cell.classList.add("type-holiday");
                } else if (dayEvents.some(e => e.category === "RESTRICTED HOLIDAY")) {
                    cell.classList.add("type-restricted");
                } else {
                    cell.classList.add("type-academic");
                }

                cell.title = dayEvents.map(e => e.title).join(" • ");
                cell.addEventListener("click", () => openEventPopup(dayEvents[0]));
            }

            calendarDaysEl.appendChild(cell);
        }

        const totalCells = firstDayIndex + totalDays;
        const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
        for (let i = 1; i <= remaining; i++) {
            const cell = document.createElement("div");
            cell.className = "day-cell muted";
            cell.textContent = i;
            calendarDaysEl.appendChild(cell);
        }

        renderNotifications();
    }

    function renderNotifications() {
        notificationListEl.innerHTML = "";

        const monthStart = toDateStr(currentYear, currentMonth, 1);
        const monthEnd = toDateStr(currentYear, currentMonth, new Date(currentYear, currentMonth + 1, 0).getDate());

        let visibleEvents = academicEvents.filter(ev => ev.end >= monthStart && ev.start <= monthEnd);

        if (visibleEvents.length === 0) {
            visibleEvents = academicEvents.slice(2, 6);
        }

        visibleEvents.forEach(ev => {
            const card = document.createElement("div");
            card.className = "notif-card";
            card.innerHTML = `
                <div class="notif-icon">${ev.icon}</div>
                <div class="notif-body">
                    <h4>${ev.title}</h4>
                    <p>${ev.dateLabel}</p>
                </div>
                <span class="notif-arrow">›</span>
            `;
            card.addEventListener("click", () => openEventPopup(ev));
            notificationListEl.appendChild(card);
        });
    }

    prevMonthBtn.addEventListener("click", () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextMonthBtn.addEventListener("click", () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    renderCalendar();
}


// 6. EVENT FILTER (Runs ONLY on events.html)
const eventButtons = document.querySelectorAll("#eventFilters .filter-btn");
const eventCards = document.querySelectorAll(".event-card");
const noEvents = document.getElementById("noEvents");

if (eventButtons.length > 0 && noEvents) {
    eventButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const filter = button.dataset.filter;
            let visibleCount = 0;

            eventButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            eventCards.forEach(function (card) {
                const show = filter === "all" || card.dataset.category === filter;
                card.hidden = !show;
                if (show) visibleCount++;
            });

            noEvents.hidden = visibleCount !== 0;
        });
    });
}


// 7. RESOURCE FILTER AND SEARCH (Runs ONLY on resources.html)
const resourceButtons = document.querySelectorAll("#resourceFilters .filter-btn");
const resourceCards = document.querySelectorAll(".resource-card");
const resourceSearch = document.getElementById("resourceSearch");
const noResources = document.getElementById("noResources");

if (resourceSearch && noResources) {
    let selectedResourceFilter = "all";

    function updateResources() {
        const searchText = resourceSearch.value.trim().toLowerCase();
        let visibleCount = 0;

        resourceCards.forEach(function (card) {
            const category = card.dataset.category;
            const text = card.innerText.toLowerCase();

            const matchesFilter = selectedResourceFilter === "all" || category === selectedResourceFilter;
            const matchesSearch = text.includes(searchText);
            const show = matchesFilter && matchesSearch;

            card.hidden = !show;
            if (show) visibleCount++;
        });

        noResources.hidden = visibleCount !== 0;
    }

    resourceButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedResourceFilter = button.dataset.filter;
            resourceButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");
            updateResources();
        });
    });

    resourceSearch.addEventListener("input", updateResources);
}


// 8. CONTACT FORM (Sends to sravankumar5789@gmail.com via FormSubmit)
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const submitBtn = document.getElementById("submitBtn");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData.entries());

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
        }

        try {
            const response = await fetch("https://formsubmit.co/ajax/sravankumar5789@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                formFeedback.textContent = "Thanks! Your message has been sent successfully.";
                formFeedback.style.background = "#dcfce7";
                formFeedback.style.color = "#166534";
                formFeedback.hidden = false;
                contactForm.reset();
            } else {
                throw new Error("Server returned an error");
            }
        } catch (error) {
            formFeedback.textContent = "Something went wrong. Please try again in a moment.";
            formFeedback.style.background = "#fee2e2";
            formFeedback.style.color = "#991b1b";
            formFeedback.hidden = false;
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message →";
            }
            setTimeout(() => {
                formFeedback.hidden = true;
            }, 5000);
        }
    });
}
