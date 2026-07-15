/* =========================================================
   MAMMA MIA RISTORANTE
   SCRIPT.JS
========================================================= */

"use strict";


/* =========================================================
   DONNÉES DE LA CARTE
========================================================= */

const menuData = {
    pates: {
        label: "PASTA FRESCA",
        title: "Des pâtes fraîches au choix",
        description:
            "Choisissez votre forme de pâtes, puis accompagnez-la de l’une de nos sauces faites maison.",
        image: "images/spaghetti-alle-vongole.jpg",

        heading: "Menu pâtes",
        subtitle:
            "Pâtes fraîches et sauces préparées maison.",

        formulas: [
            {
                label: "FORMULE DU MIDI",
                title: "Menu pâtes — Midi",
                price: "18 €",
                details: [
                    "Plateau de charcuterie",
                    "Plat de pâtes au choix",
                    "Boisson",
                    "Café"
                ]
            },
            {
                label: "FORMULE DU SOIR",
                title: "Menu pâtes — Soir",
                price: "21 €",
                details: [
                    "Plateau de charcuterie",
                    "Plat de pâtes au choix",
                    "Boisson",
                    "Café",
                    "Disponible le midi le week-end et les jours fériés"
                ]
            }
        ],

        pastaTypes: [
            "Orecchiette",
            "Paccheri",
            "Gnocchi",
            "Spaghetti",
            "Tagliatelle",
            "Trofie"
        ],

        sections: [
            {
                title: "Nos sauces faites maison",
                items: [
                    {
                        name: "Carbonara",
                        description:
                            "Guanciale, œuf et pecorino."
                    },
                    {
                        name: "Gorgonzola",
                        description:
                            "Gorgonzola, parmesan, pancetta et champignons."
                    },
                    {
                        name: "Cacio e Pepe",
                        description:
                            "Pecorino et poivre."
                    },
                    {
                        name: "Quatre fromages",
                        description:
                            "Gorgonzola, parmesan, mélange de fromages et crème."
                    },
                    {
                        name: "Arrabbiata",
                        description:
                            "Saucisse épicée, tomate et parmesan."
                    },
                    {
                        name: "Amatriciana",
                        description:
                            "Guanciale, tomate et parmesan."
                    },
                    {
                        name: "Caprese",
                        description:
                            "Tomate, burrata et parmesan."
                    },
                    {
                        name: "Aubergine & tomate",
                        description:
                            "Aubergine, tomate, parmesan et ail."
                    },
                    {
                        name: "Courgette & tomate",
                        description:
                            "Courgette, tomate, parmesan et ail."
                    },
                    {
                        name: "Bolognaise",
                        description:
                            "Viande de bœuf hachée, tomate, parmesan, ail, carottes, céleri, oignons et vin rouge."
                    },
                    {
                        name: "Speck & tomate",
                        description:
                            "Speck, tomate et parmesan."
                    },
                    {
                        name: "Speck & crème",
                        description:
                            "Speck, crème et parmesan."
                    },
                    {
                        name: "Champignons & crème",
                        description:
                            "Champignons, crème et parmesan."
                    },
                    {
                        name: "Pesto",
                        description:
                            "Basilic, ail, parmesan, pignons de pin et huile d’olive.",
                        badge: "VÉGÉTARIEN"
                    },
                    {
                        name: "Jambon & crème",
                        description:
                            "Jambon, crème et parmesan."
                    },
                    {
                        name: "Saumon",
                        description:
                            "Saumon et crème."
                    },
                    {
                        name: "Puttanesca",
                        description:
                            "Câpres, anchois, olives noires, ail et sauce tomate."
                    }
                ]
            }
        ]
    },


    salades: {
        label: "FRESCHEZZA",
        title: "Des salades généreuses",
        description:
            "Des recettes fraîches composées de légumes, fromages italiens, charcuteries et produits savoureux.",
        image: "images/charcuterie1.jpg",

        heading: "Nos salades",
        subtitle:
            "Des assiettes fraîches, complètes et gourmandes.",

        sections: [
            {
                title: "Nos salades",
                items: [
                    {
                        name: "Torino",
                        description:
                            "Salade verte, tomates, jambon blanc et champignons.",
                        price: "18 €"
                    },
                    {
                        name: "Venezia",
                        description:
                            "Salade verte, tomates, saumon et olives.",
                        price: "18 €"
                    },
                    {
                        name: "Vesuvio",
                        description:
                            "Salade verte, tomates, gorgonzola, noix de pécan et olives.",
                        price: "18 €"
                    },
                    {
                        name: "Caprese",
                        description:
                            "Salade verte, tomates, burratina nature et pesto.",
                        price: "17 €",
                        badge: "VÉGÉTARIEN"
                    },
                    {
                        name: "Mamma Mia",
                        description:
                            "Salade verte, cœur d’artichauts, tomates séchées, courgettes et aubergines grillées, burratina nature.",
                        price: "22 €",
                        badge: "SIGNATURE"
                    }
                ]
            }
        ]
    },


    specialites: {
        label: "LE SPECIALITÀ",
        title: "Les spécialités de la maison",
        description:
            "Des recettes généreuses qui mettent à l’honneur les pâtes, la truffe, les produits de la mer et les saveurs italiennes.",
        image: "images/spaghetti-alle-vongole.jpg",

        heading: "Truffe & spécialités maison",
        subtitle:
            "Les plats emblématiques préparés par le chef.",

        sections: [
            {
                title: "La truffe dans tous ses états",
                note: "Servie avec un plateau de charcuterie.",
                items: [
                    {
                        name: "Ravioli aux truffes",
                        description:
                            "Ravioli à la truffe accompagnés d’un plateau de charcuterie.",
                        price: "26 €",
                        badge: "TRUFFE"
                    },
                    {
                        name: "Tagliatelles aux truffes",
                        description:
                            "Tagliatelles fraîches à la truffe accompagnées d’un plateau de charcuterie.",
                        price: "21 €",
                        badge: "TRUFFE"
                    }
                ]
            },
            {
                title: "Nos spécialités maison",
                note: "Servies avec un plateau de charcuterie.",
                items: [
                    {
                        name: "Spaghettis au poulpe frais",
                        description:
                            "Déglacés au vin blanc, persillade et citron.",
                        price: "26 €"
                    },
                    {
                        name: "Spaghettis au poulpe frais pimenté",
                        description:
                            "Déglacés au vin rouge, persillade et piment.",
                        price: "26 €",
                        badge: "PIMENTÉ"
                    },
                    {
                        name: "Ravioli ricotta et épinards",
                        description:
                            "Ravioli ricotta et épinards, sauce rose.",
                        price: "23 €",
                        badge: "VÉGÉTARIEN"
                    },
                    {
                        name: "Lasagnes maison",
                        description:
                            "Lasagnes faites maison, accompagnées de salade verte.",
                        price: "20 €"
                    },
                    {
                        name: "Ravioli citron, ricotta di bufala",
                        description:
                            "Ravioli au citron et ricotta di bufala.",
                        price: "23 €",
                        badge: "VÉGÉTARIEN"
                    }
                ]
            }
        ]
    },


    viandes: {
        label: "CARNE",
        title: "Les viandes de la maison",
        description:
            "Des viandes sélectionnées et cuisinées dans la tradition italienne, accompagnées selon vos envies.",
        image: "images/charcuterie2.jpg",

        heading: "Nos viandes",
        subtitle:
            "Les viandes sont servies avec un plateau de charcuterie.",

        sections: [
            {
                title: "Nos viandes",
                note:
                    "Accompagnement selon le plat : spaghettis bolognaise, beurre ou salade verte.",
                items: [
                    {
                        name: "T-Bone de bœuf Angus",
                        description:
                            "Bœuf d’origine Irlande, accompagné de spaghettis bolognaise, beurre ou salade verte.",
                        price: "35 €"
                    },
                    {
                        name: "Scaloppina aux champignons",
                        description:
                            "Veau origine France, accompagné de spaghettis bolognaise, beurre ou salade verte.",
                        price: "24 €"
                    },
                    {
                        name: "Scaloppina au citron",
                        description:
                            "Veau origine France, accompagné de spaghettis bolognaise, beurre ou salade verte.",
                        price: "23 €"
                    },
                    {
                        name: "Milanaise",
                        description:
                            "Veau origine France, accompagné de spaghettis bolognaise, beurre ou salade verte.",
                        price: "26 €"
                    },
                    {
                        name: "Carpaccio de bresaola",
                        description:
                            "Bresaola d’origine Italie, accompagnée d’une burratina nature, truffée ou fumée et de salade verte.",
                        price: "24 €"
                    },
                    {
                        name: "Carpaccio de bœuf",
                        description:
                            "Bœuf origine France, accompagné d’une burratina nature, truffée ou fumée et de salade verte.",
                        price: "20 €"
                    }
                ]
            }
        ]
    },


    degustation: {
        label: "DA CONDIVIDERE",
        title: "Les plateaux à partager",
        description:
            "Charcuteries italiennes, fromages affinés, burratina et parmesan à partager autour de la table.",
        image: "images/charcuterie2.jpg",

        heading: "Nos plateaux dégustation",
        subtitle:
            "Une sélection de produits italiens à partager.",

        sections: [
            {
                title: "Charcuteries & fromages",
                items: [
                    {
                        name: "Charcuteries italiennes",
                        description:
                            "Jambon blanc, bresaola, mortadelle, salami ungherese et Milano, saucisse piquante.",
                        price: "23 €"
                    },
                    {
                        name: "Charcuterie et fromages italiens",
                        description:
                            "Jambon blanc, bresaola, mortadelle à la pistache, salami et assortiment de fromages.",
                        price: "27 €",
                        badge: "À PARTAGER"
                    },
                    {
                        name: "Fromages italiens",
                        description:
                            "Burratina au choix, pecorino toscano, gorgonzola, caciotta et parmigiano, accompagnés de salade.",
                        price: "25 €"
                    },
                    {
                        name: "Burratina",
                        description:
                            "Nature, fumée ou truffée, accompagnée de salade.",
                        price: "24 €"
                    },
                    {
                        name: "Dégustation de parmesan",
                        description:
                            "Parmesan affiné 12 mois, 24 mois et 36 mois.",
                        price: "16 €"
                    }
                ]
            }
        ]
    },


    desserts: {
        label: "DOLCE VITA",
        title: "Une note sucrée",
        description:
            "Terminez votre repas avec les desserts italiens et les créations gourmandes de Mamma Mia.",
        image: "images/vin.jpg",

        heading: "Nos desserts",
        subtitle:
            "Des desserts gourmands inspirés de l’Italie.",

        sections: [
            {
                title: "Nos desserts",
                items: [
                    {
                        name: "Tiramisu de mon enfance",
                        description:
                            "Le dessert emblématique de Mamma Mia.",
                        price: "9 €",
                        badge: "SIGNATURE"
                    },
                    {
                        name: "Mousse au chocolat",
                        description:
                            "Une mousse au chocolat gourmande et généreuse.",
                        price: "8 €"
                    },
                    {
                        name: "Panna cotta",
                        description:
                            "La douceur italienne dans sa version classique.",
                        price: "7 €"
                    },
                    {
                        name: "Baba napolitain",
                        description:
                            "Une spécialité napolitaine moelleuse et parfumée.",
                        price: "9,50 €"
                    },
                    {
                        name: "Bunet piémontais",
                        description:
                            "Dessert traditionnel du Piémont.",
                        price: "5 €"
                    },
                    {
                        name: "Affogato al caffè",
                        description:
                            "Glace italienne servie avec un café chaud.",
                        price: "9,50 €"
                    },
                    {
                        name: "Glace GROM",
                        description:
                            "Glace italienne GROM.",
                        price: "6 €"
                    }
                ]
            }
        ]
    },


    enfants: {
        label: "PICCOLI ITALIANI",
        title: "Les menus des petits",
        description:
            "Deux formules pensées pour les enfants jusqu’à 10 ans.",
        image: "images/spaghetti-alle-vongole.jpg",

        heading: "Menus enfants",
        subtitle:
            "Formules réservées aux enfants jusqu’à 10 ans.",

        formulas: [
            {
                label: "JUSQU’À 10 ANS",
                title: "Menu bambino",
                price: "14 €",
                details: [
                    "Plat de pâtes",
                    "Boisson",
                    "Glace vanille ou chocolat"
                ]
            },
            {
                label: "JUSQU’À 10 ANS",
                title: "Menu bambino complet",
                price: "16 €",
                details: [
                    "Charcuterie",
                    "Plat de pâtes",
                    "Boisson",
                    "Glace vanille ou chocolat"
                ]
            }
        ],

        sections: []
    },


    boissons: {
        label: "CAFFÈ",
        title: "Les boissons chaudes",
        description:
            "Café italien, cappuccino, latte macchiato et infusions pour terminer votre repas.",
        image: "images/vin.jpg",

        heading: "Nos boissons chaudes",
        subtitle:
            "Les boissons chaudes de Mamma Mia.",

        sections: [
            {
                title: "Cafés & boissons chaudes",
                items: [
                    {
                        name: "Café",
                        description: "",
                        price: "1,90 €"
                    },
                    {
                        name: "Décaféiné",
                        description: "",
                        price: "1,90 €"
                    },
                    {
                        name: "Café allongé",
                        description: "",
                        price: "2,20 €"
                    },
                    {
                        name: "Café allongé noisette",
                        description: "",
                        price: "2,50 €"
                    },
                    {
                        name: "Noisette",
                        description: "",
                        price: "2 €"
                    },
                    {
                        name: "Latte macchiato",
                        description: "",
                        price: "4 €"
                    },
                    {
                        name: "Cappuccino",
                        description: "",
                        price: "5 €"
                    },
                    {
                        name: "Thé et infusion bio",
                        description: "",
                        price: "3 €"
                    }
                ]
            }
        ]
    }
};


