const input = document.getElementById("input");
const output = document.getElementById("output");

if (input && output) {
    document.addEventListener("click", focusInput);

    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            const command = input.value.trim();
            if (command === "") return;
            printLine("user@cybersec:~$ " + command);
            handleCommand(command);
            input.value = "";
            window.scrollTo(0, document.body.scrollHeight);
        }
    });
}

function focusInput() {
    if (input) input.focus();
}

function printLine(text, color) {
    const p = document.createElement("p");
    p.textContent = text;
    if (color) p.style.color = color;
    output.appendChild(p);
}

function handleCommand(cmd) {
    const raw = cmd;
    cmd = cmd.toLowerCase().trim();

    if (cmd === "help") {
        printLine("┌─────────────────────────────────────┐");
        printLine("│         AVAILABLE COMMANDS          │");
        printLine("├─────────────────────────────────────┤");
        printLine("│  help          - show this help     │");
        printLine("│  clear         - clear terminal     │");
        printLine("│  ls / ls -la   - list files         │");
        printLine("│  whoami        - current user       │");
        printLine("│  pwd           - current directory  │");
        printLine("│  date          - current date/time  │");
        printLine("│  uname -a      - system info        │");
        printLine("│  echo [text]   - print text         │");
        printLine("│  cat [file]    - read file          │");
        printLine("│  hack          - ;)                 │");
        printLine("└─────────────────────────────────────┘");
    }
    else if (cmd === "clear") {
        output.innerHTML = "";
    }
    else if (cmd === "ls" || cmd === "ls -la") {
        printLine("total 48");
        printLine("drwxr-xr-x  2 user user 4096 " + new Date().toDateString() + " documents/");
        printLine("drwxr-xr-x  2 user user 4096 " + new Date().toDateString() + " downloads/");
        printLine("-rw-r--r--  1 user user  220 " + new Date().toDateString() + " secret.txt");
        printLine("-rw-r--r--  1 user user 1024 " + new Date().toDateString() + " system.log");
        printLine("-rwxr-xr-x  1 root root  512 " + new Date().toDateString() + " exploit.sh");
    }
    else if (cmd === "whoami") {
        printLine("user");
    }
    else if (cmd === "pwd") {
        printLine("/home/user");
    }
    else if (cmd === "date") {
        printLine(new Date().toString());
    }
    else if (cmd === "uname" || cmd === "uname -a") {
        printLine("Linux cybersec 5.15.0-1-amd64 #1 SMP Debian x86_64 GNU/Linux");
    }
    else if (cmd.startsWith("echo ")) {
        printLine(raw.substring(5));
    }
    else if (cmd === "cat secret.txt") {
        printLine("-----BEGIN SECRET-----");
        printLine("FLAG{t3rm1n4l_1s_w0rk1ng_gr34t}");
        printLine("-----END SECRET-------");
    }
    else if (cmd === "cat system.log") {
        printLine("[2024-01-15 08:12:03] INFO  System boot OK", "#aaa");
        printLine("[2024-01-15 09:33:47] WARN  Unauthorized access attempt from 10.0.0.42", "#ffaa00");
        printLine("[2024-01-15 10:15:22] INFO  Firewall rules updated", "#aaa");
        printLine("[2024-01-15 11:48:09] ERROR Failed login attempt x5", "#ff4444");
        printLine("[2024-01-15 12:00:00] INFO  Monitoring active", "#aaa");
    }
    else if (cmd === "cat exploit.sh") {
        printLine("Permission denied.", "#ff4444");
    }
    else if (cmd.startsWith("cat ")) {
        printLine("cat: " + cmd.substring(4) + ": No such file or directory", "#ff4444");
    }
    else if (cmd === "hack") {
        fakeHack();
    }
    else {
        printLine("bash: " + cmd + ": command not found", "#ff4444");
    }
}

function fakeHack() {
    const steps = [
        { text: "[*] Initializing attack sequence...",       color: "#aaa" },
        { text: "[*] Scanning target: 192.168.1.1",          color: "#aaa" },
        { text: "[*] PORT   22/tcp  open  ssh",              color: "#aaa" },
        { text: "[*] PORT   80/tcp  open  http",             color: "#aaa" },
        { text: "[*] PORT  443/tcp  open  https",            color: "#aaa" },
        { text: "[!] Bypassing firewall...",                  color: "#ffaa00" },
        { text: "[!] Exploiting CVE-2024-0001...",           color: "#ffaa00" },
        { text: "[*] Injecting shellcode payload...",        color: "#aaa" },
        { text: "[+] Shell established!",                    color: "#00ff88" },
        { text: "[+] Privilege escalation... root obtained", color: "#00ff88" },
        { text: "[*] Exfiltrating data...",                  color: "#aaa" },
        { text: "[+] Done. root@target:~#",                  color: "#00ff00" },
    ];

    let i = 0;
    function nextStep() {
        if (i < steps.length) {
            printLine(steps[i].text, steps[i].color);
            i++;
            setTimeout(nextStep, 550);
        }
    }
    nextStep();
}
