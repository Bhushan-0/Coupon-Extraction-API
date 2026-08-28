const assert = require("assert");
const couponController = require("../src/controllers/coupon.controller");

const makeRes = () => {
    return {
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
    };
};

const createCoupon = () => {
    const req = {
        body: { status: "New" },
        file: { filename: "coupon.png" }
    };
    const res = makeRes();
    couponController.createCoupon(req, res);
    return res.payload.data;
};

const testDeleteCoupon = () => {
    const createdCoupon = createCoupon();
    const deleteReq = { body: { id: String(createdCoupon.id) } };
    const deleteRes = makeRes();

    couponController.deleteCoupon(deleteReq, deleteRes);

    assert.strictEqual(deleteRes.statusCode, 200);
    assert.strictEqual(deleteRes.payload.success, true);
    assert.strictEqual(deleteRes.payload.data.id, createdCoupon.id);

    const listRes = makeRes();
    couponController.getAllCoupons({}, listRes);
    assert.ok(!listRes.payload.data.some((coupon) => coupon.id === createdCoupon.id));
};

testDeleteCoupon();
console.log("Delete coupon test passed");