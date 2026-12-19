/* counter.dev tracking script, self-hosted rather than loaded from
   cdn.counter.dev. Fetched 2026-12-18 from https://cdn.counter.dev/script.js
   and left byte-identical below. It still reports to t.counter.dev —
   self-hosting removes the CDN as a code path, not the data flow.
   Nothing here updates itself: re-fetch if counter.dev changes. */
(function () {
    if (sessionStorage.getItem("doNotTrack") || localStorage.getItem("doNotTrack")) {
        return;
    }
    var id = document.currentScript.getAttribute("data-id");
    var utcoffset = document.currentScript.getAttribute("data-utcoffset");
    var server = document.currentScript.getAttribute("data-server") || "https://t.counter.dev";

    if (!sessionStorage.getItem("_swa") && !document.referrer.startsWith(location.protocol + "//" + location.host)) {
        setTimeout(function () {
            sessionStorage.setItem("_swa", "1");
            fetch(
                server +
                    "/track?" +
                    new URLSearchParams({
                        referrer: document.referrer,
                        screen: screen.width + "x" + screen.height,
                        id: id,
                        utcoffset: utcoffset,
                    }),
            );
        }, 4500);
    }
    navigator.sendBeacon(
        server + "/trackpage",
        new URLSearchParams({
            id: id,
            page: window.location.pathname,
        }),
    );
})();