/* =========================================================
   SÉLECTION DES ÉLÉMENTS
========================================================= */

const body = document.body;
const header = document.querySelector(".site-header");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
const navigationLinks = document.querySelectorAll(".nav-links a");

const menuTabs = document.querySelectorAll(".menu-tab");
const menuPanel = document.getElementById("menuPanel");

const menuFeatureImage =
    document.getElementById("menuFeatureImage");

const menuFeatureLabel =
    document.getElementById("menuFeatureLabel");

const menuFeatureTitle =
    document.getElementById("menuFeatureTitle");

const menuFeatureText =
    document.getElementById("menuFeatureText");

const signatureLinks =
    document.querySelectorAll("[data-menu-target]");

const galleryItems =
    [...document.querySelectorAll(".gallery-item")];

const lightbox = document.getElementById("lightbox");
const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxCaption =
    document.getElementById("lightboxCaption");

const lightboxClose =
    document.querySelector(".lightbox-close");

const lightboxPrevious =
    document.querySelector(".lightbox-prev");

const lightboxNext =
    document.querySelector(".lightbox-next");

const reservationForm =
    document.querySelector(".reservation-form");

const reservationDate =
    document.querySelector('input[name="date"]');

const toast = document.getElementById("toast");
const toastText = toast.querySelector("span");

