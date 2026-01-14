/* ================= DATA ================= */
let studyData = [];
let exams = [];
let timetable = [];
let chart = null;

/* ================= STUDY DATA + GRAPH ================= */
function addStudy() {
    let subjectInput = document.getElementById("subject");
    let hoursInput = document.getElementById("hours");
    let dateInput = document.getElementById("date");

    let subject = subjectInput.value;
    let hours = Number(hoursInput.value);

    if (!subject || !hours) {
        alert("Fill subject and hours");
        return;
    }

    // Store data
    studyData.push({ subject, hours });

    // Update graph
    drawChart();

    // 🔹 CLEAR inputs for next entry
    subjectInput.value = "";
    hoursInput.value = "";

    // 🔹 Keep date as today's date
    dateInput.value = new Date().toISOString().split("T")[0];
}

/* Generate different color for each subject */
function generateColors(count) {
    let colors = [];
    for (let i = 0; i < count; i++) {
        colors.push(`hsl(${i * 60}, 70%, 60%)`);
    }
    return colors;
}

function drawChart() {
    let labels = studyData.map(d => d.subject);
    let data = studyData.map(d => d.hours);
    let colors = generateColors(data.length);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Study Hours",
                data: data,
                backgroundColor: colors,
                borderRadius: 8
            }]
        },
        options: {
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

/* ================= EXAM REMINDER ================= */
function addExam() {
    let subject = document.getElementById("examSubject").value;
    let date = document.getElementById("examDate").value;

    if (!subject || !date) {
        alert("Fill exam details");
        return;
    }

    exams.push({ subject, date });
    checkExams();
}

function checkExams() {
    let today = new Date();
    let msg = "";

    exams.forEach(e => {
        let diff = Math.ceil((new Date(e.date) - today) / (1000 * 60 * 60 * 24));
        if (diff >= 0 && diff <= 7) {
            msg += `📘 ${e.subject} exam in ${diff} days<br>`;
        }
    });

    document.getElementById("examReminder").innerHTML = msg;
}

/* ================= WEEKLY TIMETABLE ================= */
function addTimetable() {
    let subject = document.getElementById("ttSubject").value;
    let day = document.getElementById("day").value;
    let start = document.getElementById("startTime").value;
    let end = document.getElementById("endTime").value;

    if (!subject || !start || !end) {
        alert("Fill all timetable fields");
        return;
    }

    timetable.push({ subject, day, start, end });

    let row = document.getElementById("timetableTable").insertRow();
    row.insertCell(0).innerText = subject;
    row.insertCell(1).innerText = day;
    row.insertCell(2).innerText = start;
    row.insertCell(3).innerText = end;

    row.style.background = "#f1f8ff";
}

/* ================= FREE / BUSY CHECK ================= */
function checkFreeTime() {
    let day = document.getElementById("checkDay").value;
    let time = document.getElementById("checkTime").value;

    let busy = timetable.some(t =>
        t.day === day && time >= t.start && time <= t.end
    );

    document.getElementById("availabilityResult").innerText =
        busy ? "❌ You are BUSY at this time" : "✅ You are FREE at this time";
}