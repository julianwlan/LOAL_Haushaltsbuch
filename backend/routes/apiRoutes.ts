import express from "express";
import path from "path";
import type { Request, Response } from "express";
import * as bookingRepo from "../repo/bookingRepo";

const router = express.Router();

// Backend-Status
router.get("/api", (req: Request, res: Response) => {
    return res.status(200).json({
        success: true,
        message: "Backend is running!"
    });
});

// Alle Buchungen speichern
router.post("/api/data", (req: Request, res: Response) => {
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

    } catch (error) {
        console.error("Error saving booking:", error);

        return res.status(500).json({
            success: false,
            message: "Booking could not be saved"
        });
    }
});

// Alle gespeicherten Daten zurückgeben
router.get("/api/data", (req: Request, res: Response) => {
    try {
        const data = bookingRepo.getAllBookingsData();

        return res.status(200).json(data);

    } catch (error) {
        console.error("Error loading bookings:", error);

        return res.status(500).json({
            success: false,
            message: "Bookings could not be loaded"
        });
    }
});

// Anzahl der Buchungen
router.get("/api/data/length", (req: Request, res: Response) => {
    try {
        return res.status(200).json({
            message: bookingRepo.getLength()
        });

    } catch (error) {
        console.error("Error getting booking length:", error);

        return res.status(500).json({
            success: false,
            message: "Could not get booking length"
        });
    }
});

// Die letzten X Buchungen
router.get("/api/data/:amount", (req: Request, res: Response) => {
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

    } catch (error) {
        console.error("Error loading bookings:", error);

        return res.status(500).json({
            success: false,
            message: "Could not load bookings"
        });
    }
});

// Kategorien speichern
router.post("/api/categories", (req: Request, res: Response) => {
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

    } catch (error) {
        console.error("Error saving categories:", error);

        return res.status(500).json({
            success: false,
            message: "Categories could not be saved"
        });
    }
});

// Kategorien laden
router.get("/api/categories", (req: Request, res: Response) => {
    try {
        const categories = bookingRepo.getCategories();

        return res.status(200).json(categories);

    } catch (error) {
        console.error("Error loading categories:", error);

        return res.status(500).json({
            success: false,
            message: "Categories could not be loaded"
        });
    }
});

// Frontend-Seiten
router.get("/", (req: Request, res: Response) => {
    return res.sendFile(
        path.resolve(__dirname, "../frontend/index.html")
    );
});

router.get("/analysis", (req: Request, res: Response) => {
    return res.sendFile(
        path.resolve(__dirname, "../frontend/analysis.html")
    );
});

export default router;
