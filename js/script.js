/* ==========================================================
   StyleNest - Online Fashion Styling Website
   External JavaScript (DOM Manipulation, Form Validation,
   Interactive Filters, Outfit Generator, Gallery & XML)
   ========================================================== */

// Embedded fallback XML string so XML demo also works over file:// protocol
const FALLBACK_XML = `<?xml version="1.0" encoding="UTF-8"?>
<fashionCatalog store="StyleNest" currency="INR" lastUpdated="2026-11-28">
    <metadata>
        <projectTitle>Online Fashion Styling Website</projectTitle>
        <totalItems>6</totalItems>
        <description>Structured catalog of fashion collections and styling tips.</description>
    </metadata>
    <items>
        <item id="ST01" category="Casual">
            <name>Pastel Linen Breeze Set</name>
            <season>Summer</season>
            <price>1899</price>
            <fabric>100% Pure Linen</fabric>
            <occasion>Weekend Brunch / College</occasion>
            <stylingTip>Pair with tan sandals and a woven tote bag for a relaxed summer look.</stylingTip>
        </item>
        <item id="ST02" category="Ethnic">
            <name>Peach Festive Embroidered Kurta</name>
            <season>Festive / All Season</season>
            <price>2799</price>
            <fabric>Chanderi Silk Blend</fabric>
            <occasion>Festivals / Family Functions</occasion>
            <stylingTip>Add oxidized jhumkas and embroidered mojaris to complete the ethnic look.</stylingTip>
        </item>
        <item id="ST03" category="Formal">
            <name>Classic Navy Tailored Blazer</name>
            <season>All Season</season>
            <price>3499</price>
            <fabric>Cotton Twill</fabric>
            <occasion>Office / Interviews / Presentations</occasion>
            <stylingTip>Wear over a crisp white shirt with beige trousers and brown loafers.</stylingTip>
        </item>
        <item id="ST04" category="Casual">
            <name>Olive Urban Cargo Jacket</name>
            <season>Monsoon / Autumn</season>
            <price>2299</price>
            <fabric>Heavy Denim Cotton</fabric>
            <occasion>Hangouts / Travel</occasion>
            <stylingTip>Layer over a plain white tee with relaxed jeans and clean white sneakers.</stylingTip>
        </item>
        <item id="ST05" category="Seasonal">
            <name>Camel Wool Trench Coat</name>
            <season>Winter</season>
            <price>4299</price>
            <fabric>Wool Blend</fabric>
            <occasion>Winter Outings / Evening Walks</occasion>
            <stylingTip>Layer with a cream turtleneck sweater, plaid scarf, and ankle boots.</stylingTip>
        </item>
        <item id="ST06" category="Party">
            <name>Emerald Satin Evening Outfit</name>
            <season>All Season</season>
            <price>3199</price>
            <fabric>Soft Satin</fabric>
            <occasion>Evening Party / Farewell</occasion>
            <stylingTip>Style with minimal gold jewelry and a sleek metallic clutch.</stylingTip>
        </item>
    </items>
</fashionCatalog>`;

document.addEventListener("DOMContentLoaded", function () {
    initNewsletterForm();
    initCollectionFilters();
    initXmlCatalogLoader();
    initCategoryTipsAccordion();
    initOutfitGenerator();
    initStylingRequestForm();
    initGalleryFeatures();
});

/* ----------------------------------------------------------
   FEATURE 1: Newsletter Quick Form Validation (index.html)
   ---------------------------------------------------------- */
function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        const errorEl = document.getElementById("newsletterError");
        const msgEl = document.getElementById("newsletterSuccess");

        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        errorEl.textContent = "";
        msgEl.style.display = "none";

        if (!emailPattern.test(email)) {
            errorEl.textContent = "Please enter a valid email address (example: name@domain.com).";
            return;
        }

        msgEl.textContent = "Thank you! Weekly styling tips will be sent to " + email + ".";
        msgEl.style.display = "block";
        form.reset();
    });
}

/* ----------------------------------------------------------
   FEATURE 2: Collection Card Filtering (collections.html)
   ---------------------------------------------------------- */
function initCollectionFilters() {
    const filterButtons = document.querySelectorAll(".collection-filter-btn");
    const cards = document.querySelectorAll(".collection-card");
    const countLabel = document.getElementById("collectionCount");

    if (filterButtons.length === 0 || cards.length === 0) return;

    filterButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            // Update active button style
            filterButtons.forEach(function (b) {
                b.classList.remove("active-filter");
            });
            btn.classList.add("active-filter");

            const selected = btn.getAttribute("data-filter");
            let visibleCount = 0;

            cards.forEach(function (card) {
                const category = card.getAttribute("data-category");
                if (selected === "all" || category === selected) {
                    card.style.display = "flex";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            if (countLabel) {
                countLabel.textContent = "Showing " + visibleCount + " collection(s)";
            }
        });
    });
}

