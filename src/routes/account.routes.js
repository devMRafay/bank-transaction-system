const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const accountCotroller = require("../controllers/account.controller");

const router = express.Router();


/**
 * - POST /api/accounts
 * - Create a new account
 * - Protected Route
*/
router.post("/", authMiddleware.authMiddleware, accountCotroller.createAccountController);



/**
 * - GET api/accounts/
 * - Get all accounts of the logged-in user
 * - Protected Route
 */
router.get("/", authMiddleware.authMiddleware, accountCotroller.getUserAccountsController);



/**
 *  - GET api/accounts/balance/:accountId 
 */
router.get("/balance/:accountId", authMiddleware.authMiddleware, accountCotroller.getAccountBalanceContoller)

module.exports = router;