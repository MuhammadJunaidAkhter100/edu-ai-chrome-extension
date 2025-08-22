fetch(chrome.runtime.getURL("asset-manifest.json"))
  .then((response) => response.json())
  .then((manifest) => {

    const url = new URL(window.location.href || "");
    const domain = url?.hostname;
    let isDragging = false;
    let wasDragged = false; // New flag to track if dragging occurred
    let startY = 0,
      startTop = 0;

    // Inject Google Font into the webpage's <head>
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&display=swap";
    document.head.appendChild(fontLink);

    // Apply the Poppins font globally to the body
    document.body.style.fontFamily = "'Poppins', sans-serif";



      localStorage.removeItem("showFloatingScreen");

      // Create and style iframe
      const iframe = document.createElement("iframe");
      iframe.id = "build-up-extension-iframe";
      iframe.style.position = "fixed";
      iframe.style.bottom = "0";
      iframe.style.right = "0";
      iframe.style.width = "530px";
      iframe.style.borderRadius = "8px";
      iframe.style.top = "2vh";
      iframe.style.height = "96vh";
      iframe.style.border = "none";
      iframe.style.display = "none";
      iframe.style.zIndex = "999999";
      iframe.src = chrome.runtime.getURL("index.html")+ "?url=" + encodeURIComponent(url);
      document.body.appendChild(iframe);


      // Draggable container div
      const draggableContainer = document.createElement("div");
      draggableContainer.className = "draggable-container"; // Use class instead of inline styles

      // Image element
      const img = document.createElement("img");
      img.src = chrome.runtime.getURL("icon128.png");
      img.className = "img-icon"; // Apply CSS class for styling
      img.alt = "BU Icon";
      // Close button
      //   const imgCross = document.createElement("img");
      //   imgCross.src = chrome.runtime.getURL("icon48.png");
      //   imgCross.className = "img-cross"; // Apply CSS class for styling
      //   imgCross.style.borderRadius = "50%";
      //   imgCross.style.display = "none";

      // Hover text
      const hoverText = document.createElement("div");
      hoverText.innerText = "Ctrl + B - Shortcut";
      hoverText.className = "hover-text"; // Use CSS class for font and style

      draggableContainer.addEventListener("mouseover", () => {
        if (!isDragging) {
          img.style.opacity = "1";
          //   imgCross.style.display = "block";
          hoverText.style.display = "flex";
        }
      });

      draggableContainer.addEventListener("mouseout", () => {
        img.style.opacity = "0.4";
        // imgCross.style.display = "none";
        hoverText.style.display = "none";
      });

      // Toggle floating screen on image click
      img.addEventListener("click", () => {
        if (!wasDragged) {
          // Prevent click if dragged
          const showFloatingScreen = !(
            localStorage.getItem("showFloatingScreen") === "true"
          );
          localStorage.setItem("showFloatingScreen", showFloatingScreen);
          const event = new CustomEvent("localStorageChange", {
            detail: { key: "showFloatingScreen", value: showFloatingScreen },
          });
          window.dispatchEvent(event);
        }
      });
      // Close button click
      //   imgCross.addEventListener("click", () => {
      //     imgCross.style.opacity = "0";
      //     img.style.display = "none";
      //     hoverText.style.opacity = "0";
      //   });

      // Start dragging
      draggableContainer.addEventListener("pointerdown", (event) => {
        // imgCross.style.display = "none";
        hoverText.style.display = "none";
        isDragging = true;
        wasDragged = false; // Reset drag flag
        startY = event.clientY;
        const computedStyle = window.getComputedStyle(draggableContainer);
        startTop = parseInt(computedStyle.top, 10);
        event.preventDefault();
      });

      // Dragging
      document.addEventListener("pointermove", (event) => {
        if (isDragging) {
          const deltaY = event.clientY - startY;
          draggableContainer.style.top = `${startTop + deltaY}px`;
          wasDragged = true; // Set drag flag to true during drag
        }
      });

      // Stop dragging and save position to chrome.storage.sync
      document.addEventListener("pointerup", () => {
        isDragging = false;
        if (wasDragged) {
          chrome.storage.sync.set(
            { dragTop: draggableContainer.style.top },
            () => {
              console.log("Position saved to chrome.storage.sync");
            }
          );
        }
      });

      // On page load, check if there's a saved position in chrome.storage.sync
      window.addEventListener("load", () => {
        chrome.storage.sync.get("dragTop", (data) => {
          if (data.dragTop) {
            draggableContainer.style.top = data.dragTop;
          }
        });
      });

      // Apply saved position immediately after creating the container
      chrome.storage.sync.get("dragTop", (data) => {
        if (data.dragTop) {
          draggableContainer.style.top = data.dragTop;
        }
      });

      window.addEventListener("localStorageChange", (event) => {
        if (event.detail.key === "showFloatingScreen") {
          if (event.detail.value === "false") {
            iframe.style.display = "none";
            img.style.display = "block";
          } else {
            iframe.style.display = "block";
            img.style.display = "none";
          }
        }
      });

      window.addEventListener("storage", (event) => {
        if (event.key === "showFloatingScreen") {
          if (event.newValue === "false" && event.oldValue === "true") {
            iframe.style.display = "none";
            img.style.display = "block";
          } else {
            iframe.style.display = "block";
            img.style.display = "none";
          }
        }
      });

      document.body.appendChild(draggableContainer);
      draggableContainer.appendChild(img);
      //   draggableContainer.appendChild(imgCross);
      draggableContainer.appendChild(hoverText);

      // Define the showExtension function
      function showExtension() {
        localStorage.setItem("showFloatingScreen", "true");
        const event = new CustomEvent("localStorageChange", {
          detail: { key: "showFloatingScreen", value: "true" },
        });
        window.dispatchEvent(event);
      }

      // Call showExtension if domain matches
      if (domain === "360stories.com" || url.pathname.includes('/courses')) {
        showExtension();
      }

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if(message.detail.key === 'showFloatingScreen'){
        if(message.detail.value === "false"){
          iframe.style.display = "none";
          img.style.display = "block";
        }else{
          iframe.style.display = "block";
          img.style.display = "none";
        }
      }
      sendResponse({ response: "Received message from content script" });
    });
  })
  .catch((error) => console.error("Error fetching the manifest:", error));
