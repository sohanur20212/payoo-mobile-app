// add money freature 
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

// withdraw freature 
document.getElementById('withdrawBtn').addEventListener('click',function(e){
    e.preventDefault();

    const amount = parseInt(document.getElementById('withdrawAmount').value)

    const availableBalance = parseInt(document.getElementById('availableBalance').innerText)

    const totaNewAvailableBalace = availableBalance - amount;

    document.getElementById('availableBalance').innerText = totaNewAvailableBalace;
    
})






// toggling feature 

document.getElementById('addMoneyClick').addEventListener('click',function(){
    document.getElementById('cashOutParent').style.display = 'none';

    document.getElementById('addMoneyParent').style.display = "block"
})

document.getElementById('cashOutClick').addEventListener('click',function(){
    document.getElementById('addMoneyParent').style.display = 'none';

    document.getElementById('cashOutParent').style.display = "block"
})