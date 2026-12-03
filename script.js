
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    doc,
    getDoc,
    getDocs,
    addDoc,
    setDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// ======================================
// 1. FIREBASE
// ======================================

const firebaseConfig = {
    apiKey: "AIzaSyDqkXzNF4BwjlfMbvYVUvv-kuZyx7cP8tw",
    authDomain: "librarysystem-796a0.firebaseapp.com",
    projectId: "librarysystem-796a0",
    storageBucket: "librarysystem-796a0.firebasestorage.app",
    messagingSenderId: "312649813351",
    appId: "1:312649813351:web:1fae3a62623812a82f73c2",
    measurementId: "G-L20RZ96LBP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ======================================
// 2. INTERFEYS TARJIMALARI
// ======================================

const translations = {
    uz: {
        welcome: "📚 Kutubxonaga xush kelibsiz!",
        loginInfo: "Tizimdan foydalanish uchun hisobingizga kiring.",
        loginTitle: "Tizimga kirish",
        username: "Foydalanuvchi nomi",
        password: "Parol",
        newUsername: "Yangi foydalanuvchi nomi",
        newPassword: "Yangi parol",
        login: "Kirish",
        registerTitle: "Ro'yxatdan o'tish",
        register: "Ro'yxatdan o'tish",
        subtitle: "Kutubxona kitoblarini boshqarish tizimi",
        hello: "Xush kelibsiz!",
        logout: "↪ Chiqish",
        admin: "Administrator",
        user: "Foydalanuvchi",
        adminPanel: "⚙️ Admin paneli",
        totalBooks: "Jami kitoblar",
        users: "Foydalanuvchilar",
        registeredUsers: "Ro'yxatdan o'tgan foydalanuvchilar",
        bookRequests: "📚 Kitob olish so'rovlari",
        bookListTitle: "Kitoblar ro'yxati",
        searchPlaceholder: "Kitob nomi yoki muallifini qidiring...",
        allGenres: "Barcha janrlar",
        genresCount: "Janrlar soni",
        authorsCount: "Mualliflar soni",
        addBookTitle: "➕ Yangi kitob qo'shish",
        bookName: "Kitob nomi",
        author: "Muallif",
        genre: "Janri",
        description: "Kitob haqida qisqacha ma'lumot...",
        bookCover: "Kitob muqovasi:",
        addBook: "Kitob qo'shish",
        favorites: "❤️ Sevimli kitoblarim",
        myRequests: "📖 Kitob olish so'rovlarim",
        availableBooks: "Mavjud kitoblar",
        footer: "© 2026 Kutubxona boshqaruv tizimi",
        authorLabel: "Muallif:",
        genreLabel: "Janr:",
        details: "Batafsil",
        edit: "Tahrirlash",
        delete: "O'chirish",
        takeBook: "Kitobni olish",
        removeFavorite: "❤️ Olib tashlash",
        noBooks: "Hozircha mos kitob topilmadi.",
        noFavorites: "Hozircha sevimli kitoblar tanlanmagan.",
        noRequests: "Hozircha kitob olish so'rovi yo'q.",
        noAdminRequests: "Hozircha so'rovlar yo'q.",
        noDescription: "Tavsif mavjud emas.",
        noSuggestions: "Mos kitob topilmadi.",
        approve: "Tasdiqlash",
        reject: "Rad etish",
        returned: "Qaytarildi",
        returnRequest: "Qaytarish so'rovi",
        usernameLabel: "Foydalanuvchi:",
        status: "Holati:",
        date: "Sana:",
        waiting: "Kutilmoqda",
        approved: "Tasdiqlandi",
        rejected: "Rad etildi",
        returnPending: "Qaytarish so'rovi yuborildi",
        returnedStatus: "Qaytarildi",
        loginRequired: "Login va parolni kiriting.",
        wrongLogin: "Login yoki parol noto'g'ri.",
        usernameInvalid: "Login 3-20 ta harf yoki raqamdan iborat bo'lsin.",
        usernameTaken: "Bu foydalanuvchi nomi band.",
        passwordShort: "Parol kamida 6 ta belgidan iborat bo'lsin.",
        registerSuccess: "Ro'yxatdan muvaffaqiyatli o'tdingiz!",
        profileMissing: "Foydalanuvchi profili topilmadi.",
        enterBookInfo: "Kitob nomi, muallifi va janrini kiriting!",
        imageOnly: "Faqat rasm faylini tanlang.",
        imageSize: "Rasm hajmi 450 KB dan kichik bo'lishi kerak.",
        bookAdded: "Kitob muvaffaqiyatli qo'shildi!",
        bookUpdated: "Kitob ma'lumotlari yangilandi!",
        confirmDelete: "Ushbu kitobni o'chirmoqchimisiz?",
        bookDeleted: "Kitob o'chirildi!",
        requestExists: "Bu kitob uchun so'rovingiz mavjud.",
        requestSent: "Kitob olish so'rovi yuborildi!",
        returnSent: "Qaytarish so'rovi yuborildi!",
        statusUpdated: "So'rov holati yangilandi!",
        selectBook: "Kitob nomi:",
        selectAuthor: "Muallif:",
        selectGenre: "Janri:",
        unknown: "Noma'lum",
        adminName: "Admin",
        userName: "Foydalanuvchi",
        downloadPDF: "📄 PDF yuklab olish",
        pdfTitle: "Kitob haqida ma'lumot",
        pdfAuthor: "Muallif",
        pdfGenre: "Janri",
        pdfDescription: "Kitob haqida",
        pdfDownloaded: "PDF muvaffaqiyatli yuklab olindi!",
        pdfError: "PDF yaratishda xatolik yuz berdi."
    },

    ru: {
        welcome: "📚 Добро пожаловать в библиотеку!",
        loginInfo: "Войдите в свою учетную запись, чтобы пользоваться системой.",
        loginTitle: "Вход в систему",
        username: "Имя пользователя",
        password: "Пароль",
        newUsername: "Новое имя пользователя",
        newPassword: "Новый пароль",
        login: "Войти",
        registerTitle: "Регистрация",
        register: "Зарегистрироваться",
        subtitle: "Система управления библиотечными книгами",
        hello: "Добро пожаловать!",
        logout: "↪ Выйти",
        admin: "Администратор",
        user: "Пользователь",
        adminPanel: "⚙️ Панель администратора",
        totalBooks: "Всего книг",
        users: "Пользователи",
        registeredUsers: "Зарегистрированные пользователи",
        bookRequests: "📚 Запросы на получение книг",
        bookListTitle: "Список книг",
        searchPlaceholder: "Поиск по названию книги или автору...",
        allGenres: "Все жанры",
        genresCount: "Количество жанров",
        authorsCount: "Количество авторов",
        addBookTitle: "➕ Добавить новую книгу",
        bookName: "Название книги",
        author: "Автор",
        genre: "Жанр",
        description: "Краткое описание книги...",
        bookCover: "Обложка книги:",
        addBook: "Добавить книгу",
        favorites: "❤️ Избранные книги",
        myRequests: "📖 Мои запросы на получение книг",
        availableBooks: "Доступные книги",
        footer: "© 2026 Система управления библиотекой",
        authorLabel: "Автор:",
        genreLabel: "Жанр:",
        details: "Подробнее",
        edit: "Изменить",
        delete: "Удалить",
        takeBook: "Получить книгу",
        removeFavorite: "❤️ Удалить",
        noBooks: "Подходящие книги не найдены.",
        noFavorites: "Пока нет избранных книг.",
        noRequests: "Пока нет запросов на получение книг.",
        noAdminRequests: "Пока нет запросов.",
        noDescription: "Описание отсутствует.",
        noSuggestions: "Книги не найдены.",
        approve: "Подтвердить",
        reject: "Отклонить",
        returned: "Возвращена",
        returnRequest: "Запрос на возврат",
        usernameLabel: "Пользователь:",
        status: "Статус:",
        date: "Дата:",
        waiting: "Ожидает",
        approved: "Одобрено",
        rejected: "Отклонено",
        returnPending: "Отправлен запрос на возврат",
        returnedStatus: "Возвращена",
        loginRequired: "Введите логин и пароль.",
        wrongLogin: "Неверный логин или пароль.",
        usernameInvalid: "Логин должен содержать от 3 до 20 букв или цифр.",
        usernameTaken: "Это имя пользователя уже занято.",
        passwordShort: "Пароль должен содержать не менее 6 символов.",
        registerSuccess: "Регистрация успешно завершена!",
        profileMissing: "Профиль пользователя не найден.",
        enterBookInfo: "Введите название, автора и жанр книги!",
        imageOnly: "Выберите файл изображения.",
        imageSize: "Размер изображения должен быть меньше 450 КБ.",
        bookAdded: "Книга успешно добавлена!",
        bookUpdated: "Данные книги обновлены!",
        confirmDelete: "Вы действительно хотите удалить эту книгу?",
        bookDeleted: "Книга удалена!",
        requestExists: "У вас уже есть запрос на эту книгу.",
        requestSent: "Запрос на получение книги отправлен!",
        returnSent: "Запрос на возврат отправлен!",
        statusUpdated: "Статус запроса обновлён!",
        selectBook: "Название книги:",
        selectAuthor: "Автор:",
        selectGenre: "Жанр:",
        unknown: "Неизвестно",
        adminName: "Администратор",
        userName: "Пользователь",
        downloadPDF: "📄 Скачать PDF",
        pdfTitle: "Информация о книге",
        pdfAuthor: "Автор",
        pdfGenre: "Жанр",
        pdfDescription: "Описание книги",
        pdfDownloaded: "PDF успешно загружен!",
        pdfError: "Ошибка при создании PDF."
    },

    en: {
        welcome: "📚 Welcome to the Library!",
        loginInfo: "Sign in to your account to use the system.",
        loginTitle: "Sign in",
        username: "Username",
        password: "Password",
        newUsername: "New username",
        newPassword: "New password",
        login: "Login",
        registerTitle: "Register",
        register: "Create account",
        subtitle: "Library book management system",
        hello: "Welcome!",
        logout: "↪ Logout",
        admin: "Administrator",
        user: "User",
        adminPanel: "⚙️ Admin panel",
        totalBooks: "Total books",
        users: "Users",
        registeredUsers: "Registered users",
        bookRequests: "📚 Book requests",
        bookListTitle: "Book list",
        searchPlaceholder: "Search by book title or author...",
        allGenres: "All genres",
        genresCount: "Number of genres",
        authorsCount: "Number of authors",
        addBookTitle: "➕ Add a new book",
        bookName: "Book title",
        author: "Author",
        genre: "Genre",
        description: "Short book description...",
        bookCover: "Book cover:",
        addBook: "Add book",
        favorites: "❤️ My favorite books",
        myRequests: "📖 My book requests",
        availableBooks: "Available books",
        footer: "© 2026 Library Management System",
        authorLabel: "Author:",
        genreLabel: "Genre:",
        details: "Details",
        edit: "Edit",
        delete: "Delete",
        takeBook: "Borrow book",
        removeFavorite: "❤️ Remove",
        noBooks: "No matching books found.",
        noFavorites: "You have no favorite books yet.",
        noRequests: "You have no book requests yet.",
        noAdminRequests: "There are no requests yet.",
        noDescription: "No description available.",
        noSuggestions: "No matching books found.",
        approve: "Approve",
        reject: "Reject",
        returned: "Returned",
        returnRequest: "Request return",
        usernameLabel: "User:",
        status: "Status:",
        date: "Date:",
        waiting: "Pending",
        approved: "Approved",
        rejected: "Rejected",
        returnPending: "Return request sent",
        returnedStatus: "Returned",
        loginRequired: "Enter your username and password.",
        wrongLogin: "Incorrect username or password.",
        usernameInvalid: "Username must contain 3-20 letters or numbers.",
        usernameTaken: "This username is already taken.",
        passwordShort: "Password must be at least 6 characters long.",
        registerSuccess: "Registration successful!",
        profileMissing: "User profile not found.",
        enterBookInfo: "Enter the book title, author and genre!",
        imageOnly: "Please select an image file.",
        imageSize: "Image size must be less than 450 KB.",
        bookAdded: "Book added successfully!",
        bookUpdated: "Book information updated!",
        confirmDelete: "Are you sure you want to delete this book?",
        bookDeleted: "Book deleted!",
        requestExists: "You already have a request for this book.",
        requestSent: "Book request sent!",
        returnSent: "Return request sent!",
        statusUpdated: "Request status updated!",
        selectBook: "Book title:",
        selectAuthor: "Author:",
        selectGenre: "Genre:",
        unknown: "Unknown",
        adminName: "Admin",
        userName: "User",
        downloadPDF: "📄 Download PDF",
        pdfTitle: "Book information",
        pdfAuthor: "Author",
        pdfGenre: "Genre",
        pdfDescription: "About the book",
        pdfDownloaded: "PDF downloaded successfully!",
        pdfError: "An error occurred while creating the PDF."
    }
};

let currentLanguage = localStorage.getItem("libraryLanguage") || "uz";

function t(key) {
    return translations[currentLanguage]?.[key] ||
        translations.uz[key] ||
        key;
}

// ======================================
// 3. JANRLAR TARJIMASI
// ======================================

const genreTranslations = {
    "Roman": { ru: "Роман", en: "Novel" },
    "Sarguzasht": { ru: "Приключения", en: "Adventure" },
    "Tarixiy": { ru: "Исторический", en: "Historical" },
    "Ilmiy": { ru: "Научный", en: "Scientific" },
    "Ertak": { ru: "Сказка", en: "Fairy tale" },
    "She'riyat": { ru: "Поэзия", en: "Poetry" },
    "Fantastika": { ru: "Фантастика", en: "Fantasy" },
    "Detektiv": { ru: "Детектив", en: "Detective" },
    "Biografiya": { ru: "Биография", en: "Biography" }
};

// ======================================
// 4. O'ZGARUVCHILAR
// ======================================

let currentUser = null;
let userProfile = null;
let books = [];
let favorites = new Set();
let rentals = [];
let toastTimer;

const $ = id => document.getElementById(id);

const authSection = $("authSection");
const siteHeader = $("siteHeader");
const mainContent = $("mainContent");
const adminPanel = $("adminPanel");
const addBookSection = $("addBookSection");

const bookList = $("bookList");
const favoriteList = $("favoriteList");
const myRentalRequests = $("myRentalRequests");
const adminRentalRequests = $("adminRentalRequests");

// ======================================
// 5. TARJIMA XIZMATI
// ======================================

function splitTextByBytes(text, maxBytes = 450) {
    const words = String(text || "").split(/\s+/);
    const chunks = [];
    let current = "";

    for (const word of words) {
        const test = current ? current + " " + word : word;
        const size = new TextEncoder().encode(test).length;

        if (size > maxBytes && current) {
            chunks.push(current);
            current = word;
        } else {
            current = test;
        }
    }

    if (current) chunks.push(current);

    return chunks;
}

async function translateText(text, targetLanguage) {
    if (!text || !text.trim() || targetLanguage === "uz") {
        return text || "";
    }

    const chunks = splitTextByBytes(text);
    const translatedChunks = [];

    for (const chunk of chunks) {
        const params = new URLSearchParams({
            q: chunk,
            langpair: `uz|${targetLanguage}`
        });

        const response = await fetch(
            `https://api.mymemory.translated.net/get?${params}`
        );

        if (!response.ok) {
            throw new Error("Tarjima xizmati vaqtincha ishlamayapti.");
        }

        const data = await response.json();

        if (
            data.responseStatus !== 200 ||
            data.quotaFinished ||
            !data.responseData?.translatedText
        ) {
            throw new Error(
                data.responseDetails || "Tarjima amalga oshmadi."
            );
        }

        translatedChunks.push(data.responseData.translatedText);
    }

    return translatedChunks.join(" ");
}

async function createBookTranslations(book) {
    const result = {};

    for (const language of ["ru", "en"]) {
        result[language] = {
            name: await translateText(book.name, language),
            author: await translateText(book.author, language),
            description: await translateText(
                book.description || "",
                language
            )
        };
    }

    return result;
}

function getBookName(book) {
    return book.translations?.[currentLanguage]?.name ||
        book.name || "";
}

function getBookAuthor(book) {
    return book.translations?.[currentLanguage]?.author ||
        book.author || "";
}

function getBookDescription(book) {
    return book.translations?.[currentLanguage]?.description ||
        book.description ||
        t("noDescription");
}

function getBookGenre(book) {
    if (currentLanguage === "uz") return book.genre || "";

    return book.translations?.[currentLanguage]?.genre ||
        genreTranslations[book.genre]?.[currentLanguage] ||
        book.genre || "";
}

async function translateExistingBooks() {
    if (!isAdmin()) return;

    for (const book of books) {
        try {
            const saved = book.translations || {};
            const updated = { ...saved };
            let changed = false;

            for (const language of ["ru", "en"]) {
                const old = updated[language] || {};
                const newData = { ...old };

                if (!newData.name) {
                    newData.name = await translateText(
                        book.name || "",
                        language
                    );
                    changed = true;
                }

                if (!newData.author) {
                    newData.author = await translateText(
                        book.author || "",
                        language
                    );
                    changed = true;
                }

                if (!newData.description) {
                    newData.description = await translateText(
                        book.description || "",
                        language
                    );
                    changed = true;
                }

                updated[language] = newData;
            }

            if (changed) {
                await updateDoc(doc(db, "books", book.id), {
                    translations: updated
                });

                book.translations = updated;
            }
        } catch (error) {
            console.error(
                "Kitob tarjimasida xatolik:",
                book.name,
                error
            );
        }
    }
}

// ======================================
// 6. TIL TANLASH
// ======================================

function createAuthLanguageSelector() {
    if ($("authLanguageSelect")) return;

    const selector = document.createElement("select");
    selector.id = "authLanguageSelect";
    selector.className = "auth-language";

    selector.innerHTML = `
        <option value="uz">🇺🇿 O‘zbekcha</option>
        <option value="ru">🇷🇺 Русский</option>
        <option value="en">🇬🇧 English</option>
    `;

    const authBox = document.querySelector(".auth-box");

    if (authBox) authBox.prepend(selector);

    selector.addEventListener("change", () => {
        changeLanguage(selector.value);
    });
}

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    localStorage.setItem("libraryLanguage", language);

    applyLanguage();
    displayBooks();
    displayFavoriteBooks();
    displayMyRentalRequests();

    if (isAdmin()) displayAdminRentals();

    if ($("searchInput")?.value.trim()) {
        displaySearchSuggestions();
    }
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    const headerSelect = $("languageSelect");
    const authSelect = $("authLanguageSelect");

    if (headerSelect) headerSelect.value = currentLanguage;
    if (authSelect) authSelect.value = currentLanguage;

    const genreSelect = $("genreFilter");

    if (genreSelect) {
        if (genreSelect.options.length) {
            genreSelect.options[0].textContent = t("allGenres");
        }

        [...genreSelect.options].slice(1).forEach(option => {
            const names = genreTranslations[option.value];

            if (names) {
                option.textContent =
                    currentLanguage === "uz"
                        ? option.value
                        : names[currentLanguage] || option.value;
            }
        });
    }

    if (userProfile && $("profileRole")) {
        $("profileRole").textContent =
            isAdmin() ? t("admin") : t("user");
    }
}

