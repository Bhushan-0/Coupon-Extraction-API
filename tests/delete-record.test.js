const assert = require("assert");
const mongoose = require("mongoose");
const Coupon = require("../src/models/coupon.model");
const { deleteRecord } = require("../src/controllers/post.controller");

const makeResponse = () => ({
    statusCode: null,
    payload: null,
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(payload) {
        this.payload = payload;
        return this;
    }
});

async function run() {
    const originalDelete = Coupon.findOneAndDelete;
    Coupon.findOneAndDelete = async() => null;

    const missingResponse = makeResponse();
    await deleteRecord({ params: { id: "999" } }, missingResponse);
    assert.strictEqual(missingResponse.statusCode, 404);

    const invalidResponse = makeResponse();
    await deleteRecord({ params: { id: "not-an-id" } }, invalidResponse);
    assert.strictEqual(invalidResponse.statusCode, 400);

    Coupon.findOneAndDelete = originalDelete;
}

run()
    .then(() => console.log("Delete record test passed"))
    .catch((error) => {
        console.error(error);
        process.exitCode = 1;
    });