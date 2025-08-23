document.getElementById('addMoneyBtn').addEventListener('click', function (e){
    e.preventDefault();

    const bank = document.getElementById('selectBank').value;

    const accounNumber = document.getElementById('BankAccount').value;

    const addAmount = parseInt(document.getElementById('addAmount').value);

    const addPin = document.getElementById('addPin').value;

    const availableBalance = parseInt(document.getElementById('availableBalance').innerText);

    const totalAvailableBalance = addAmount + availableBalance;

    document.getElementById('availableBalance').innerText = totalAvailableBalance;

    
})