const backToTop =
    document.getElementById("backToTop");

const cursorGlow =
    document.querySelector(".cursor-glow");

let activeGalleryIndex = 0;
let toastTimeout;


/* =========================================================
   OUTILS
========================================================= */

function escapeHTML(value = "") {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


function showToast(message) {
    window.clearTimeout(toastTimeout);

    toastText.textContent = message;
    toast.classList.add("visible");

    toastTimeout = window.setTimeout(() => {
        toast.classList.remove("visible");
    }, 3200);
}


function setPageScrollLocked(locked) {
    body.classList.toggle("no-scroll", locked);
}


/* =========================================================
   CRÉATION DU MENU
========================================================= */

function createFormulaCard(formula) {
    const details = formula.details
        .map((detail) => {
            return `<li>${escapeHTML(detail)}</li>`;
        })
        .join("");

    return `
        <article class="formula-card">
            <span>${escapeHTML(formula.label)}</span>

            <strong>${escapeHTML(formula.price)}</strong>

            <h5>${escapeHTML(formula.title)}</h5>

            <ul>
                ${details}
            </ul>
        </article>
    `;
}


function createMenuItem(item) {
    const description = item.description
        ? `<p>${escapeHTML(item.description)}</p>`
        : "";

    const price = item.price
        ? `
            <span class="menu-item-price">
                ${escapeHTML(item.price)}
            </span>
        `
        : "";

    const badge = item.badge
        ? `
            <span class="menu-item-badge">
                ${escapeHTML(item.badge)}
            </span>
        `
        : "";

    return `
        <article class="menu-item">
            <div>
                <h5>
                    ${escapeHTML(item.name)}
                    ${badge}
                </h5>

                ${description}
            </div>

            ${price}
        </article>
    `;
}


function createMenuSection(section) {
    const note = section.note
        ? `<p class="menu-section-note">${escapeHTML(section.note)}</p>`
        : "";

    const items = section.items
        .map(createMenuItem)
        .join("");

    return `
        <section class="menu-section-block">
            <h4>${escapeHTML(section.title)}</h4>

            ${note}

            <div class="menu-items">
                ${items}
            </div>
        </section>
    `;
}


function renderMenu(categoryName) {
    const category = menuData[categoryName];

    if (!category) {
        console.error(
            `La catégorie "${categoryName}" n’existe pas.`
        );

        return;
    }

    menuPanel.classList.remove("active");

    window.setTimeout(() => {
        const formulas = category.formulas?.length
            ? `
                <section class="menu-section-block">
                    <h4>Nos formules</h4>

                    <div class="formula-grid">
                        ${category.formulas
                            .map(createFormulaCard)
                            .join("")}
                    </div>
                </section>
            `
            : "";

        const pastaTypes = category.pastaTypes?.length
            ? `
                <section class="menu-section-block">
                    <h4>Nos pâtes fraîches</h4>

                    <div class="pasta-types">
                        ${category.pastaTypes
                            .map((pasta) => {
                                return `
                                    <span>
                                        ${escapeHTML(pasta)}
                                    </span>
                                `;
                            })
                            .join("")}
                    </div>
                </section>
            `
            : "";

        const sections = category.sections
            .map(createMenuSection)
            .join("");

        menuPanel.innerHTML = `
            <header class="menu-category-title">
                <div>
                    <h3>${escapeHTML(category.heading)}</h3>

                    <p>${escapeHTML(category.subtitle)}</p>
                </div>
            </header>

            ${formulas}
            ${pastaTypes}
            ${sections}
        `;

        menuPanel.classList.add("active");
    }, 180);

    updateMenuFeature(category);
}


function updateMenuFeature(category) {
    menuFeatureImage.style.opacity = "0";

    window.setTimeout(() => {
        menuFeatureImage.src = category.image;
        menuFeatureImage.alt = category.title;

        menuFeatureLabel.textContent = category.label;
        menuFeatureTitle.textContent = category.title;
        menuFeatureText.textContent = category.description;

        menuFeatureImage.style.opacity = "1";
    }, 220);
}


function activateMenuCategory(categoryName, scrollToMenu = false) {
    menuTabs.forEach((tab) => {
        const isActive =
            tab.dataset.category === categoryName;

        tab.classList.toggle("active", isActive);

        tab.setAttribute(
            "aria-selected",
            String(isActive)
        );
    });

    renderMenu(categoryName);

    if (scrollToMenu) {
        document.getElementById("carte").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


/* =========================================================
   ÉVÉNEMENTS DES ONGLETS
========================================================= */

menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        activateMenuCategory(
            tab.dataset.category,
            false
        );
    });
});


