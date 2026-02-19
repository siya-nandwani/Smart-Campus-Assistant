let present = 0;
let total = 0;

function markPresent(){
    present++;
    total++;
    updateAttendance();
}

function markAbsent(){
    total++;
    updateAttendance();
}

function updateAttendance(){
    let percent = total ? Math.round((present/total)*100) : 0;
    document.getElementById("attPercent").innerText = percent;

    drawChart(percent);
}

function drawChart(val){
    new Chart(document.getElementById("attChart"),{
        type:"doughnut",
        data:{
            labels:["Present","Absent"],
            datasets:[{
                data:[val,100-val]
            }]
        }
    });
}
