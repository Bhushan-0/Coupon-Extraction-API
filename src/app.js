const express = require("express");
const swaggerUi = require("swagger-ui-express");
const apiRoutes = require("./routes");
const swaggerSpec = require("./docs/swagger");

const app = express();

app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: ".opblock-delete .parameter__name { font-size: 0; } .opblock-delete .parameter__name::before { content: 'ID'; font-size: 16px; } .opblock-delete .parameter__name.required::after { display: none; } .parameter__empty_value_toggle { display: none !important; } .opblock-put .parameter__name.required > span, .opblock-put .parameter__name.required::after, .opblock-get .parameter__name.required > span, .opblock-get .parameter__name.required::after { display: none !important; }"
}));
app.use("/api", apiRoutes);

app.use((err, req, res, next) => {
    if (err) {
        return res.status(400).json({
            success: false,
            error: err.message
        });
    }

    next();
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

module.exports = app;