signatureLinks.forEach((button) => {
    button.addEventListener("click", () => {
        const targetCategory =
            button.dataset.menuTarget;

        activateMenuCategory(
            targetCategory,
            true
        );
    });
});


/* =========================================================
   NAVIGATION MOBILE
========================================================= */

function closeMobileNavigation() {
    menuToggle.classList.remove("active");
    navigation.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    setPageScrollLocked(false);
}


menuToggle.addEventListener("click", () => {
    const isOpened =
        menuToggle.classList.toggle("active");

    navigation.classList.toggle(
        "active",
        isOpened
    );

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpened)
    );

    setPageScrollLocked(isOpened);
});


navigationLinks.forEach((link) => {
    link.addEventListener(
        "click",
        closeMobileNavigation
    );
});


document.addEventListener("click", (event) => {
    const navigationIsOpen =
        navigation.classList.contains("active");

    if (!navigationIsOpen) {
        return;
    }

    const clickedInsideNavigation =
        navigation.contains(event.target);

    const clickedMenuButton =
        menuToggle.contains(event.target);

    if (
        !clickedInsideNavigation &&
        !clickedMenuButton
    ) {
        closeMobileNavigation();
    }
});


/* =========================================================
   NAVBAR AU DÉFILEMENT
========================================================= */