createAuthLanguageSelector();

$("languageSelect")?.addEventListener("change", event => {
    changeLanguage(event.target.value);
});

applyLanguage();

// ======================================
// 7. YORDAMCHI FUNKSIYALAR
// ======================================

function showToast(message) {
    const toast = $("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function isAdmin() {
    return userProfile?.role === "admin";
}

function usernameEmail(username) {
    return username.toLowerCase() + "@librarysystem.com";
}

function showAuthMessage(message) {
    if ($("authMessage")) {
        $("authMessage").textContent = message;
    }
}

function setPageVisibility(loggedIn) {
    authSection?.classList.toggle("hidden", loggedIn);
    siteHeader?.classList.toggle("hidden", !loggedIn);
    mainContent?.classList.toggle("hidden", !loggedIn);
}

// ======================================
// 8. PROFIL VA ROLLAR
// ======================================

function updateProfile() {
    $("profileUsername").textContent = userProfile.username;
    $("profileRole").textContent =
        isAdmin() ? t("admin") : t("user");

    $("profileAvatar").textContent = isAdmin() ? "👑" : "👤";

    adminPanel?.classList.toggle("hidden", !isAdmin());
    addBookSection?.classList.toggle("hidden", !isAdmin());
}

// ======================================
// 9. KITOBLARNI FIREBASE'DAN OLISH
// ======================================

async function loadBooks() {
    const snapshot = await getDocs(collection(db, "books"));

    books = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
    }));

    await translateExistingBooks();

    displayBooks();
    updateStatistics();
    displayFavoriteBooks();
}

