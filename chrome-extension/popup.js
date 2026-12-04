const st = document.getElementById("st");
const run = () => { st.textContent = "Передаю…"; chrome.runtime.sendMessage("sync", (s) => (st.textContent = s || "готово")); };
document.getElementById("go").onclick = run;
run();
