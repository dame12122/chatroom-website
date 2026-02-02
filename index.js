var fs = require("fs");
var http = require("http");
var bp = require("body-parser");
const express = require("express");
var app = express();
var p = bp.urlencoded({extended:false});
const bw = require("bad-words");
var f = new bw();
var spamInter = 4;
const modpass = -2126733944; // Hash for moderator password

setInterval(() => {
    spamInter++
    fs.writeFile("public/slow-mode.txt", spamInter, err =>  {
        if (err) {console.log(err)}
    });
}, 1000);

const stringToHash = string => { 
    var hash = 0; 

    if (string.length == 0) return hash; 

    for (i = 0; i < string.length; i++) { 
        char = string.charCodeAt(i); 
        hash = ((hash << 5) - hash) + char; 
        hash = hash & hash; 
    }
    
    return hash; 
}

const replaceAll = (str, arr, replacer)=> {
    for (var i = 0; i < arr.length; i++) {str = str.split(arr[i]).join(replacer);}
    return str;
}

http.createServer(app).listen(8000);
app.use(express.static("./public"));
app.use(express.json({"limit":"1mb"}));

app.post("/chat", p, (req, res)=> {
    if (req.body.nick.split(" ").join("") != "" && req.body.msg.split(" ").join("") != "") {
        if (spamInter > 4) {
            spamInter = 0;

            fs.readFile("public/messages.txt", (err, data) => {
                var msgs = JSON.parse(data);//parsing data
                var msg = f.clean(req.body.nick.concat(": ", req.body.msg));
                msg = replaceAll(msg, ["<p>", "</p>"], ""); //Replace p tags
                msg = replaceAll(msg, 
                                ["<h1>", "<h2>", "<h3>",
                                "<h4>", "<h5>", "<h6>"],
                                "<span style='font-size:25px'>").split("</h1>").join(""); //Replace headers
                if (msgs[msgs.length-1] !== msg) {msgs.push(msg);}
                else { //report
                    msgs.push(`Server: @${req.body.nick}, please do not spam <br>
                               The moderators were notified`)
                    fs.readFile("public/reports.json", (err, data) => {
                        data = JSON.parse(data);
                        data.spam.push({"reportMsg" : `${req.body.nick} spammed at Message#`, "msgNum" : msgs.length - 1});
                        fs.writeFile("public/reports.json", JSON.stringify(data, null, 2), err => {
                            if (err) {console.log("There was an error writing a spam report");}
                        });
                    });
                }

                fs.writeFile("public/messages.txt", JSON.stringify(msgs, null, 2), err => { //Writing the new msg
                    if (err) console.log("RIP there was an error");
                });
            });
        }
    }

    res.redirect("/"); //Go back to homepage
    res.end();
});

app.post("/joined", (req, res) => {
    fs.readFile("public/online.txt", (err, data) => {
        data = JSON.parse(data);

        if (!data.includes(req.body.name)) {
            data.push(req.body.name);
            fs.writeFile("public/online.txt", JSON.stringify(data, null, 2), err => {
                if (err) console.log("RIP there was an error");
            });
        }
    });
});

app.post("/left", (req, res) => {
    fs.readFile("public/online.txt", (err, data) => {
        data = JSON.parse(data);

        if (data.includes(req.body.name)) {
            data.splice(data.indexOf(req.body.name), data.indexOf(req.body.name) + 1);
            fs.writeFile("public/online.txt", JSON.stringify(data, null, 2), err => {
                if (err) console.log("RIP there was an error");
            });
        }
    });
});

app.post('/blacklistWord', (req, res) => {
    if (stringToHash(req.body.pass) == modpass) {
        f.addWords(req.body.blacklistW);
    } else {res.redirect("/modPage.html");}
});

app.post("/delMsg", (req, res) => {
    if (stringToHash(req.body.pass) == modpass) {
        fs.readFile("public/messages.txt", (err, data) => {
            data = JSON.parse(data);

            data.splice(req.body.msgIndex, 1);
            fs.writeFile("public/messages.txt", JSON.stringify(data, null, 2), err => {
                if (err) console.log("RIP there was an error");
            });
        });
    } else {res.redirect("/modPage.html");}
});


app.post("/ip", (req, res) => {
    console.log(req.body);
})