// ======================================
// 10. STATISTIKA
// ======================================

function updateStatistics() {
    $("totalBooks").textContent = books.length;
    $("adminBookCount").textContent = books.length;

    const genres = new Set(
        books.map(book => book.genre).filter(Boolean)
    );

    const authors = new Set(
        books.map(book => book.author).filter(Boolean)
    );

    $("totalGenres").textContent = genres.size;
    $("totalAuthors").textContent = authors.size;
}

// ======================================
// 11. QIDIRUV TAVSIYALARI
// ======================================

function displaySearchSuggestions() {
    const searchInput = $("searchInput");
    const suggestionBox = $("searchSuggestions");

    if (!searchInput || !suggestionBox) return;

    const search = searchInput.value.trim().toLowerCase();

    if (!search) {
        suggestionBox.classList.add("hidden");
        suggestionBox.innerHTML = "";
        return;
    }

    const matches = books.filter(book => {
        const values = [
            book.name,
            book.author,
            getBookName(book),
            getBookAuthor(book)
        ];

        return values.some(value =>
            String(value || "").toLowerCase().includes(search)
        );
    }).slice(0, 7);

    if (!matches.length) {
        suggestionBox.innerHTML = `
            <div class="no-suggestion">${t("noSuggestions")}</div>
        `;

        suggestionBox.classList.remove("hidden");
        return;
    }

    suggestionBox.innerHTML = matches.map(book => `
        <div class="suggestion-item"
             data-suggest-id="${escapeHTML(book.id)}">
            <strong>${escapeHTML(getBookName(book))}</strong>
            <small>${escapeHTML(getBookAuthor(book))}</small>
        </div>
    `).join("");

    suggestionBox.classList.remove("hidden");
}

