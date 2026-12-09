import express from "express";
import path from "path";
import type { Express, Request, Response, NextFunction } from "express";
import routes from "./routes/apiRoutes";

const app: Express = express();

app.use(express.json());

app.use(express.static(path.resolve(__dirname, "../frontend")));

app.use(routes);

// Fehler bei ungültigem JSON abfangen
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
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
app.use((req: Request, res: Response) => {
    return res.status(404).json({
        success: false,
        message: "Endpoint not found"
    });
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Backend rennt auf http://localhost:3000.");
});
