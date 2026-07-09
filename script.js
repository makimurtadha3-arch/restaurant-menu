function calculateSalary() {

    let name = document.getElementById("name").value;
    let salary = Number(document.getElementById("salary").value);
    let hours = Number(document.getElementById("hours").value);
    let rate = Number(document.getElementById("rate").value);
    let bonus = Number(document.getElementById("bonus").value);
    let deductions = Number(document.getElementById("deductions").value);

    if (name === "") {
        alert("يرجى إدخال اسم الموظف");
        return;
    }

    let overtime = hours * rate;

    let gross = salary + overtime + bonus;

    let tax = gross -deductions;

    let net = gross - tax - deductions;

    document.getElementById("overtime").innerHTML = overtime.toLocaleString() + " د.ع";
    document.getElementById("gross").innerHTML = gross.toLocaleString() + " د.ع";
    document.getElementById("net").innerHTML = net.toLocaleString() + " د.ع";

}

function resetForm() {

    document.getElementById("name").value = "";
    document.getElementById("salary").value = "";
    document.getElementById("hours").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("bonus").value = "";
    document.getElementById("deductions").value = "";

    document.getElementById("overtime").innerHTML = "0";
    document.getElementById("gross").innerHTML = "0";
    document.getElementById("net").innerHTML = "0";

}