/* ----------------------------------------------------------
   FEATURE 3: XML Parser & Well-Formed Structure Demo (collections.html)
   ---------------------------------------------------------- */
function initXmlCatalogLoader() {
    const tableBody = document.getElementById("xmlTableBody");
    const xmlStatus = document.getElementById("xmlStatus");
    const xmlSourceBox = document.getElementById("xmlSourcePreview");
    const toggleBtn = document.getElementById("toggleXmlBtn");

    if (!tableBody || !xmlStatus) return;

    function renderXmlCatalog(xmlText, sourceLabel) {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "application/xml");
        const parseError = xmlDoc.querySelector("parsererror");

        if (parseError) {
            xmlStatus.textContent = "XML Error: Document is NOT well-formed!";
            xmlStatus.style.backgroundColor = "#fdecea";
            xmlStatus.style.color = "#a51d24";
            return;
        }

        const root = xmlDoc.documentElement;
        const items = xmlDoc.getElementsByTagName("item");

        xmlStatus.textContent =
            "Well-Formed XML Verified | Root: <" +
            root.nodeName +
            "> | Items Loaded: " +
            items.length +
            " (" +
            sourceLabel +
            ")";

        tableBody.innerHTML = "";
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const id = item.getAttribute("id");
            const category = item.getAttribute("category");
            const name = item.getElementsByTagName("name")[0].textContent;
            const season = item.getElementsByTagName("season")[0].textContent;
            const price = item.getElementsByTagName("price")[0].textContent;
            const fabric = item.getElementsByTagName("fabric")[0].textContent;
            const tip = item.getElementsByTagName("stylingTip")[0].textContent;

            const row = document.createElement("tr");
            row.innerHTML =
                "<td>" + id + "</td>" +
                "<td><strong>" + name + "</strong></td>" +
                "<td>" + category + "</td>" +
                "<td>" + season + "</td>" +
                "<td>" + fabric + "</td>" +
                "<td>Rs. " + price + "</td>" +
                "<td>" + tip + "</td>";
            tableBody.appendChild(row);
        }

        if (xmlSourceBox) {
            xmlSourceBox.textContent = xmlText.trim();
        }
    }

    fetch("data/fashion_catalog.xml")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Could not fetch XML file");
            }
            return response.text();
        })
        .then(function (xmlText) {
            renderXmlCatalog(xmlText, "Loaded from data/fashion_catalog.xml");
        })
        .catch(function () {
            // Works even when opened directly via file://
            renderXmlCatalog(FALLBACK_XML, "Loaded from fashion_catalog.xml data");
        });

    if (toggleBtn && xmlSourceBox) {
        toggleBtn.addEventListener("click", function () {
            if (xmlSourceBox.style.display === "none") {
                xmlSourceBox.style.display = "block";
                toggleBtn.textContent = "Hide Raw XML Code";
            } else {
                xmlSourceBox.style.display = "none";
                toggleBtn.textContent = "Show Raw XML Code";
            }
        });
    }
}

/* ----------------------------------------------------------
   FEATURE 4 (Bonus): Expandable Styling Tips Accordion (categories.html)
   ---------------------------------------------------------- */
function initCategoryTipsAccordion() {
    const tipHeaders = document.querySelectorAll(".tip-header");
    if (tipHeaders.length === 0) return;

    tipHeaders.forEach(function (header) {
        header.addEventListener("click", function () {
            const body = header.nextElementSibling;
            const symbol = header.querySelector(".tip-symbol");
            const isOpen = body.style.display === "block";

            body.style.display = isOpen ? "none" : "block";
            if (symbol) {
                symbol.textContent = isOpen ? "+" : "-";
            }
        });
    });
}

/* ----------------------------------------------------------
   FEATURE 5: Interactive Outfit Suggestion Generator (outfits.html)
   ---------------------------------------------------------- */