// ======================================
// 12. KITOBLARNI EKRANGA CHIQARISH
// ======================================

function displayBooks() {
    if (!bookList) return;

    const search = $("searchInput")?.value.toLowerCase().trim() || "";
    const genre = $("genreFilter")?.value || "";

    const filtered = books.filter(book => {
        const values = [
            book.name,
            book.author,
            getBookName(book),
            getBookAuthor(book)
        ];

        const matchesSearch = values.some(value =>
            String(value || "").toLowerCase().includes(search)
        );

        return matchesSearch &&
            (!genre || book.genre === genre);
    });

    if (!filtered.length) {
        bookList.innerHTML = `<p>${t("noBooks")}</p>`;
        return;
    }

    bookList.innerHTML = filtered.map(book => `
        <div class="book-card">
            ${book.image
                ? `<img src="${escapeHTML(book.image)}" alt="Book cover">`
                : `<div class="book-placeholder">📚</div>`}

            <h3>${escapeHTML(getBookName(book))}</h3>

            <p>
                <b>${t("authorLabel")}</b>
                ${escapeHTML(getBookAuthor(book))}
            </p>

            <p>
                <b>${t("genreLabel")}</b>
                ${escapeHTML(getBookGenre(book))}
            </p>

            <div class="book-actions">
                <button class="secondary"
                    data-action="details"
                    data-id="${escapeHTML(book.id)}">
                    ${t("details")}
                </button>

                <button data-action="favorite"
                    data-id="${escapeHTML(book.id)}">
                    ${favorites.has(book.id) ? "❤️" : "🤍"}
                </button>

                <button class="secondary"
                    data-action="download-pdf"
                    data-id="${escapeHTML(book.id)}">
                    ${t("downloadPDF")}
                </button>

                ${isAdmin() ? `
                    <button data-action="edit"
                        data-id="${escapeHTML(book.id)}">
                        ${t("edit")}
                    </button>

                    <button class="danger"
                        data-action="delete"
                        data-id="${escapeHTML(book.id)}">
                        ${t("delete")}
                    </button>
                ` : `
                    <button data-action="request"
                        data-id="${escapeHTML(book.id)}">
                        ${t("takeBook")}
                    </button>
                `}
            </div>
        </div>
    `).join("");
}

