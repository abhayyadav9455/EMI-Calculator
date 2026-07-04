function calculateEMI(){

    let P = parseFloat(document.getElementById("amount").value);
    let annualRate = parseFloat(document.getElementById("rate").value);
    let years = parseFloat(document.getElementById("years").value);

    if(isNaN(P) || isNaN(annualRate) || isNaN(years) || P <= 0 || annualRate <= 0 || years <= 0){
        alert("Please enter valid values.");
        return;
    }

    let R = annualRate / 12 / 100;
    let N = years * 12;

    let EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

    let totalPayment = EMI * N;
    let totalInterest = totalPayment - P;

    document.getElementById("emi").innerHTML = EMI.toFixed(2);
    document.getElementById("interest").innerHTML = totalInterest.toFixed(2);
    document.getElementById("payment").innerHTML = totalPayment.toFixed(2);

}