function handleScroll() {
    const scrollPosition = window.scrollY;

    header.classList.toggle(
        "scrolled",
        scrollPosition > 45
    );

    backToTop.classList.toggle(
        "visible",
        scrollPosition > 700
    );
}


window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);

handleScroll();


/* =========================================================
   ANIMATIONS D’APPARITION
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px"
    }
);


revealElements.forEach((element, index) => {
    element.style.transitionDelay =
        `${Math.min(index % 4, 3) * 70}ms`;

    revealObserver.observe(element);
});


/* =========================================================
   GALERIE PLEIN ÉCRAN
========================================================= */

function updateLightbox(index) {
    const selectedItem = galleryItems[index];

    if (!selectedItem) {
        return;
    }

    activeGalleryIndex = index;

    lightboxImage.src =
        selectedItem.dataset.image;

    lightboxImage.alt =
        selectedItem.dataset.caption ||
        "Photo du restaurant Mamma Mia";

    lightboxCaption.textContent =
        selectedItem.dataset.caption || "";
}


function openLightbox(index) {
    updateLightbox(index);

    lightbox.classList.add("visible");
    setPageScrollLocked(true);
}


function closeLightbox() {
    lightbox.classList.remove("visible");
    setPageScrollLocked(false);
}


function showPreviousImage() {
    const previousIndex =
        activeGalleryIndex === 0
            ? galleryItems.length - 1
            : activeGalleryIndex - 1;

    updateLightbox(previousIndex);
}