// ======================================
// 13. PDF YUKLAB OLISH
// ======================================

// PDF kutubxonasini internet orqali yuklash
function loadPDFLibrary() {
    return new Promise((resolve, reject) => {
        if (window.html2pdf) {
            resolve();
            return;
        }

        const script = document.createElement("script");

        script.src =
            "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";

        script.onload = resolve;

        script.onerror = () => {
            reject(new Error("PDF kutubxonasini yuklab bo'lmadi."));
        };

        document.head.appendChild(script);
    });
}

async function downloadBookPDF(id) {
    const book = books.find(item => item.id === id);

    if (!book) return;

    let pdfContent = null;

    try {
        showToast(
            currentLanguage === "ru"
                ? "Создание PDF..."
                : currentLanguage === "en"
                    ? "Creating PDF..."
                    : "PDF tayyorlanmoqda..."
        );

        await loadPDFLibrary();

        const title = getBookName(book);
        const author = getBookAuthor(book);
        const genre = getBookGenre(book);
        const description = getBookDescription(book);

        const labels = {
            uz: {
                heading: "KITOB HAQIDA MA'LUMOT",
                title: "Kitob nomi",
                author: "Muallif",
                genre: "Janri",
                description: "Kitob haqida",
                footer: "Kutubxona boshqaruv tizimi"
            },
            ru: {
                heading: "ИНФОРМАЦИЯ О КНИГЕ",
                title: "Название книги",
                author: "Автор",
                genre: "Жанр",
                description: "Описание книги",
                footer: "Система управления библиотекой"
            },
            en: {
                heading: "BOOK INFORMATION",
                title: "Book title",
                author: "Author",
                genre: "Genre",
                description: "About the book",
                footer: "Library Management System"
            }
        };

        const label = labels[currentLanguage] || labels.uz;

        pdfContent = document.createElement("div");

        pdfContent.style.cssText = `
            position: fixed;
            left: -10000px;
            top: 0;
            width: 700px;
            padding: 45px;
            background: #F7F0E4;
            color: #382D25;
            font-family: Arial, sans-serif;
            box-sizing: border-box;
        `;

        const imageHTML = book.image
            ? `
                <img
                    src="${escapeHTML(book.image)}"
                    style="
                        display: block;
                        max-width: 260px;
                        max-height: 340px;
                        object-fit: contain;
                        margin: 25px auto;
                        border-radius: 8px;
                    "
                >
            `
            : `
                <div style="
                    width: 220px;
                    height: 260px;
                    margin: 25px auto;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #EADCC6;
                    border-radius: 8px;
                    font-size: 65px;
                ">📚</div>
            `;

        pdfContent.innerHTML = `
            <div style="
                border: 2px solid #76513B;
                padding: 30px;
                min-height: 800px;
            ">
                <h2 style="
                    text-align: center;
                    color: #513827;
                    font-size: 23px;
                    margin: 0 0 20px;
                ">
                    ${label.heading}
                </h2>

                <div style="
                    width: 100%;
                    height: 2px;
                    background: #98704E;
                    margin-bottom: 25px;
                "></div>

                ${imageHTML}

                <h1 style="
                    text-align: center;
                    color: #35251D;
                    font-size: 25px;
                    margin: 20px 0;
                    overflow-wrap: break-word;
                ">
                    ${escapeHTML(title)}
                </h1>

                <div style="
                    background: #FFFCF6;
                    border-radius: 8px;
                    padding: 20px;
                    margin-top: 25px;
                    line-height: 1.7;
                ">
                    <p>
                        <b>${label.title}:</b><br>
                        ${escapeHTML(title)}
                    </p>

                    <p>
                        <b>${label.author}:</b><br>
                        ${escapeHTML(author)}
                    </p>

                    <p>
                        <b>${label.genre}:</b><br>
                        ${escapeHTML(genre)}
                    </p>

                    <p>
                        <b>${label.description}:</b><br>
                        ${escapeHTML(description)}
                    </p>
                </div>

                <div style="
                    border-top: 1px solid #DFCEB6;
                    margin-top: 40px;
                    padding-top: 15px;
                    text-align: center;
                    color: #817366;
                    font-size: 12px;
                ">
                    ${label.footer}
                </div>
            </div>
        `;

        document.body.appendChild(pdfContent);

        const safeFileName = (title || "book")
            .replace(/[\\/:*?"<>|]/g, "")
            .replace(/\s+/g, "_")
            .slice(0, 80);

        await window.html2pdf()
            .set({
                margin: 10,
                filename: `${safeFileName}.pdf`,
                image: {
                    type: "jpeg",
                    quality: 0.98
                },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    backgroundColor: "#F7F0E4"
                },
                jsPDF: {
                    unit: "mm",
                    format: "a4",
                    orientation: "portrait"
                },
                pagebreak: {
                    mode: ["avoid-all", "css", "legacy"]
                }
            })
            .from(pdfContent)
            .save();

        showToast(t("pdfDownloaded"));

    } catch (error) {
        console.error("PDF xatoligi:", error);
        showToast(t("pdfError"));
    } finally {
        if (pdfContent) {
            pdfContent.remove();
        }
    }
}

// ======================================
// 14. RASM O'QISH
// ======================================

function readImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;

        reader.readAsDataURL(file);
    });
}

