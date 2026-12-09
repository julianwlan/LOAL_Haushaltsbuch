"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const bookingRepo = __importStar(require("../repo/bookingRepo"));
const router = express_1.default.Router();
// Backend-Status
router.get("/api", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Backend is running!"
    });
});
// Alle Buchungen speichern
router.post("/api/data", (req, res) => {
    try {
        const data = req.body;
        if (!data || typeof data !== "object" || Array.isArray(data)) {
            return res.status(400).json({
                success: false,
                message: "Invalid request data"
            });
        }
        const name = Object.keys(data)[0];
        if (!name || data[name] === undefined) {
            return res.status(400).json({
                success: false,
                message: "No booking provided"
            });
        }
        bookingRepo.saveBooking(name, data[name]);
        return res.status(201).json({
            success: true,
            message: "Booking gespeichert"
        });
    }
    catch (error) {
        console.error("Error saving booking:", error);
        return res.status(500).json({
            success: false,
            message: "Booking could not be saved"
        });
    }
});
// Alle gespeicherten Daten zurückgeben
router.get("/api/data", (req, res) => {
    try {
        const data = bookingRepo.getAllBookingsData();
        return res.status(200).json(data);
    }
    catch (error) {
        console.error("Error loading bookings:", error);
        return res.status(500).json({
            success: false,
            message: "Bookings could not be loaded"
        });
    }
});
// Anzahl der Buchungen
router.get("/api/data/length", (req, res) => {
    try {
        return res.status(200).json({
            message: bookingRepo.getLength()
        });
    }
    catch (error) {
        console.error("Error getting booking length:", error);
        return res.status(500).json({
            success: false,
            message: "Could not get booking length"
        });
    }
});
// Die letzten X Buchungen
router.get("/api/data/:amount", (req, res) => {
    try {
        const amount = Number(req.params.amount);
        if (!Number.isInteger(amount) || amount < 0) {
            return res.status(400).json({
                success: false,
                message: "Amount must be a non-negative integer"
            });
        }
        const bookings = bookingRepo.getBookingsAmount(amount);
        return res.status(200).json(bookings);
    }
    catch (error) {
        console.error("Error loading bookings:", error);
        return res.status(500).json({
            success: false,
            message: "Could not load bookings"
        });
    }
});
// Kategorien speichern
router.post("/api/categories", (req, res) => {
    try {
        const data = req.body;
        if (!data || typeof data !== "object" || Array.isArray(data)) {
            return res.status(400).json({
                success: false,
                message: "Invalid category data"
            });
        }
        bookingRepo.saveCategories(data);
        return res.status(200).json({
            success: true,
            message: "Categories saved"
        });
    }
    catch (error) {
        console.error("Error saving categories:", error);
        return res.status(500).json({
            success: false,
            message: "Categories could not be saved"
        });
    }
});
// Kategorien laden
router.get("/api/categories", (req, res) => {
    try {
        const categories = bookingRepo.getCategories();
        return res.status(200).json(categories);
    }
    catch (error) {
        console.error("Error loading categories:", error);
        return res.status(500).json({
            success: false,
            message: "Categories could not be loaded"
        });
    }
});
// Frontend-Seiten
router.get("/", (req, res) => {
    return res.sendFile(path_1.default.resolve(__dirname, "../frontend/index.html"));
});
router.get("/analysis", (req, res) => {
    return res.sendFile(path_1.default.resolve(__dirname, "../frontend/analysis.html"));
});
exports.default = router;
