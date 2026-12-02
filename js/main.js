(function () {
  var data = window.SITE || { team: [], contact: {} };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* ---------- Team ---------- */
  var grid = document.getElementById("team-grid");
  (data.team || []).forEach(function (p) {
    var card = el("li", "member");
    var frame = el("div", "member-photo");
    if (p.photo) {
      var img = el("img");
      img.src = "images/team/" + p.photo;
      img.alt = "Headshot of " + p.name;
      img.loading = "lazy";
      frame.appendChild(img);
    } else {
      var initials = p.name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2);
      var mark = el("span", "member-initials", initials);
      mark.setAttribute("aria-hidden", "true");
      frame.appendChild(mark);
    }
    card.appendChild(frame);
    card.appendChild(el("h3", "member-name", p.name));
    if (p.title) card.appendChild(el("p", "member-title", p.title));
    if (p.email || p.linkedin) {
      var links = el("p", "member-links");
      if (p.email) {
        var m = el("a", "", "Email");
        m.href = "mailto:" + p.email;
        links.appendChild(m);
      }
      if (p.linkedin) {
        var l = el("a", "", "LinkedIn");
        l.href = p.linkedin;
        l.target = "_blank";
        l.rel = "noopener";
        links.appendChild(l);
      }
      card.appendChild(links);
    }
    grid.appendChild(card);
  });

  /* ---------- Contact ---------- */
  var c = data.contact || {};
  var address = [c.addressLine1, c.addressLine2].filter(Boolean).join(", ");
  var mapsQuery = encodeURIComponent(address);

  function row(id, value, build) {
    var wrap = document.getElementById(id);
    if (!wrap) return;
    if (!value) { wrap.hidden = true; return; }
    build(wrap.querySelector("dd"));
  }

  row("c-phone", c.phone, function (dd) {
    var a = el("a", "", c.phone);
    a.href = "tel:" + c.phone.replace(/[^\d+]/g, "");
    dd.appendChild(a);
  });
  row("c-email", c.email, function (dd) {
    var a = el("a", "", c.email);
    a.href = "mailto:" + c.email;
    dd.appendChild(a);
  });
  row("c-address", address, function (dd) {
    dd.appendChild(el("span", "", c.addressLine1));
    dd.appendChild(document.createElement("br"));
    dd.appendChild(el("span", "", c.addressLine2));
    dd.appendChild(document.createElement("br"));
    var a = el("a", "directions", "Get directions");
    a.href = "https://www.google.com/maps/search/?api=1&query=" + mapsQuery;
    a.target = "_blank";
    a.rel = "noopener";
    dd.appendChild(a);
  });
  row("c-hours", c.hours, function (dd) { dd.textContent = c.hours; });
  row("c-instagram", c.instagram, function (dd) {
    var handle = c.instagram.replace(/\/+$/, "").split("/").pop();
    var a = el("a", "", "@" + handle);
    a.href = c.instagram;
    a.target = "_blank";
    a.rel = "noopener";
    dd.appendChild(a);
  });

  var map = document.getElementById("map");
  if (address) {
    var frame = document.createElement("iframe");
    frame.title = "Map showing " + address;
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.src = "https://www.google.com/maps?q=" + mapsQuery + "&output=embed";
    map.appendChild(frame);
  } else {
    map.hidden = true;
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Age gate (21+) ---------- */
  var gate = document.getElementById("age-gate");
  var page = document.getElementById("page");
  var KEY = "age-confirmed-21";
  var confirmed = false;
  try { confirmed = localStorage.getItem(KEY) === "yes"; } catch (e) {}

  function openSite() {
    gate.hidden = true;
    page.removeAttribute("inert");
    document.documentElement.classList.remove("gated");
  }

  if (confirmed) {
    openSite();
  } else {
    gate.hidden = false;
    page.setAttribute("inert", "");
    document.getElementById("age-yes").focus();
  }

  document.getElementById("age-yes").addEventListener("click", function () {
    try { localStorage.setItem(KEY, "yes"); } catch (e) {}
    openSite();
  });
  document.getElementById("age-no").addEventListener("click", function () {
    document.getElementById("age-ask").hidden = true;
    document.getElementById("age-denied").hidden = false;
  });
  document.getElementById("age-back").addEventListener("click", function () {
    document.getElementById("age-denied").hidden = true;
    document.getElementById("age-ask").hidden = false;
  });
})();
