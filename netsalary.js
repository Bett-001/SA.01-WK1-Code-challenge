function netSalary() {
    let basicSalary = prompt("Enter your basic salary:");
    let benefits = prompt("Enter your benefits:");

    basicSalary = Number(basicSalary);
    benefits = Number(benefits);

    if (isNaN(basicSalary) || isNaN(benefits)) {
        alert("Please enter valid numbers.");
        return;
    }

    let gross = basicSalary + benefits;

    // Simple deductions (just for demonstration)
    let paye = gross * 0.1;   // 10% tax
    let nhif = 500;           // fixed NHIF
    let nssf = 200;           // fixed NSSF

    let net = gross - (paye + nhif + nssf);

    alert(
        "Gross Salary: " + gross +
        "\nPAYE: " + paye +
        "\nNHIF: " + nhif +
        "\nNSSF: " + nssf +
        "\nNet Salary: " + net
    );
}

//call the function
netSalary();
