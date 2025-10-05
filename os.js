function typeMessage(msg, callback) {
    let terminal = document.getElementById('terminal');
    let i = 0;
    function typeChar() {
        if (i < msg.length) {
            terminal.innerHTML += msg[i];
            i++;
            setTimeout(typeChar, 50);
        } else {
            terminal.innerHTML += '<br>';
            if(callback) callback();
        }
    }
    typeChar();
}

// Mô phỏng load kernel.bin
function loadKernel() {
    fetch('kernel.bin')
        .then(response => response.arrayBuffer())
        .then(data => {
            typeMessage("Quantum OS v0.1 Kernel loaded!");
            // Bạn có thể đọc data ArrayBuffer để giả lập memory / filesystem
            typeMessage("Welcome to Quantum OS v0.1!");
        })
        .catch(err => {
            typeMessage("Error: cannot load kernel.bin");
        });
}