// ======================================
// 15. KITOB QO'SHISH
// ======================================

$("addButton").addEventListener("click", async () => {
    if (!isAdmin()) return;

    const name = $("bookName").value.trim();
    const author = $("authorName").value.trim();
    const genre = $("bookGenre").value.trim();
    const description = $("bookDescription").value.trim();
    const file = $("bookImage").files[0];

    if (!name || !author || !genre) {
        showToast(t("enterBookInfo"));
        return;
    }

    try {
        let image = "";

        if (file) {
            if (!file.type.startsWith("image/")) {
                showToast(t("imageOnly"));
                return;
            }

            if (file.size > 450 * 1024) {
                showToast(t("imageSize"));
                return;
            }

            image = await readImage(file);
        }

        showToast("Kitob tarjima qilinmoqda...");

        let bookTranslations = {};

        try {
            bookTranslations = await createBookTranslations({
                name,
                author,
                description
            });
        } catch (translationError) {
            console.error("Tarjima xatosi:", translationError);
        }

        await addDoc(collection(db, "books"), {
            name,
            author,
            genre,
            description,
            image,
            translations: bookTranslations,
            createdAt: serverTimestamp()
        });

        $("bookName").value = "";
        $("authorName").value = "";
        $("bookGenre").value = "";
        $("bookDescription").value = "";
        $("bookImage").value = "";

        await loadBooks();
        showToast(t("bookAdded"));

    } catch (error) {
        console.error(error);
        showToast("Error: " + error.message);
    }
});

// ======================================
// 16. KITOBNI TAHRIRLASH
// ======================================

async function editBook(id) {
    const book = books.find(item => item.id === id);

    if (!book || !isAdmin()) return;

    const name = prompt(t("selectBook"), book.name || "");
    if (name === null) return;

    const author = prompt(t("selectAuthor"), book.author || "");
    if (author === null) return;

    const genre = prompt(t("selectGenre"), book.genre || "");
    if (genre === null) return;

    if (!name.trim() || !author.trim() || !genre.trim()) {
        showToast(t("enterBookInfo"));
        return;
    }

    try {
        showToast("Tarjima yangilanmoqda...");

        let bookTranslations = {};

        try {
            bookTranslations = await createBookTranslations({
                name: name.trim(),
                author: author.trim(),
                description: book.description || ""
            });
        } catch (translationError) {
            console.error("Tarjima xatosi:", translationError);
        }

        await updateDoc(doc(db, "books", id), {
            name: name.trim(),
            author: author.trim(),
            genre: genre.trim(),
            translations: bookTranslations
        });

        await loadBooks();
        showToast(t("bookUpdated"));

    } catch (error) {
        showToast("Error: " + error.message);
    }
}

// ======================================
// 17. KITOBNI O'CHIRISH
// ======================================

async function deleteBook(id) {
    if (!isAdmin()) return;

    if (!confirm(t("confirmDelete"))) return;

    try {
        await deleteDoc(doc(db, "books", id));

        favorites.delete(id);

        await deleteDoc(
            doc(db, "users", currentUser.uid, "favorites", id)
        ).catch(() => {});

        await loadBooks();
        showToast(t("bookDeleted"));

    } catch (error) {
        showToast("Error: " + error.message);
    }
}

// ======================================
// 18. KITOB HAQIDA BATAFSIL
// ======================================

function showBookDetails(id) {
    const book = books.find(item => item.id === id);

    if (!book) return;

    $("modalBookInfo").innerHTML = `
        <h2>${escapeHTML(getBookName(book))}</h2>

        ${book.image
            ? `<img src="${escapeHTML(book.image)}" alt="Book cover">`
            : ""}

        <p>
            <b>${t("authorLabel")}</b>
            ${escapeHTML(getBookAuthor(book))}
        </p>

        <p>
            <b>${t("genreLabel")}</b>
            ${escapeHTML(getBookGenre(book))}
        </p>

        <p>${escapeHTML(getBookDescription(book))}</p>
    `;

    $("bookModal").classList.add("show");
}

function closeModal() {
    $("bookModal").classList.remove("show");
}

$("closeModal").addEventListener("click", closeModal);

// ======================================
// 19. SEVIMLI KITOBLAR
// ======================================

async function loadFavorites() {
    const snapshot = await getDocs(
        collection(db, "users", currentUser.uid, "favorites")
    );

    favorites = new Set(snapshot.docs.map(item => item.id));

    displayFavoriteBooks();
}

