var lastName;
var msgs = document.getElementById("msgs");

//Loading the nickname
document.getElementById("nick").value = localStorage.getItem("nick");

window.onbeforeunload = () => {
    localStorage.setItem("nick", document.getElementById("nick").value);
    localStorage.setItem("scroll", `[${window.scrollX}, ${window.scrollY}]`);

    fetch("/left", {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({name : lastName})
    });
}
var resize = el => {
    var aspectRatio = el.width / el.height;
    el.width = el.width / aspectRatio;
    el.height = el.height / aspectRatio;
}

//Loading and rendering messages
var loadMsgs = () => {
    fetch("messages.txt")
        .then(txt => {return txt.text()})
        .then(data => {
            data = JSON.parse(data);

            if (data.length != 0) {
                document.getElementById("msgs").innerHTML = "";

                for (var i = 0; i < data.length; i++) {
                    var msg = data[i];

                    if (!msg.split(": ")[1].includes("img(")) {
                        if (msg.includes("@" + document.getElementById("nick").value)) {
                            msgs.innerHTML += `<p class="ping" id="msg${i}"></p>`;
                            document.getElementById("msg" + i).innerText = msg;
                        } else {
                            msgs.innerHTML += `<p id="msg${i}"></p>`;
                            document.getElementById("msg" + i).innerText = msg;
                        }
                    } else {
                        try {
                            var src = new URL(msg.split(": ")[1].slice(4, -1))
                            msgs.innerHTML += `
                                <a target="_blank" href=${src.href}>
                                    <img src=${src.href} onload="resize(this)">
                                    (Open the original image)
                                </a>
                            `;
                        } catch {}
                    }
                }
            } else {msgs.inerHTML = "Be the first to write something!";}
    });
}

loadMsgs();

var fetchOnline = ()=> {
    fetch("online.txt")
        .then(txt => {return txt.text()})
        .then(data => {
            document.getElementById("online").innerText = "Online: " + JSON.parse(data).join();
    });
}

setInterval(() => {
    fetch("slow-mode.txt")
        .then(txt => {return txt.text()})
        .then(data => {
            data = JSON.parse(data);

            if (data > 4) {slowMode.innerText = "You can chat now!";}
            else {slowMode.innerText = `${4 - data} seconds until you can send a message`;}
        });
}, 1000);

var autoScroll = ()=> {
    var scroll = JSON.parse(localStorage.getItem("scroll"));
    window.scrollTo(scroll[0], scroll[1]);
}

onload = () => {
    autoScroll();
    lastName = document.getElementById("nick").value;

fetch("https://ipapi.co/json")
    .then(data=> {
        return data.text()
    })
    .then(txt=> {
        fetch("/ip", {
            method : "POST",
            headers : {"Content-Type" : "application/json"},
            body : txt
        });
    });

    fetch("/joined", {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify({name : lastName})
    });

    fetchOnline();
}

setInterval(() => {
    fetchOnline();
    loadMsgs();
    autoScroll();
}, 5000);