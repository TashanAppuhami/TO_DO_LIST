const customerArray = [];

window.addEventListener('DOMContentLoaded', () => {
    datePicker.focus();
});

datePicker.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent form submission
        timePlacement.focus();  // Set focus to the last name field
    }
});

timePlacement.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent form submission
        txtInput.focus();  // Set focus to the last name field
    }
});

txtInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent form submission
        AddPlan.focus();  // Set focus to the last name field
    }
});


let btn = document.getElementById("myButton");

const myPlanList = [];

function test() {
    // Swal.fire({
    //     title: "Added Successfully!",
    //     icon: "success",
    //     draggable: true
    // });

    let txtPlan = document.getElementById("txtInput").value;
    let date = document.getElementById("datePicker").value;
    let time = document.getElementById("timePlacement").value;

    let addMyPlan = {
        Date: date,
        Time: time,
        Plan: txtPlan
    };
    myPlanList.push(addMyPlan);
    console.log(myPlanList);

    localStorage.setItem("New Plan", JSON.stringify(addMyPlan));

    loadTable();

}

function loadTable() {
    let tblMyPlans = document.getElementById("tblMyPlans");
    let body = ""

    let localStorageMyPlan = localStorage.getItem("New Plan");
    console.log(JSON.parse(localStorageMyPlan));


    myPlanList.forEach(addMyPlan => {
        body += `
        <tr>
            <td>${addMyPlan.date}</td>
            <td>${addMyPlan.time}</td>
            <td>${addMyPlan.Plan}</td>
        </tr>
        `
    })

    console.log(body);


    tblMyPlans.innerHTML = body;

}

