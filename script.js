
const images = [
    {
        title: "Mountain Escape",
        category: "nature",
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },
    {
        title: "Green Forest",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },
    {
        title: "Ocean Waves",
        category: "nature",
        url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900"
    },
    {
        title: "Modern Architecture",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "City Building",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"
    },
    {
        title: "Urban Design",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "Beautiful Streets",
        category: "travel",
        url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900"
    },
    {
        title: "Desert Journey",
        category: "travel",
        url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"
    },
    {
        title: "Coastal Escape",
        category: "travel",
        url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900"
    }
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const caption = document.getElementById("image-caption");

let currentImages = [...images];
let currentIndex = 0;

function displayImages(items) {
    currentImages = items;
    gallery.innerHTML = "";

    items.forEach((image, index) => {
        const item = document.createElement("div");
        item.className = "gallery-item";

        item.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">
            <div class="overlay">
                <h3>${image.title}</h3>
            </div>
        `;

        item.addEventListener("click", () => openLightbox(index));
        gallery.appendChild(item);
    });
}

function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("show");
}

function updateLightbox() {
    const image = currentImages[currentIndex];
    lightboxImage.src = image.url;
    lightboxImage.alt = image.title;
    caption.textContent = image.title;
}

function closeLightbox() {
    lightbox.classList.remove("show");
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateLightbox();
}

function prevImage() {
    currentIndex =
        (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateLightbox();
}

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".filter.active").classList.remove("active");
        button.classList.add("active");

        const category = button.dataset.category;

        const filteredImages = category === "all"
            ? images
            : images.filter(image => image.category === category);

        displayImages(filteredImages);
    });
});

document.getElementById("close").addEventListener("click", closeLightbox);
document.getElementById("next").addEventListener("click", nextImage);
document.getElementById("prev").addEventListener("click", prevImage);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") prevImage();
});

displayImages(images);
