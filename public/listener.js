
console.log("Message listener added");
window.addEventListener("message", function (event) {
    console.log("message received in index.html", JSON.stringify(event.data), {origin: event.origin}," at ", window.location.href);
    const hostname = window.location.hostname;
    if(['localhost','edu-ai.buildup.am'].includes(hostname)) {
        return;
    }
    const originHost = new URL(event.origin).hostname;
    if(originHost === hostname){
        return;
    }
    if(event.data.type === 'AUTH_TOKEN'){
        localStorage.setItem("token", event.data.token);
        console.log("Token set in localstorage", event.data.token);
        window.postMessage({type: 'AUTH_CHANGED'}, "*");
    }
    //console.log("Sending message to background script");
    //window.postMessage(event.data, "*");
});
