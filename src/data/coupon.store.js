const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "coupons.json");

const loadCoupons = () => {
    if (!fs.existsSync(filePath)) {
        return [];
    }

    const fileContent = fs.readFileSync(filePath, "utf8");
    return fileContent ? JSON.parse(fileContent) : [];
};

const saveCoupons = () => {
    fs.writeFileSync(filePath, JSON.stringify(coupons, null, 2));
};

const coupons = loadCoupons();
let counter = coupons.length ?
    Math.max(...coupons.map((coupon) => coupon.id)) + 1 :
    1;

const createCoupon = ({ file, status }) => {
    const coupon = {
        id: counter++,
        file,
        status
    };

    coupons.push(coupon);
    saveCoupons();

    return coupon;
};

const getCoupons = () => coupons;

const getCouponById = (id) => coupons.find((coupon) => Number(coupon.id) === Number(id));

const isValidId = (id) => {
    return Number.isInteger(Number(id)) && Number(id) > 0;
};

const deleteCoupon = (id) => {
    const idx = coupons.findIndex((coupon) => Number(coupon.id) === Number(id));
    if (idx === -1) return null;

    const [removed] = coupons.splice(idx, 1);
    saveCoupons();
    return removed;
};

const updateCoupon = (id, { status }) => {
    const coupon = coupons.find((c) => Number(c.id) === Number(id));
    if (!coupon) return null;

    coupon.status = status;
    saveCoupons();
    return coupon;
};

module.exports = {
    createCoupon,
    getCoupons,
    getCouponById,
    deleteCoupon,
    updateCoupon,
    isValidId
};

// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "coupons.json");

// const loadCoupons = () => {
//     if (!fs.existsSync(filePath)) {
//         return [];
//     }

//     const fileContent = fs.readFileSync(filePath, "utf8");
//     return fileContent ? JSON.parse(fileContent) : [];
// };

// const saveCoupons = () => {
//     fs.writeFileSync(filePath, JSON.stringify(coupons, null, 2));
// };

// const coupons = loadCoupons();

// let counter = coupons.length ?
//     Math.max(...coupons.map((coupon) => coupon.id)) + 1 :
//     1;

// // ✅ CREATE
// const createCoupon = ({ file, status }) => {
//     const coupon = {
//         id: counter++,
//         file,
//         status,

//         // ✅ ADD RESPONSE FIELD
//         response: "Coupon created successfully",

//         createdAt: new Date(),
//         updatedAt: new Date()
//     };

//     coupons.push(coupon);
//     saveCoupons();

//     return coupon;
// };

// // ✅ GET ALL
// const getCoupons = () => coupons;

// // ✅ GET BY ID
// const getCouponById = (id) =>
//     coupons.find((coupon) => Number(coupon.id) === Number(id));

// // ✅ VALIDATE ID
// const isValidId = (id) => {
//     return Number.isInteger(Number(id)) && Number(id) > 0;
// };

// // ✅ DELETE
// const deleteCoupon = (id) => {
//     const idx = coupons.findIndex(
//         (coupon) => Number(coupon.id) === Number(id)
//     );

//     if (idx === -1) return null;

//     const [removed] = coupons.splice(idx, 1);

//     // ✅ UPDATE RESPONSE BEFORE RETURN
//     removed.response = "Coupon deleted successfully";

//     saveCoupons();
//     return removed;
// };

// // ✅ UPDATE
// const updateCoupon = (id, { status }) => {
//     const coupon = coupons.find(
//         (c) => Number(c.id) === Number(id)
//     );

//     if (!coupon) return null;

//     coupon.status = status;

//     // ✅ UPDATE RESPONSE FIELD
//     coupon.response = "Coupon updated successfully";

//     coupon.updatedAt = new Date();

//     saveCoupons();
//     return coupon;
// };

// module.exports = {
//     createCoupon,
//     getCoupons,
//     getCouponById,
//     deleteCoupon,
//     updateCoupon,
//     isValidId
// };