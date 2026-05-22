import express from 'express';
import applicationsRoute from './applications-route.js';
import authenticationsRoute from './authentications-route.js';
import bookmarksRoute from './bookmarks-route.js';
import categoriesRoute from './categories-route.js';
import companiesRoute from './companies-route.js';
import documentRoute from './document-route.js';
import jobsRoute from './jobs-route.js';
import profileRoute from './profile-route.js';
import usersRoute from './users-route.js';

const router = express.Router();

router.use(usersRoute);
router.use(companiesRoute);
router.use(categoriesRoute);
router.use(jobsRoute);
router.use(applicationsRoute);
router.use(bookmarksRoute);
router.use(authenticationsRoute);
router.use(profileRoute);
router.use(documentRoute);

export default router;
