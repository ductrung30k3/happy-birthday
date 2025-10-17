const encrypt_msg = "U2FsdGVkX1+SZ3S7XlXWXDwukSp6xjg5l2gMpQ5vhadCH1Js1EZLR218J6nfouFurO3DGY/gnvy2HqLHyGG/Tqo6637eZWH8DxwO606INKXMfT1mppgX76y/QoDnQPgPtDAaeiLU7atfuQPWyhHMG7thnDu3HmTZZc3B19MJmBuRAHe6J0dbDyVkr60bvf843gjwUv+bvj4H+rI6Pel5d7D717QaJUeXOvv+eIdc8iUYpuQ7SL7R76PS7xloimruqYti1DDZtO7bAD+cN63h+QC2t+RulIr40fLZaz0nH6tjW4GOuBGS6KzGM0ftr1WklFI4X5zsBXqV9dGreKhkqRu/juDGC1IEnIg5idv/y/qdpCSacwHhOpbAaTNxyOCOMro7BTD/hzPu6Tb2woCBNtLnT6BKx5KkXNRTpkgx+cKQ2PGf1RdcFQR1CmHzHD+bpzYQetmOkfCWOZTiZZNQRg==";
let valid = false;
async function openLetterValidation () {
    const overlay = document.getElementById('overlay');
    overlay.style.display = "block";
    if (!valid) {
        const dialog = document.getElementById('dialog');
        dialog.style.display = "block";
    } else {
        openLetter();
    }
}
async function openLetter () {
    const userInput = document.querySelector('.input').value;
    const secret_key = userInput.toLowerCase()+"+devtrungk3ok";
    try {
        const msg = await decryptMsg(encrypt_msg, secret_key);
        valid = true;
        const letter_content = document.getElementById('letter_content');
        letter_content.style.display = "block";
        const letter_content_text = document.getElementById('letter_content_text');
        letter_content_text.innerHTML = msg+"<span style='color: red;'> ❤︎❤︎</span>";
        const dialog = document.getElementById('dialog');
        dialog.style.display = "none";
        document.getElementById('error').innerHTML = "";
    } catch (error) {
        console.log(error)
        document.getElementById('error').innerHTML = "Sai rồi";
    }

}
function closeLetter() {
    const dialog = document.getElementById('dialog');
    dialog.style.display = "none";
    const letter_content = document.getElementById('letter_content');
    letter_content.style.display = "none";
    const overlay = document.getElementById('overlay');
    overlay.style.display = "none";
}
async function decryptMsg(encryptedData, key) {
    if (key.length !== 16) throw new Error('Key must be 16 characters');
    
    try {
        const decrypted = CryptoJS.AES.decrypt(encryptedData, key);
        const result = decrypted.toString(CryptoJS.enc.Utf8);
        
        if (!result) {
            throw new Error('Decryption failed - possibly wrong key');
        }
        
        return result;
    } catch (error) {
        throw new Error('Decryption failed: ' + error.message);
    }
}

async function encryptMsg() {
    if (key.length !== 16) throw new Error('Key must be 16 characters');
    
    try {
        const encrypted = CryptoJS.AES.encrypt(text, key);
        return encrypted.toString();
    } catch (error) {
        throw new Error('Encryption failed: ' + error.message);
    }
}

function addBalloon() {
    const balloon = document.createElement('img');
    balloon.className = 'balloon';
    balloon.src = 'balloon' + (Math.floor(Math.random() * 5) + 1) + '.png';
    
    balloon.style.left = Math.random() * 80 + '%';
    balloon.style.animationDuration = (8 + Math.random() * 10) + 's';
    document.body.appendChild(balloon);
    
    setTimeout(() => balloon.remove(), parseFloat(balloon.style.animationDuration) * 1000);
}

setInterval(addBalloon, 2000);

setTimeout(addBalloon, 500);