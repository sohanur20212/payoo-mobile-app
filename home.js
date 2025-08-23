const validPin =  1234

document.getElementById('addMoneyBtn').addEventListener('click', function (e){
    e.preventDefault();

    const bank = document.getElementById('selectBank').value;

    const accounNumber = document.getElementById('BankAccount').value;

    const addAmount = parseInt(document.getElementById('addAmount').value);

    const addPin = parseInt(document.getElementById('addPin').value);

    const availableBalance = parseInt(document.getElementById('availableBalance').innerText);

    if(accounNumber.length !== 11){
        alert('please provide account number')
        return;
    }

    if (addPin !== validPin) {
        alert('please provide valid pin number')
        return;
    }
    const totalAvailableBalance = addAmount + availableBalance;

    document.getElementById('availableBalance').innerText = totalAvailableBalance;

    
})