const assert = require("assert");
const express = require("express");
const http = require("http");
const router = require("../src/routes/get.routes");
const Coupon = require("../src/models/coupon.model");

const makeRequest = (app, path) => new Promise((resolve, reject) => {
    const server = app.listen(0, () => {
        const { port } = server.address();
        const req = http.request({
            hostname: "127.0.0.1",
            port,
            path,
            method: "GET"
        }, (res) => {
            let body = "";
            res.setEncoding("utf8");
            res.on("data", (chunk) => {
                body += chunk;
            });
            res.on("end", () => {
                server.close(() => resolve({ statusCode: res.statusCode, body }));
            });
        });

        req.on("error", (error) => {
            server.close(() => reject(error));
        });

        req.end();
    });
});

const run = async() => {
    const app = express();
    app.use("/coupons", router);

    Coupon.findOne = async(filter) => {
        assert.deepStrictEqual(filter, { couponId: 15 });
        return { couponId: 15, file: "coupon.pdf", status: "New" };
    };

    const response = await makeRequest(app, "/coupons/15");
    const payload = JSON.parse(response.body);

    assert.strictEqual(response.statusCode, 200);
    assert.strictEqual(payload.success, true);
    assert.strictEqual(payload.data.couponId, 15);
    assert.strictEqual(payload.message, "Coupon fetched successfully");

    console.log("Coupon ID regression tests passed");
};

run().catch((error) => {
    console.error(error);
    process.exit(1);
});