function showNextImage() {
    const nextIndex =
        activeGalleryIndex ===
        galleryItems.length - 1
            ? 0
            : activeGalleryIndex + 1;

    updateLightbox(nextIndex);
}


galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        openLightbox(index);
    });
});


lightboxClose.addEventListener(
    "click",
    closeLightbox
);


lightboxPrevious.addEventListener(
    "click",
    showPreviousImage
);


lightboxNext.addEventListener(
    "click",
    showNextImage
);


lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});


/* =========================================================
   FORMULAIRE DE RÉSERVATION
========================================================= */

function setMinimumReservationDate() {
    if (!reservationDate) {
        return;
    }

    const today = new Date();

    const year = today.getFullYear();
    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    reservationDate.min =
        `${year}-${month}-${day}`;
}


setMinimumReservationDate();


reservationForm.addEventListener(
    "submit",
    (event) => {
        event.preventDefault();

        const submitButton =
            reservationForm.querySelector(
                ".form-submit"
            );

        const originalButtonContent =
            submitButton.innerHTML;

        submitButton.disabled = true;

        submitButton.innerHTML = `
            <i class="fa-solid fa-circle-notch fa-spin"></i>
            Envoi en cours...
        `;

        window.setTimeout(() => {
            submitButton.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Demande préparée
            `;

            showToast(
                "Démonstration réussie : le formulaire fonctionne. Il devra être connecté à l’adresse du restaurant avant la mise en ligne."
            );

            reservationForm.reset();
            setMinimumReservationDate();

            window.setTimeout(() => {
                submitButton.disabled = false;
                submitButton.innerHTML =
                    originalButtonContent;
            }, 2400);
        }, 900);
    }
);


/* =========================================================
   RETOUR EN HAUT
========================================================= */

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =========================================================
   LUEUR QUI SUIT LA SOURIS
========================================================= */

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let glowX = mouseX;
let glowY = mouseY;


window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
});


function animateCursorGlow() {
    glowX += (mouseX - glowX) * 0.09;
    glowY += (mouseY - glowY) * 0.09;

    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;

    window.requestAnimationFrame(
        animateCursorGlow
    );
}


if (
    window.matchMedia(
        "(pointer: fine)"
    ).matches
) {
    animateCursorGlow();
} else {
    cursorGlow.style.display = "none";
}


/* =========================================================
   PARALLAXE DISCRÈTE DU HERO
========================================================= */

const heroContent =
    document.querySelector(".hero-content");

const heroBackgroundImage =
    document.querySelector(
        ".hero-background img"
    );


window.addEventListener(
    "scroll",
    () => {
        const scrollPosition = window.scrollY;

        if (
            scrollPosition >
            window.innerHeight
        ) {
            return;
        }

        if (heroContent) {
            heroContent.style.transform =
                `translateY(${scrollPosition * 0.08}px)`;
        }

        if (heroBackgroundImage) {
            heroBackgroundImage.style.objectPosition =
                `center calc(58% + ${scrollPosition * 0.015}px)`;
        }
    },
    { passive: true }
);


/* =========================================================
   RACCOURCIS CLAVIER
========================================================= */

window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLightbox();
        closeMobileNavigation();
    }

    if (
        !lightbox.classList.contains("visible")
    ) {
        return;
    }

    if (event.key === "ArrowLeft") {
        showPreviousImage();
    }

    if (event.key === "ArrowRight") {
        showNextImage();
    }
});


/* =========================================================
   INITIALISATION
========================================================= */

renderMenu("pates");