function initOutfitGenerator() {
    const generateBtn = document.getElementById("generateOutfitBtn");
    const resultContainer = document.getElementById("outfitResult");

    if (!generateBtn || !resultContainer) return;

    const outfitDatabase = {
        casual_summer: {
            title: "Breezy Pastel Linen Look",
            top: "Pastel Beige Linen Button-Down Shirt",
            bottom: "Crisp White Tailored Cotton Trousers",
            footwear: "Tan Leather Flats or White Canvas Sneakers",
            accessory: "Woven Tote Bag & Classic Sunglasses",
            colors: "Beige, Off-White, Tan",
            tip: "Roll up the sleeves slightly for an effortless daytime vibe.",
            image: "images/summer-casual.jpg"
        },
        casual_winter: {
            title: "Cozy Layered Street-Winter Look",
            top: "Cream Knit Turtleneck + Camel Trench Coat",
            bottom: "Dark Blue Slim Fit Jeans",
            footwear: "Brown Leather Ankle Boots",
            accessory: "Checked Wool Scarf & Crossbody Bag",
            colors: "Camel, Cream, Denim Blue",
            tip: "Keep the inner layer fitted when wearing an oversized trench coat.",
            image: "images/winter-cozy.jpg"
        },
        formal_all: {
            title: "Smart Corporate Blazer Pairing",
            top: "Navy Blue Tailored Blazer over White Shirt",
            bottom: "Beige Pleated Formal Trousers",
            footwear: "Polished Brown Loafers",
            accessory: "Minimal Analog Watch & Leather Belt",
            colors: "Navy Blue, Crisp White, Beige",
            tip: "Match your belt color closely with your footwear for a neat finish.",
            image: "images/office-formal.jpg"
        },
        ethnic_festive: {
            title: "Festive Peach Chanderi Ensemble",
            top: "Embroidered Peach Silk-Blend Kurta with Dupatta",
            bottom: "Ivory Straight Palazzo or Churidar",
            footwear: "Embroidered Gold Mojaris",
            accessory: "Oxidized Silver Jhumkas & Bangles",
            colors: "Pastel Peach, Gold, Ivory",
            tip: "Drape the dupatta on one shoulder to highlight the kurta embroidery.",
            image: "images/ethnic-festive.jpg"
        },
        party_evening: {
            title: "Emerald Satin Evening Statement",
            top: "Emerald Green Satin Dress / Top",
            bottom: "Coordinated Satin Drape or Tailored Skirt",
            footwear: "Strappy Metallic Heels",
            accessory: "Gold Drop Earrings & Sleek Clutch",
            colors: "Emerald Green, Champagne Gold",
            tip: "Let the rich green fabric shine by keeping accessories minimal.",
            image: "images/party-evening.jpg"
        },
        streetwear_monsoon: {
            title: "Urban Cargo Streetwear Fit",
            top: "Olive Cargo Jacket over White Graphic Tee",
            bottom: "Relaxed Fit Light-Wash Jeans",
            footwear: "Chunky White Sneakers",
            accessory: "Baseball Cap & Canvas Backpack",
            colors: "Olive Green, White, Light Denim",
            tip: "Leave the jacket unbuttoned for clean casual layering.",
            image: "images/streetwear-urban.jpg"
        }
    };

    generateBtn.addEventListener("click", function () {
        const occasion = document.getElementById("genOccasion").value;
        const season = document.getElementById("genSeason").value;
        const budget = document.getElementById("genBudget").value;

        let chosen = outfitDatabase.casual_summer;

        if (occasion === "formal") {
            chosen = outfitDatabase.formal_all;
        } else if (occasion === "ethnic") {
            chosen = outfitDatabase.ethnic_festive;
        } else if (occasion === "party") {
            chosen = outfitDatabase.party_evening;
        } else if (occasion === "streetwear") {
            chosen = outfitDatabase.streetwear_monsoon;
        } else if (season === "winter") {
            chosen = outfitDatabase.casual_winter;
        } else {
            chosen = outfitDatabase.casual_summer;
        }

        let budgetNote = "Great everyday value pick (Under Rs. 2,500).";
        if (budget === "medium") {
            budgetNote = "Balanced mid-range wardrobe choice (Rs. 2,500 - Rs. 4,000).";
        } else if (budget === "premium") {
            budgetNote = "Premium statement styling selection (Above Rs. 4,000).";
        }

        resultContainer.innerHTML =
            '<div class="outfit-result">' +
                '<img src="' + chosen.image + '" alt="' + chosen.title + '">' +
                '<div class="outfit-details">' +
                    '<span class="badge">Recommended For You</span>' +
                    '<h3>' + chosen.title + '</h3>' +
                    '<p><strong>Top / Upper:</strong> ' + chosen.top + '</p>' +
                    '<p><strong>Bottom:</strong> ' + chosen.bottom + '</p>' +
                    '<p><strong>Footwear:</strong> ' + chosen.footwear + '</p>' +
                    '<p><strong>Accessories:</strong> ' + chosen.accessory + '</p>' +
                    '<p><strong>Color Palette:</strong> ' + chosen.colors + '</p>' +
                    '<p><strong>Budget Match:</strong> ' + budgetNote + '</p>' +
                    '<p><strong>Stylist Tip:</strong> ' + chosen.tip + '</p>' +
                '</div>' +
            '</div>';
    });
}

/* ----------------------------------------------------------
   FEATURE 6: Styling Request Form Validation & DOM List (outfits.html)
   ---------------------------------------------------------- */