async function toggleFavorite(id) {
    const favoriteRef = doc(
        db,
        "users",
        currentUser.uid,
        "favorites",
        id
    );

    try {
        if (favorites.has(id)) {
            await deleteDoc(favoriteRef);
            favorites.delete(id);
        } else {
            await setDoc(favoriteRef, {
                bookId: id,
                addedAt: serverTimestamp()
            });

            favorites.add(id);
        }

        displayBooks();
        displayFavoriteBooks();

    } catch (error) {
        showToast("Error: " + error.message);
    }
}

function displayFavoriteBooks() {
    if (!favoriteList) return;

    const favoriteBooks = books.filter(book =>
        favorites.has(book.id)
    );

    if (!favoriteBooks.length) {
        favoriteList.innerHTML = `<p>${t("noFavorites")}</p>`;
        return;
    }

    favoriteList.innerHTML = favoriteBooks.map(book => `
        <div class="favorite-card">
            <b>${escapeHTML(getBookName(book))}</b> —
            ${escapeHTML(getBookAuthor(book))}

            <button data-action="favorite"
                data-id="${escapeHTML(book.id)}">
                ${t("removeFavorite")}
            </button>
        </div>
    `).join("");
}

// ======================================
// 20. KITOB OLISH SO'ROVI
// ======================================

async function requestBook(id) {
    const book = books.find(item => item.id === id);

    if (!book) return;

    const existing = rentals.find(rental =>
        rental.bookId === id &&
        rental.uid === currentUser.uid &&
        rental.status !== "Qaytarildi" &&
        rental.status !== "Rad etildi"
    );

    if (existing) {
        showToast(t("requestExists"));
        return;
    }

    try {
        await addDoc(collection(db, "rentals"), {
            uid: currentUser.uid,
            username: userProfile.username,
            bookId: id,
            bookName: book.name,
            author: book.author,
            status: "Kutilmoqda",
            date: new Date().toLocaleString("uz-UZ"),
            createdAt: serverTimestamp()
        });

        await loadRentals();
        showToast(t("requestSent"));

    } catch (error) {
        showToast("Error: " + error.message);
    }
}

// ======================================
// 21. SO'ROVLARNI YUKLASH
// ======================================

async function loadRentals() {
    let snapshot;

    if (isAdmin()) {
        snapshot = await getDocs(collection(db, "rentals"));
    } else {
        const q = query(
            collection(db, "rentals"),
            where("uid", "==", currentUser.uid)
        );

        snapshot = await getDocs(q);
    }

    rentals = snapshot.docs.map(item => ({
        id: item.id,
        ...item.data()
    }));

    displayMyRentalRequests();

    if (isAdmin()) {
        displayAdminRentals();
    }
}

function translateStatus(status) {
    const statusKeys = {
        "Kutilmoqda": "waiting",
        "Tasdiqlandi": "approved",
        "Rad etildi": "rejected",
        "Qaytarish so'rovi yuborildi": "returnPending",
        "Qaytarildi": "returnedStatus"
    };

    return statusKeys[status] ? t(statusKeys[status]) : status;
}

function getRentalBookName(item) {
    const book = books.find(book => book.id === item.bookId);

    return book ? getBookName(book) : item.bookName || "";
}

function getRentalAuthor(item) {
    const book = books.find(book => book.id === item.bookId);

    return book ? getBookAuthor(book) : item.author || "";
}

// ======================================
// 22. FOYDALANUVCHI SO'ROVLARI
// ======================================

function displayMyRentalRequests() {
    if (!myRentalRequests || !currentUser) return;

    const mine = rentals.filter(
        item => item.uid === currentUser.uid
    );

    if (!mine.length) {
        myRentalRequests.innerHTML = `<p>${t("noRequests")}</p>`;
        return;
    }

    myRentalRequests.innerHTML = mine.map(item => `
        <div class="rental-card">
            <b>${escapeHTML(getRentalBookName(item))}</b> —
            ${escapeHTML(getRentalAuthor(item))}

            <p>
                ${t("status")}
                ${escapeHTML(translateStatus(item.status))}
            </p>

            <p>
                ${t("date")}
                ${escapeHTML(item.date || "")}
            </p>

            ${item.status === "Tasdiqlandi" ? `
                <button data-action="return"
                    data-id="${escapeHTML(item.id)}">
                    ${t("returnRequest")}
                </button>
            ` : ""}
        </div>
    `).join("");
}

// ======================================
// 23. ADMIN SO'ROVLARI
// ======================================

function displayAdminRentals() {
    if (!adminRentalRequests) return;

    if (!rentals.length) {
        adminRentalRequests.innerHTML = `<p>${t("noAdminRequests")}</p>`;
        return;
    }

    adminRentalRequests.innerHTML = rentals.map(item => `
        <div class="request-card">
            <b>${escapeHTML(getRentalBookName(item))}</b>

            <p>
                ${t("usernameLabel")}
                ${escapeHTML(item.username || "")}
            </p>

            <p>
                ${t("status")}
                ${escapeHTML(translateStatus(item.status))}
            </p>

            <p>
                ${t("date")}
                ${escapeHTML(item.date || "")}
            </p>

            ${item.status === "Kutilmoqda" ? `
                <button data-action="approve"
                    data-id="${escapeHTML(item.id)}">
                    ${t("approve")}
                </button>

                <button class="danger"
                    data-action="reject"
                    data-id="${escapeHTML(item.id)}">
                    ${t("reject")}
                </button>
            ` : ""}

            ${item.status === "Qaytarish so'rovi yuborildi" ? `
                <button data-action="returned"
                    data-id="${escapeHTML(item.id)}">
                    ${t("returned")}
                </button>
            ` : ""}
        </div>
    `).join("");
}

// ======================================
// 24. SO'ROV HOLATINI O'ZGARTIRISH
// ======================================

async function changeRentalStatus(id, status) {
    if (!isAdmin()) return;

    try {
        await updateDoc(doc(db, "rentals", id), { status });

        await loadRentals();
        showToast(t("statusUpdated"));

    } catch (error) {
        showToast("Error: " + error.message);
    }
}

