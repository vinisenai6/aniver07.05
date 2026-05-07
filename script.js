const birthdays = {
    "1-5": "🎉 Maria",
    "1-12": "🎂 João",
    "2-3": "🎈 Pedro",
    "2-14": "💖 Dia dos Namorados",
    "3-8": "🌸 Dia da Mulher",
    "3-22": "🎉 Carlos",
    "4-10": "🎂 Fernanda",
    "4-21": "🎈 Tiradentes",
    "5-1": "💼 Dia do Trabalhador",
    "5-18": "🎉 Lucas",
    "6-12": "❤️ Dia dos Namorados (BR)",
    "6-25": "🎂 Juliana",
    "7-9": "🎉 Rafael",
    "7-20": "🚀 Dia do Amigo",
    "8-5": "🎈 Beatriz",
    "8-11": "👨 Dia dos Pais",
    "9-7": "🇧🇷 Independência do Brasil",
    "9-15": "🎂 Bruno",
    "10-12": "🎁 Dia das Crianças",
    "10-31": "🎃 Halloween",
    "11-2": "🕊️ Finados",
    "11-15": "🇧🇷 Proclamação da República",
    "12-25": "🎄 Natal",
    "12-31": "🎆 Ano Novo"
};

let currentDate = new Date();
let notes = JSON.parse(localStorage.getItem("notes")) || {};

function renderCalendar() {
    const calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const monthNames = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    document.getElementById("monthYear").innerText = `${monthNames[month]} ${year}`;

    for (let i = 0; i < firstDay; i++) {
        calendar.appendChild(document.createElement("div"));
    }

    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement("div");
        day.classList.add("day");
        day.innerText = i;

        const key = `${month + 1}-${i}`;

        if (birthdays[key]) {
            day.classList.add("birthday");
        }

        const today = new Date();
        if (
            i === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            day.classList.add("today");
        }

        day.onclick = () => openPopup(i, month, year);

        calendar.appendChild(day);
    }
}

function openPopup(day, month, year) {
    const popup = document.getElementById("popup");
    const title = document.getElementById("popup-title");
    const text = document.getElementById("popup-text");
    const noteField = document.getElementById("note");

    const key = `${month + 1}-${day}-${year}`;

    title.innerText = `Dia ${day}`;
    text.innerText = birthdays[`${month + 1}-${day}`] || "Nenhum evento.";

    noteField.value = notes[key] || "";

    popup.style.display = "block";
    popup.setAttribute("data-key", key);
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function saveNote() {
    const popup = document.getElementById("popup");
    const key = popup.getAttribute("data-key");
    const note = document.getElementById("note").value;

    notes[key] = note;
    localStorage.setItem("notes", JSON.stringify(notes));

    alert("📝 Anotação salva com sucesso!");
    closePopup();
}

function prevMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

renderCalendar();