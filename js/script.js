// External JavaScript - Simple Beginner Features

document.addEventListener("DOMContentLoaded", function () {
    setupNewsletter();
    setupCollectionFilter();
    loadXmlCatalog();
    setupCategoryTips();
    setupOutfitGenerator();
    setupRequestForm();
    setupGallery();
});

// 1. Newsletter Validation (index.html)
function setupNewsletter() {
    var form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = document.getElementById("newsEmail").value.trim();
        var err = document.getElementById("newsErr");
        var msg = document.getElementById("newsOk");

        err.textContent = "";
        msg.classList.add("hidden");

        if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            err.textContent = "Please enter a valid email address.";
            return;
        }
        msg.textContent = "Subscribed successfully: " + email;
        msg.classList.remove("hidden");
        form.reset();
    });
}

// 2. Collection Filter (collections.html)
function setupCollectionFilter() {
    var btns = document.querySelectorAll(".col-filter");
    var cards = document.querySelectorAll(".col-card");
    var count = document.getElementById("colCount");
    if (!btns.length) return;

    btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            btns.forEach(function (b) { b.classList.remove("active-btn"); });
            btn.classList.add("active-btn");

            var cat = btn.getAttribute("data-cat");
            var shown = 0;
            cards.forEach(function (card) {
                var match = (cat === "all" || card.getAttribute("data-cat") === cat);
                card.style.display = match ? "flex" : "none";
                if (match) shown++;
            });
            count.textContent = "Showing " + shown + " items";
        });
    });
}

// 3. Load & Verify Well-Formed XML (collections.html)
function loadXmlCatalog() {
    var tbody = document.getElementById("xmlBody");
    var status = document.getElementById("xmlStatus");
    var rawBox = document.getElementById("xmlRaw");
    var toggleBtn = document.getElementById("xmlBtn");
    if (!tbody) return;

    fetch("data/fashion_catalog.xml")
        .then(function (res) { return res.text(); })
        .then(function (xmlText) {
            var doc = new DOMParser().parseFromString(xmlText, "application/xml");
            if (doc.querySelector("parsererror")) {
                status.textContent = "Error: XML is not well-formed.";
                return;
            }
            var items = doc.getElementsByTagName("item");
            status.textContent = "Well-Formed XML Verified (" + items.length + " items loaded)";
            tbody.innerHTML = "";

            for (var i = 0; i < items.length; i++) {
                var it = items[i];
                var row = "<tr><td>" + it.getAttribute("id") + "</td>" +
                    "<td>" + it.getElementsByTagName("name")[0].textContent + "</td>" +
                    "<td>" + it.getAttribute("category") + "</td>" +
                    "<td>" + it.getElementsByTagName("season")[0].textContent + "</td>" +
                    "<td>Rs. " + it.getElementsByTagName("price")[0].textContent + "</td>" +
                    "<td>" + it.getElementsByTagName("tip")[0].textContent + "</td></tr>";
                tbody.innerHTML += row;
            }
            rawBox.textContent = xmlText;
        })
        .catch(function () {
            status.textContent = "Open via local server (http://) to fetch XML file.";
        });

    toggleBtn.addEventListener("click", function () {
        rawBox.classList.toggle("hidden");
    });
}

// 4. Expandable Styling Tips (categories.html)
function setupCategoryTips() {
    var buttons = document.querySelectorAll(".tip-btn");
    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            btn.nextElementSibling.classList.toggle("hidden");
        });
    });
}

// 5. Outfit Suggestion Generator (outfits.html)
function setupOutfitGenerator() {
    var btn = document.getElementById("genBtn");
    var out = document.getElementById("genResult");
    if (!btn) return;

    var outfits = {
        casual: { title: "Summer Linen Set", wear: "Beige linen shirt + white shorts", shoes: "Tan sandals", img: "images/summer-casual.jpg" },
        formal: { title: "Smart Office Blazer", wear: "Navy blazer + white shirt + beige pants", shoes: "Brown loafers", img: "images/office-formal.jpg" },
        ethnic: { title: "Festive Peach Kurta", wear: "Embroidered peach kurta + dupatta", shoes: "Gold mojaris", img: "images/ethnic-festive.jpg" },
        party:  { title: "Emerald Evening Look", wear: "Emerald green satin dress + clutch", shoes: "Heeled sandals", img: "images/party-evening.jpg" },
        winter: { title: "Cozy Winter Trench", wear: "Camel coat + cream knit + plaid scarf", shoes: "Ankle boots", img: "images/winter-cozy.jpg" }
    };

    btn.addEventListener("click", function () {
        var occ = document.getElementById("occSelect").value;
        var budget = document.getElementById("budSelect").value;
        var pick = outfits[occ];

        out.innerHTML =
            '<div class="outfit-box">' +
            '<img src="' + pick.img + '" alt="' + pick.title + '">' +
            '<div><h3>' + pick.title + '</h3>' +
            '<p><b>Outfit:</b> ' + pick.wear + '</p>' +
            '<p><b>Footwear:</b> ' + pick.shoes + '</p>' +
            '<p><b>Budget:</b> ' + budget + '</p></div></div>';
    });
}

// 6. Form Validation & DOM Table Update (outfits.html)
function setupRequestForm() {
    var form = document.getElementById("reqForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = document.getElementById("uName").value.trim();
        var email = document.getElementById("uEmail").value.trim();
        var phone = document.getElementById("uPhone").value.trim();
        var cat = document.getElementById("uCat").value;
        var date = document.getElementById("uDate").value;
        var notes = document.getElementById("uNotes").value.trim();

        document.getElementById("eName").textContent = name.length < 3 ? "Enter at least 3 letters." : "";
        document.getElementById("eEmail").textContent = (email.indexOf("@") === -1) ? "Enter a valid email." : "";
        document.getElementById("ePhone").textContent = !/^[0-9]{10}$/.test(phone) ? "Enter 10-digit phone number." : "";
        document.getElementById("eCat").textContent = cat === "" ? "Select a category." : "";
        document.getElementById("eDate").textContent = date === "" ? "Select a date." : "";
        document.getElementById("eNotes").textContent = notes.length < 5 ? "Write a short preference." : "";

        if (name.length < 3 || email.indexOf("@") === -1 || !/^[0-9]{10}$/.test(phone) || cat === "" || date === "" || notes.length < 5) {
            return;
        }

        var ok = document.getElementById("reqOk");
        ok.textContent = "Thank you " + name + "! Your " + cat + " request for " + date + " is saved.";
        ok.classList.remove("hidden");

        var tbody = document.getElementById("reqBody");
        tbody.innerHTML += "<tr><td>" + name + "</td><td>" + cat + "</td><td>" + date + "</td></tr>";
        form.reset();
    });
}

// 7. Gallery Filter, Preview Modal & Save Look (gallery.html)
function setupGallery() {
    var filters = document.querySelectorAll(".gal-filter");
    var cards = document.querySelectorAll(".gal-card");
    var modal = document.getElementById("imgModal");
    var saveBtns = document.querySelectorAll(".save-btn");
    if (!cards.length) return;

    filters.forEach(function (btn) {
        btn.addEventListener("click", function () {
            filters.forEach(function (b) { b.classList.remove("active-btn"); });
            btn.classList.add("active-btn");
            var cat = btn.getAttribute("data-cat");
            cards.forEach(function (c) {
                c.style.display = (cat === "all" || c.getAttribute("data-cat") === cat) ? "flex" : "none";
            });
        });
    });

    cards.forEach(function (c) {
        var img = c.querySelector("img");
        var cap = c.querySelector("figcaption").textContent;
        c.querySelector(".view-btn").addEventListener("click", function () {
            document.getElementById("modalImg").src = img.src;
            document.getElementById("modalCap").textContent = cap;
            modal.classList.remove("hidden");
        });
    });

    document.getElementById("closeModal").addEventListener("click", function () {
        modal.classList.add("hidden");
    });

    var saved = [];
    saveBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var item = btn.getAttribute("data-look");
            var idx = saved.indexOf(item);
            if (idx === -1) {
                saved.push(item);
                btn.classList.add("saved");
                btn.textContent = "Saved";
            } else {
                saved.splice(idx, 1);
                btn.classList.remove("saved");
                btn.textContent = "Save Look";
            }
            document.getElementById("saveCount").textContent = saved.length;
            var list = document.getElementById("saveList");
            list.innerHTML = saved.length ? saved.map(function (s) { return "<li>" + s + "</li>"; }).join("") : "<li>No looks saved yet.</li>";
        });
    });
}
