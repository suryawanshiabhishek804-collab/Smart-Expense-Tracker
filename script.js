let total = 0;

function addExpense() {

    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);

    if (title === "" || amount <= 0) {
        alert("Please enter valid data");
        return;
    }

    total += amount;
    document.getElementById("total").innerText = total;

    let li = document.createElement("li");
    li.innerHTML = title + " - ₹" + amount;

    document.getElementById("list").appendChild(li);

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}
