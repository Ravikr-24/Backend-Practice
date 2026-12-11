// There are two method to write the code    1. Using try-catch    2. Using Promise

// 1. Using try-catch

/* const asyncHandler = () => {};
const asyncHandler = (func) => () => {};
const asyncHandler = (func) => async() => {}; */

/* 
const asyncHandler = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (error) {
    res.status(err.code || 500).json({
      success: false,
      message: err.message,
    });
  }
}; 
*/

//  2. Promise Method

const asyncHandler = (requestHandler) => {
  (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };
