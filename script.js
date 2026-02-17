let accounts = [];
let lock = false; // Mutex lock

function log(msg){
    document.getElementById("log").innerHTML += msg + "<br>";
}

function updateAccounts(){
    let div = document.getElementById("accounts");
    div.innerHTML = "";
    accounts.forEach(a => {
        div.innerHTML += `ID:${a.id} | ${a.name} | ₹${a.balance}<br>`;
    });
}

function createAccount(){
    let name = document.getElementById("name").value;
    let balance = parseInt(document.getElementById("balance").value);

    let id = accounts.length;
    accounts.push({id,name,balance});
    log("Account created: "+name);
    updateAccounts();
}

async function acquireLock(){
    while(lock) await new Promise(r => setTimeout(r,100));
    lock = true;
}

function releaseLock(){
    lock = false;
}

async function deposit(){
    let id = accId.value;
    let amount = parseInt(document.getElementById("amount").value);

    await acquireLock();
    accounts[id].balance += amount;
    log("Deposited ₹"+amount+" to Account "+id);
    releaseLock();
    updateAccounts();
}

async function withdraw(){
    let id = accId.value;
    let amount = parseInt(document.getElementById("amount").value);

    await acquireLock();
    if(accounts[id].balance >= amount){
        accounts[id].balance -= amount;
        log("Withdraw ₹"+amount+" from Account "+id);
    } else {
        log("❌ Insufficient balance");
    }
    releaseLock();
    updateAccounts();
}

async function transfer(){
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let amount = parseInt(document.getElementById("tamount").value);

    await acquireLock();
    if(accounts[from].balance >= amount){
        accounts[from].balance -= amount;
        accounts[to].balance += amount;
        log(`Transfer ₹${amount} from ${from} → ${to}`);
    } else {
        log("❌ Transfer failed");
    }
    releaseLock();
    updateAccounts();
}

// MULTITHREAD SIMULATION 🔥
function simulateThreads(){
    log("🚀 Simulating Multiple Users...");

    setTimeout(()=>depositThread(),100);
    setTimeout(()=>withdrawThread(),200);
    setTimeout(()=>transferThread(),300);
}

async function depositThread(){
    await acquireLock();
    accounts[0].balance += 500;
    log("Thread1: Deposit ₹500");
    releaseLock();
    updateAccounts();
}

async function withdrawThread(){
    await acquireLock();
    accounts[0].balance -= 200;
    log("Thread2: Withdraw ₹200");
    releaseLock();
    updateAccounts();
}

async function transferThread(){
    await acquireLock();
    if(accounts.length > 1){
        accounts[0].balance -= 300;
        accounts[1].balance += 300;
        log("Thread3: Transfer ₹300");
    }
    releaseLock();
    updateAccounts();
}