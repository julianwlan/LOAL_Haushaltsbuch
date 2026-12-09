import fs from "fs";
import path from "path";
import type {BookingEntry, Categories, Category} from "../models/booking";

// Pfade zu den JSON-Dateien
const balancePath = path.resolve(__dirname, "../data/balance.json");
const categoriesPath = path.resolve(__dirname, "../data/categories.json");

// Hilfsfunktion zum Laden der Buchungen
const readBookingsFile = () => {
    const file = fs.readFileSync(balancePath, "utf-8");
    return JSON.parse(file);
};

// Hilfsfunktion zum Laden der Kategorien
const readCategoriesFile = () => {
    const file = fs.readFileSync(categoriesPath, "utf-8");
    return JSON.parse(file);
};

// Alle Buchungen laden
export const getAllBookingsData = () => {
    return readBookingsFile();
};

// Anzahl aller Buchungen zurückgeben
export const getLength = (): number => {
    const data = readBookingsFile();

    return Object.keys(data.bookings).length;
};

// Die letzten X Buchungen zurückgeben
export const getBookingsAmount = (amount: number): BookingEntry[] => {
    const data = readBookingsFile();

    const bookings: BookingEntry[] = Object.values(data.bookings).map(
        (value: any) => ({
            ...value,
            date: new Date(value.date)
        })
    );

    if (amount === 0) {
        return [];
    }

    return bookings.slice(-amount).reverse();
};

// Eine Buchung speichern
export const saveBooking = (name: string, booking: unknown): void => {
    const data = readBookingsFile();

    data.bookings[name] = booking;

    fs.writeFileSync(
        balancePath,
        JSON.stringify(data, null, 2)
    );
};

// Alle Kategorien laden
export const getCategories = () => {
    return readCategoriesFile();
};

// Kategorien speichern
export const saveCategories = (data: Partial<Categories>): void => {
    const dataFile = readCategoriesFile();

    // Einnahmen-Kategorien hinzufügen
    if (data.incomeCategories !== undefined) {
        for (const category of data.incomeCategories) {
            const exists = dataFile.categories.incomeCategories.some(
                (c: Category) => c.id === category.id
            );

            if (!exists) {
                dataFile.categories.incomeCategories.push(category);
            }
        }
    }

    // Ausgaben-Kategorien hinzufügen
    if (data.expenditureCategories !== undefined) {
        for (const category of data.expenditureCategories) {
            const exists = dataFile.categories.expenditureCategories.some(
                (c: Category) => c.id === category.id
            );

            if (!exists) {
                dataFile.categories.expenditureCategories.push(category);
            }
        }
    }

    fs.writeFileSync(
        categoriesPath,
        JSON.stringify(dataFile, null, 2)
    );
};
