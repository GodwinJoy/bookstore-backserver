const express=require('express')
const router=express.Router()
const userController=require('../controllers/userController')//importing usercontroller function for calling
const bookController=require('../controllers/bookController')
const jobController=require('../controllers/jobController')
const applicationController=require('../controllers/applicationController')
const jwtMiddleware=require('../middlewares/jwtMiddleware')
const multerConfig = require('../middlewares/imageMulterMiddleware')
const adminJwtMiddleware = require('../middlewares/adminJwtMiddleware')
const pdfMulterConfig = require('../middlewares/pdfMulterMiddleware')

//............ unauthorised user...........
// register
router.post('/register',userController.registerController)

// login
router.post('/login', userController.loginController)

// google login
router.post('/google-login', userController.googleLoginController)

// home-books
router.get('/home-books',bookController.getHomeBooks)

// get jobs
router.get('/all-jobs',jobController.getAllJobsController)

// .......authorised user........
// add book
router.post('/add-book',jwtMiddleware,multerConfig.array('uploadImg',3),bookController.addBookController)
// all-books
router.get('/all-books',jwtMiddleware,bookController.getAllBooksController)
// view single book
router.get('/books/:id/view',jwtMiddleware,bookController.viewBookController)
// get user books
router.get('/user-books',jwtMiddleware,bookController.getAllUserBooksController)
// get user bought books
router.get('/user-bought-books',jwtMiddleware,bookController.getAllUserBoughtBooksController)

// delete user books
router.delete('/user-books/:id/remove',jwtMiddleware,bookController.deleteUserBookController)

// user profile update
router.put('/user-profile/edit',jwtMiddleware,multerConfig.single('profile'),userController.userProfileEditController)
// add application
router.post('/application/add',jwtMiddleware,pdfMulterConfig.single('resume'),applicationController.addApplicationController)

// ......admin

// all user list
router.get('/all-user',adminJwtMiddleware,userController.getAllUsersController)
// all book list
router.get('/admin-all-books',adminJwtMiddleware,bookController.getAllBooksAdminController)

// approve book
router.put('/admin/book/approve',adminJwtMiddleware,bookController.updateBookStatusController)

// admin profile update
router.put('/admin-profile/edit',adminJwtMiddleware,multerConfig.single('profile'),userController.adminProfileEditController)


// admin add job
router.post('/add-job',adminJwtMiddleware,jobController.addJobController)

// remove job
router.delete('/jobs/:id/remove',adminJwtMiddleware,jobController.removeJobController)

// get all applications
router.get('/all-applications',adminJwtMiddleware,applicationController.getApplicationController)

// make payment
router.post('/make-payment',jwtMiddleware,bookController.makeBookPaymentController)

module.exports=router