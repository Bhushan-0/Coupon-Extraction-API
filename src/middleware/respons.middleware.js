// const responseHandler = (req, res, next) => {

//     res.success = (message = "Success", data = null, statusCode = 200) => {
//         return res.status(statusCode).json({
//             success: true,
//             message,
//             data
//         });
//     };

//     res.error = (message = "Error", data = null, statusCode = 500) => {
//         return res.status(statusCode).json({
//             success: false,
//             message,
//             data
//         });
//     };

//     next();
// };

// module.exports = responseHandler;