function initStylingRequestForm() {
    const form = document.getElementById("stylingRequestForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const phone = document.getElementById("userPhone").value.trim();
        const category = document.getElementById("prefCategory").value;
        const eventDate = document.getElementById("eventDate").value;
        const notes = document.getElementById("styleNotes").value.trim();
        const agree = document.getElementById("agreeCheck").checked;

        // Clear old errors
        document.querySelectorAll(".form-error").forEach(function (el) {
            el.textContent = "";
        });

        let isValid = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;

        if (fullName.length < 3) {
            document.getElementById("errName").textContent = "Full name must be at least 3 characters.";
            isValid = false;
        }
        if (!emailRegex.test(email)) {
            document.getElementById("errEmail").textContent = "Enter a valid email address.";
            isValid = false;
        }
        if (!phoneRegex.test(phone)) {
            document.getElementById("errPhone").textContent = "Enter a valid 10-digit phone number.";
            isValid = false;
        }
        if (category === "") {
            document.getElementById("errCategory").textContent = "Please select a styling category.";
            isValid = false;
        }
        if (eventDate === "") {
            document.getElementById("errDate").textContent = "Please choose your occasion date.";
            isValid = false;
        }
        if (notes.length < 10) {
            document.getElementById("errNotes").textContent = "Please write at least 10 characters about your outfit preference.";
            isValid = false;
        }
        if (!agree) {
            document.getElementById("errAgree").textContent = "Please confirm the consultation terms.";
            isValid = false;
        }

        if (!isValid) return;

        // Show confirmation box and add to DOM table
        const confirmationBox = document.getElementById("formConfirmation");
        confirmationBox.style.display = "block";
        confirmationBox.innerHTML =
            "<strong>Request Submitted Successfully!</strong><br>" +
            "Thank you, <strong>" + fullName + "</strong>. Our stylist has received your <strong>" +
            category + "</strong> styling request for <strong>" + eventDate + "</strong>.";

        const requestTableBody = document.getElementById("submittedRequestsBody");
        if (requestTableBody) {
            const newRow = document.createElement("tr");
            newRow.innerHTML =
                "<td>" + fullName + "</td>" +
                "<td>" + category + "</td>" +
                "<td>" + eventDate + "</td>" +
                "<td>" + notes + "</td>";
            requestTableBody.appendChild(newRow);
        }

        form.reset();
    });
}

/* ----------------------------------------------------------
   FEATURE 7: Image Gallery Filter, Lightbox & Save Look (gallery.html)
   ---------------------------------------------------------- */
function initGalleryFeatures() {
    const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");
    const galleryCards = document.querySelectorAll(".gallery-card");
    const modal = document.getElementById("lightboxModal");
    const modalImg = document.getElementById("modalImg");
    const modalCaption = document.getElementById("modalCaption");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const saveBtns = document.querySelectorAll(".save-btn");
    const savedCountEl = document.getElementById("savedCount");
    const savedListEl = document.getElementById("savedLooksList");

    if (galleryCards.length === 0) return;

    // 1. Category Filter
    galleryFilterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            galleryFilterBtns.forEach(function (b) {
                b.classList.remove("active-filter");
            });
            btn.classList.add("active-filter");

            const filter = btn.getAttribute("data-filter");
            galleryCards.forEach(function (card) {
                const cat = card.getAttribute("data-category");
                card.style.display = (filter === "all" || cat === filter) ? "block" : "none";
            });
        });
    });

    // 2. Lightbox Preview
    if (modal && modalImg && modalCaption) {
        galleryCards.forEach(function (card) {
            const img = card.querySelector("img");
            const caption = card.querySelector("figcaption");
            const viewBtn = card.querySelector(".view-btn");

            function openPreview() {
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                modalCaption.textContent = caption.textContent;
                modal.style.display = "flex";
            }

            img.addEventListener("click", openPreview);
            if (viewBtn) {
                viewBtn.addEventListener("click", openPreview);
            }
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener("click", function () {
                modal.style.display = "none";
            });
        }

        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    // 3. Save Look / Wishlist DOM Counter
    const savedItems = [];

    function updateSavedDisplay() {
        if (savedCountEl) {
            savedCountEl.textContent = savedItems.length;
        }
        if (savedListEl) {
            if (savedItems.length === 0) {
                savedListEl.innerHTML = "<li>No looks saved yet. Click 'Save Look' on any photo!</li>";
            } else {
                savedListEl.innerHTML = "";
                savedItems.forEach(function (title) {
                    const li = document.createElement("li");
                    li.textContent = title;
                    savedListEl.appendChild(li);
                });
            }
        }
    }

    saveBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const title = btn.getAttribute("data-look");
            const index = savedItems.indexOf(title);

            if (index === -1) {
                savedItems.push(title);
                btn.classList.add("saved");
                btn.textContent = "Saved!";
            } else {
                savedItems.splice(index, 1);
                btn.classList.remove("saved");
                btn.textContent = "Save Look";
            }
            updateSavedDisplay();
        });
    });
}
