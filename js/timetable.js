let timetable = JSON.parse(localStorage.getItem("timetable")) || [];

function addClass(){
    const sub = document.getElementById("subject").value;
    const time = document.getElementById("time").value;

    timetable.push({sub, time});
    localStorage.setItem("timetable", JSON.stringify(timetable));
    renderTimetable();
}

function renderTimetable(){
    const list = document.getElementById("timetableList");
    list.innerHTML = "";

    timetable.forEach((c, i) => {
        list.innerHTML += `<li>${c.sub} - ${c.time}</li>`;
    });
}

renderTimetable();
