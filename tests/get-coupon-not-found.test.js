const assert = require("assert");
const getController = require("../src/controllers/get.controller");
const Coupon = require("../src/models/coupon.model");

const makeRes = () => ({
    statusCode: null,
    payload: null,
    status(code) {
        this.statusCode = code;
        return this;
    },
    json(data) {
        this.payload = data;
        return this;
    }
});

const testNotFoundResponse = async() => {
    Coupon.findOne = async() => null;
    Coupon.find = async() => [];

    const req = { params: { id: "15" } };
    const res = makeRes();

    await getController.getCouponById(req, res);

    assert.strictEqual(res.statusCode, 404);
    assert.strictEqual(res.payload.success, false);
    assert.strictEqual(res.payload.message, "Coupon not found");
};

const testInvalidIdResponse = async () => {
    const req = { params: { id: "invalid-id" } };
    const res = makeRes();

    await getController.getCouponById(req, res);

    assert.strictEqual(res.statusCode, 400);
    assert.strictEqual(res.payload.success, false);
    assert.strictEqual(res.payload.message, "Invalid coupon id");
};

testNotFoundResponse()
    .then(testInvalidIdResponse)
    .then(() => {
        console.log("Not-found regression test passed");
    })
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
