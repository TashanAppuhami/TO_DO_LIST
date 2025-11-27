window.addEventListener('DOMContentLoaded', () => {
    datePicker.focus();

    // let localStorageMyPlan = localStorage.getItem("Current Plan");
    // console.log(JSON.parse(localStorageMyPlan));
    
    // myPlanList.forEach(element => {
    //     console.log(JSON.parse(element));
    //     let body = `
    //     <tr>
    //         <td>${element.Date}</td>
    //         <td>${element.Time}</td>
    //         <td>${element.Plan}</td>
    //     </tr>
    //     `
    //     tblMyPlans.innerHTML = body;
    // });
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
let myPlanList = [];
function test() {

    if (txtInput.value === "" || datePicker.value === "" || timePlacement.value === "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "please fill all the fields!",
        });
    } else {
         Swal.fire({
            icon: "success",
            title: "Added Successfully",
            text: "Your plan has been added.",
        });

        let txtPlan = document.getElementById("txtInput").value;
        let date = document.getElementById("datePicker").value;
        let time = document.getElementById("timePlacement").value;

        console.log(txtPlan);
        console.log(date);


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

}

function loadTable() {
    let tblMyPlans = document.getElementById("tblMyPlans");
    let body = `<tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Plan</th>
                </tr>`;

    myPlanList.forEach(addMyPlan => {
        body += `
        <tr>
            <td>${addMyPlan.Date}</td>
            <td>${addMyPlan.Time}</td>
            <td>${addMyPlan.Plan}</td>
        </tr>
        `
    });

    // console.log(addMyPlan.date);
    tblMyPlans.innerHTML = body;

}

