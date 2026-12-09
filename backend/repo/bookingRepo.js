"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveCategories = exports.getCategories = exports.saveBooking = exports.getBookingsAmount = exports.getLength = exports.getAllBookingsData = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// Pfade zu den JSON-Dateien
const balancePath = path_1.default.resolve(__dirname, "../data/balance.json");
const categoriesPath = path_1.default.resolve(__dirname, "../data/categories.json");
// Hilfsfunktion zum Laden der Buchungen
const readBookingsFile = () => {
    const file = fs_1.default.readFileSync(balancePath, "utf-8");
    return JSON.parse(file);
};
// Hilfsfunktion zum Laden der Kategorien
const readCategoriesFile = () => {
    const file = fs_1.default.readFileSync(categoriesPath, "utf-8");
    return JSON.parse(file);
};
// Alle Buchungen laden
const getAllBookingsData = () => {
    return readBookingsFile();
};
exports.getAllBookingsData = getAllBookingsData;
// Anzahl aller Buchungen zurückgeben
const getLength = () => {
    const data = readBookingsFile();
    return Object.keys(data.bookings).length;
};
exports.getLength = getLength;
// Die letzten X Buchungen zurückgeben
const getBookingsAmount = (amount) => {
    const data = readBookingsFile();
    const bookings = Object.values(data.bookings).map((value) => ({
        ...value,
        date: new Date(value.date)
    }));
    if (amount === 0) {
        return [];
    }
    return bookings.slice(-amount).reverse();
};
exports.getBookingsAmount = getBookingsAmount;
// Eine Buchung speichern
const saveBooking = (name, booking) => {
    const data = readBookingsFile();
    data.bookings[name] = booking;
    fs_1.default.writeFileSync(balancePath, JSON.stringify(data, null, 2));
};
exports.saveBooking = saveBooking;
// Alle Kategorien laden
const getCategories = () => {
    return readCategoriesFile();
};
exports.getCategories = getCategories;
// Kategorien speichern
const saveCategories = (data) => {
    const dataFile = readCategoriesFile();
    // Einnahmen-Kategorien hinzufügen
    if (data.incomeCategories !== undefined) {
        for (const category of data.incomeCategories) {
            const exists = dataFile.categories.incomeCategories.some((c) => c.id === category.id);
            if (!exists) {
                dataFile.categories.incomeCategories.push(category);
            }
        }
    }
    // Ausgaben-Kategorien hinzufügen
    if (data.expenditureCategories !== undefined) {
        for (const category of data.expenditureCategories) {
            const exists = dataFile.categories.expenditureCategories.some((c) => c.id === category.id);
            if (!exists) {
                dataFile.categories.expenditureCategories.push(category);
            }
        }
    }
    fs_1.default.writeFileSync(categoriesPath, JSON.stringify(dataFile, null, 2));
};
exports.saveCategories = saveCategories;
