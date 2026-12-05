// Crop photos come from Wikipedia (free, no key). Most crops use their own name as the page title.
// Only the crops whose dataset name differs from the Wikipedia page title are listed here.
const WIKI_TITLE = {
    "Arcanut (Processed)": "Areca nut", "Arhar/Tur": "Pigeon pea", "Bajra": "Pearl millet",
    "Brinjal": "Eggplant", "Cashewnut Processed": "Cashew", "Cashewnut Raw": "Cashew",
    "Castor seed": "Castor oil plant", "Cond-spcs other": "Spice", "Cotton(lint)": "Cotton",
    "Cowpea(Lobia)": "Cowpea", "Dry chillies": "Chili pepper", "Dry ginger": "Ginger",
    "Gram": "Chickpea", "Guar seed": "Guar", "Horse-gram": "Macrotyloma uniflorum",
    "Jack Fruit": "Jackfruit", "Jowar": "Sorghum", "Jute & mesta": "Jute", "Khesari": "Lathyrus sativus",
    "Linseed": "Flax", "Masoor": "Lentil", "Mesta": "Kenaf", "Moong(Green Gram)": "Mung bean",
    "Moth": "Vigna aconitifolia", "Niger seed": "Guizotia abyssinica", "Ragi": "Finger millet",
    "Rajmash Kholar": "Kidney bean", "Rapeseed &Mustard": "Mustard plant", "Samai": "Little millet",
    "Sannhamp": "Crotalaria juncea", "Sesamum": "Sesame", "Small millets": "Millet",
    "Soyabean": "Soybean", "Tapioca": "Cassava", "Urad": "Vigna mungo"
};

const photos = {};   // remembers photos already downloaded

async function cropPhoto(name) {
    if (photos[name]) return photos[name];
    try {
        const title = encodeURIComponent(WIKI_TITLE[name] || name);
        const page = await api("https://en.wikipedia.org/api/rest_v1/page/summary/" + title);
        photos[name] = page.thumbnail ? page.thumbnail.source : "/static/hero.jpg";
    } catch (error) {
        photos[name] = "/static/hero.jpg";
    }
    return photos[name];
}

// Fill every <img data-crop="Rice"> on the page with its photo
function loadCropPhotos() {
    document.querySelectorAll("img[data-crop]").forEach(async img => {
        img.src = await cropPhoto(img.dataset.crop);
    });
}