async function requestReturn(id) {
    const rental = rentals.find(item => item.id === id);

    if (!rental || rental.uid !== currentUser.uid) return;

    try {
        await updateDoc(doc(db, "rentals", id), {
            status: "Qaytarish so'rovi yuborildi"
        });

        await loadRentals();
        showToast(t("returnSent"));

    } catch (error) {
        showToast("Error: " + error.message);
    }
}

// ======================================
// 25. ADMIN FOYDALANUVCHILARI
// ======================================

async function loadAdminUsers() {
    if (!isAdmin()) return;

    try {
        const snapshot = await getDocs(collection(db, "users"));

        $("adminUserCount").textContent = snapshot.size;

        $("adminUserList").innerHTML = snapshot.docs.map(item => {
            const data = item.data();

            return `
                <li>
                    ${escapeHTML(data.username || t("unknown"))}
                    —
                    ${data.role === "admin"
                        ? t("adminName")
                        : t("userName")}
                </li>
            `;
        }).join("");

    } catch (error) {
        console.error(error);
        showToast("Error loading users.");
    }
}

// ======================================
// 26. RO'YXATDAN O'TISH
// ======================================

$("registerButton").addEventListener("click", async () => {
    const username = $("registerUsername").value.trim();
    const password = $("registerPassword").value;

    if (!/^[a-zA-Z0-9._-]{3,20}$/.test(username)) {
        showAuthMessage(t("usernameInvalid"));
        return;
    }

    if (username.toLowerCase() === "admin") {
        showAuthMessage(t("usernameTaken"));
        return;
    }

    if (password.length < 6) {
        showAuthMessage(t("passwordShort"));
        return;
    }

    try {
        const credential = await createUserWithEmailAndPassword(
            auth,
            usernameEmail(username),
            password
        );

        await setDoc(doc(db, "users", credential.user.uid), {
            username,
            role: "user",
            createdAt: serverTimestamp()
        });

        showAuthMessage(t("registerSuccess"));

    } catch (error) {
        console.error(error);

        if (error.code === "auth/email-already-in-use") {
            showAuthMessage(t("usernameTaken"));
        } else {
            showAuthMessage("Error: " + error.message);
        }
    }
});

// ======================================
// 27. TIZIMGA KIRISH
// ======================================

$("loginButton").addEventListener("click", async () => {
    const username = $("loginUsername").value.trim();
    const password = $("loginPassword").value;

    if (!username || !password) {
        showAuthMessage(t("loginRequired"));
        return;
    }

    try {
        await signInWithEmailAndPassword(
            auth,
            usernameEmail(username),
            password
        );

        showAuthMessage("...");

    } catch (error) {
        console.error(error);
        showAuthMessage(t("wrongLogin"));
    }
});

// ======================================
// 28. TIZIMDAN CHIQISH
// ======================================

async function logout() {
    await signOut(auth);
}

$("logoutButton").addEventListener("click", logout);

// ======================================
// 29. QIDIRUV VA SARALASH
// ======================================

$("searchInput").addEventListener("input", () => {
    displaySearchSuggestions();
    displayBooks();
});

$("genreFilter").addEventListener("change", displayBooks);

document.addEventListener("click", event => {
    const suggestion = event.target.closest("[data-suggest-id]");

    if (suggestion) {
        const id = suggestion.dataset.suggestId;
        const book = books.find(item => item.id === id);

        if (book) {
            $("searchInput").value = getBookName(book);
            $("searchSuggestions").classList.add("hidden");
            displayBooks();
        }

        return;
    }

    if (!event.target.closest(".search-wrapper")) {
        $("searchSuggestions")?.classList.add("hidden");
    }
});

// ======================================
// 30. TUGMALAR BOSILISHI
// ======================================

document.addEventListener("click", async event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = button.dataset.id;

    switch (action) {
        case "details":
            showBookDetails(id);
            break;

        case "favorite":
            await toggleFavorite(id);
            break;

        case "edit":
            await editBook(id);
            break;

        case "delete":
            await deleteBook(id);
            break;

        case "request":
            await requestBook(id);
            break;

        case "download-pdf":
            await downloadBookPDF(id);
            break;

        case "approve":
            await changeRentalStatus(id, "Tasdiqlandi");
            break;

        case "reject":
            await changeRentalStatus(id, "Rad etildi");
            break;

        case "returned":
            await changeRentalStatus(id, "Qaytarildi");
            break;

        case "return":
            await requestReturn(id);
            break;
    }
});

// ======================================
// 31. PAROLNI KO'RSATISH / YASHIRISH
// ======================================

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", () => {
        const input = $(button.dataset.target);

        if (!input) return;

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "🙈";
        } else {
            input.type = "password";
            button.textContent = "👁";
        }
    });
});

// ======================================
// 32. FOYDALANUVCHI HOLATINI TEKSHIRISH
// ======================================

onAuthStateChanged(auth, async user => {
    currentUser = user;

    if (!user) {
        userProfile = null;
        books = [];
        favorites.clear();
        rentals = [];

        setPageVisibility(false);
        applyLanguage();
        return;
    }

    try {
        const profileRef = doc(db, "users", user.uid);
        const profileSnapshot = await getDoc(profileRef);

        if (!profileSnapshot.exists()) {
            await signOut(auth);
            showAuthMessage(t("profileMissing"));
            return;
        }

        userProfile = profileSnapshot.data();

        setPageVisibility(true);
        applyLanguage();
        updateProfile();

        await loadBooks();
        await loadFavorites();
        await loadRentals();

        if (isAdmin()) {
            await loadAdminUsers();
        }

    } catch (error) {
        console.error(error);
        showToast("Error: " + error.message);
    }
});

// ======================================
// 33. GLOBAL FUNKSIYALAR
// ======================================

window.logout = logout;
window.closeModal = closeModal;
