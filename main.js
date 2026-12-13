/* Reveal on scroll. Content is visible without JS; the .js class (set in
   <head>) hides .reveal elements until they enter the viewport. */

(function () {
  var reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-in");
    });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  reveals.forEach(function (el) {
    io.observe(el);
  });
})();

/* Showreel: open the video in a native <dialog>. Without JS, or without
   <dialog> support, the triggers stay plain links to YouTube. */

(function () {
  var dialog = document.getElementById("video-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  var frame = dialog.querySelector(".video-dialog-frame");
  var triggers = document.querySelectorAll("[data-video]");

  function open(url, title) {
    title = title || "Daria Markevich — showreel";
    if (!dialog.open) dialog.showModal();
    /* Insert the iframe only once the dialog is visible: YouTube's player
       initialises badly inside a display:none dialog. */
    frame.innerHTML =
      '<iframe src="' + url + '" title="' + title + '" ' +
      'allow="autoplay; encrypted-media; picture-in-picture; web-share" ' +
      "allowfullscreen></iframe>";
    dialog.setAttribute("aria-label", title);
    document.documentElement.classList.add("modal-open");
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  triggers.forEach(function (el) {
    el.addEventListener("click", function (event) {
      /* YouTube embeds need an http(s) referrer. From file:// they fail
         with "Error 153", so let the link open YouTube directly instead. */
      if (window.location.protocol === "file:") return;

      event.preventDefault();
      open(el.getAttribute("data-video"), el.getAttribute("data-title"));
    });
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) close();
  });

  dialog.querySelector(".video-dialog-close").addEventListener("click", close);

  dialog.addEventListener("close", function () {
    frame.innerHTML = "";
    document.documentElement.classList.remove("modal-open");
  });
})();

/* Storyboards card: "in development" dialog. */

(function () {
  var dialog = document.getElementById("soon-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  var triggers = document.querySelectorAll("[data-soon]");

  function open() {
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("modal-open");
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  triggers.forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      open();
    });
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) close();
  });

  dialog.querySelector(".soon-close").addEventListener("click", close);

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("modal-open");
  });
})();
