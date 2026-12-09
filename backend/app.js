"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const apiRoutes_1 = __importDefault(require("./routes/apiRoutes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.resolve(__dirname, "../frontend")));
app.use(apiRoutes_1.default);
// Fehler bei ungültigem JSON abfangen
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON"
        });
    }
    console.error(err);
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});
// Nicht vorhandene Endpunkte
app.use((req, res) => {
    return res.status(404).json({
        success: false,
        message: "Endpoint not found"
    });
});
app.listen(3000, "0.0.0.0", () => {
    console.log("Backend rennt auf http://localhost:3000.");
});
