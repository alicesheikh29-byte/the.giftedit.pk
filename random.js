const collections = {

    boxes: {
        smallTitle: "PRETTY LITTLE DETAILS",
        title: "Gift Boxes",
        description: "Cute and thoughtful gift boxes made for special moments.",
        images: [
            ["My Box", "my box"],
            ["Pink Box", "pink box"],
            ["Mix Box", "mix box"],
            ["Purple Box", "purple box"],
            ["Red box" , "red box"],
            ["Purple box 2" , " purple 2"],
            ["Transparent Box" , "transparent"],
            ["Blue Box" , "blue"]
            
        ]
    },


    baskets: {
        smallTitle: "SWEET LITTLE SURPRISES",
        title: "Gift Baskets",
        description: "Beautifully arranged baskets filled with thoughtful gifts.",
        images: [
        
            ["Random  Basket", "random basket"],
            ["Chocolate Basket", "chocolate basket"],
            ["pink basket", "pink basket"],
            ["Purple Basket", "purple basket"],
             ["Snacks Basket", "snacks basket"]
        ]
    },


    bouquets: {
        smallTitle: "FLOWERS & FEELINGS",
        title: "Gift Bouquets",
        description: "Pretty bouquets made to make someone's day extra special.",
        images: [
            ["Blue Bouquet", "blue bouquet"],
            ["My Bouquet", "my bouquet"],
            ["Purple Bouquet", "purple"],
            ["Kitkat Bouquet" , "kitkat"],
            ["Simple bouquet " ,"img3"],
            ["Pink bouquet" , "jewlery"]
        ]
    },


    jewelry: {
        smallTitle: "PRETTY LITTLE PIECES",
        title: "Jewelry",
        description: "Delicate jewelry pieces perfect for gifting.",
        images: [
            ["Pink Set", "pink set"],
            ["Pookie Earrings", "pookie earing"],
            ["Pookie Necklace", "pookie necklace"],
            ["Heart Necklace", "heart necklace"],
            ["Rose Necklace", "rose necklace"],
            ["Purple Tulip Bracelet", "purple tulip bracelet"],
            ["Tulip Bracelet", "tulip bracelet"],
            ["Tulip Set", "tulip set"],
            ["Ring Set", "ring set"]
        ]
    },


    glassware: {
        smallTitle: "EVERYDAY LITTLE LUXURIES",
        title: "Glassware",
        description: "Pretty glass gifts made for everyday moments.",
        images: [
            ["Simple Glass", "simple glass"],
            ["White Glass", "white glass"],
            ["Purple Glass", "purple glass"]
        ]
    },


    packs: {
        smallTitle: "READY TO GIFT",
        title: "Gift Packs",
        description: "Cute ready-to-gift packs made with thoughtful little surprises.",
        images: [
            ["Gift Pack 1", "bandle"],
            ["Gift Pack 2", "packss"],
            ["Gift Pack 3", "simple"],
            ["Gift Pack 4", "gift pack 4"]
        ]
    }

};


/* IMAGE LOADER */

function loadImage(image, fileName) {

    const extensions = [
        ".jpeg",
        ".jpg",
        ".jfif",
        ".png",
        ".webp"
    ];

    let currentExtension = 0;

    function tryImage() {

        if (currentExtension >= extensions.length) {
            image.style.display = "none";
            return;
        }

        image.src = fileName + extensions[currentExtension];

        currentExtension++;

        image.onerror = function () {
            tryImage();
        };
    }

    tryImage();
}


/* COLLECTION PREVIEW IMAGES */

const previewImages = document.querySelectorAll(".preview-image");

previewImages.forEach(function(image) {

    const fileName = image.getAttribute("data-image");

    loadImage(image, fileName);

});


/* COLLECTION PAGE */

const mainPage = document.getElementById("mainPage");

const collectionPage =
    document.getElementById("collectionPage");

const gallery =
    document.getElementById("gallery");

const collectionTitle =
    document.getElementById("collectionTitle");

const collectionSmallTitle =
    document.getElementById("collectionSmallTitle");

const collectionDescription =
    document.getElementById("collectionDescription");

const backButton =
    document.getElementById("backButton");

const viewButtons =
    document.querySelectorAll(".view-button");


/* VIEW BUTTONS */

viewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category =
            button.getAttribute("data-category");

        openCollection(category);

    });

});


/* OPEN COLLECTION */

function openCollection(category) {

    const collection = collections[category];

    if (!collection) {
        return;
    }

    mainPage.style.display = "none";

    collectionPage.style.display = "block";

    collectionSmallTitle.textContent =
        collection.smallTitle;

    collectionTitle.textContent =
        collection.title;

    collectionDescription.textContent =
        collection.description;

    gallery.innerHTML = "";


    collection.images.forEach(function(item) {

        const title = item[0];

        const fileName = item[1];


        const card =
            document.createElement("div");

        card.className = "gallery-item";


        const image =
            document.createElement("img");

        image.className = "gallery-image";

        image.alt = title;


        const imageTitle =
            document.createElement("div");

        imageTitle.className = "gallery-title";

        imageTitle.textContent = title;


        card.appendChild(image);

        card.appendChild(imageTitle);

        gallery.appendChild(card);


        loadImage(image, fileName);

    });


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* BACK BUTTON */

backButton.addEventListener("click", function() {

    collectionPage.style.display = "none";

    mainPage.style.display = "block";

    document
        .getElementById("collections")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* NAVBAR */

const navLinks =
    document.querySelectorAll(".nav-link");


navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        if (collectionPage.style.display === "block") {

            event.preventDefault();

            collectionPage.style.display = "none";

            mainPage.style.display = "block";

            const target =
                link.getAttribute("href");

            const section =
                document.querySelector(target);

            if (section) {

                section.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


/* PAGE LOAD */

window.addEventListener("load", function() {

    mainPage.style.display = "block";

    collectionPage.style.display = "none";

});