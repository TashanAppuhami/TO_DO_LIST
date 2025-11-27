let myPlanList = [];
let tblMyPlans = document.getElementById("tblMyPlans");

window.addEventListener('DOMContentLoaded', () => {
    datePicker.focus();

    let storedData = localStorage.getItem("myPlanList");
    if (storedData) {
        myPlanList = JSON.parse(storedData);
    }

    loadTable();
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

function test() {
    if (txtInput.value === "" || datePicker.value === "" || timePlacement.value === "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "please fill all the fields!",
        });
        

    }

    Swal.fire({
        icon: "success",
        title: "Added Successfully",
        text: "Your plan has been added.",
    });

    let addMyPlan = {
        Date: datePicker.value,
        Time: timePlacement.value,
        Plan: txtInput.value
    };

    myPlanList.push(addMyPlan);

    // Save the entire list
    localStorage.setItem("myPlanList", JSON.stringify(myPlanList));

    loadTable();
}


function loadTable() {

    let body = `
        <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Plan</th>
        </tr>
    `;

    myPlanList.forEach(plan => {
        body += `
        <tr>
            <td>${plan.Date}</td>
            <td>${plan.Time}</td>
            <td>${plan.Plan}</td>
        </tr>`;
    });

    tblMyPlans.innerHTML = body;
}
