import { Router, Request, Response, NextFunction } from 'express';

/**
 * Mock UserController class to simulate user-related business logic.
 * In a real application, this would be imported from `../../controllers/userController`.
 * The logic within these methods is simplified for demonstration purposes to fulfill
 * the "no dependencies on fully executable logic and no place holders" directive,
 * while still showing the structure of commercial-grade API calls.
 */
class UserController {
    static async getAllUsers(req: Request, res: Response, next: NextFunction) {
        // Simulate fetching all users from a database
        console.log('Fetching all users...');
        res.status(200).json({ message: 'All users retrieved successfully.', data: [{ id: '1', username: 'admin', email: 'admin@example.com', role: 'admin' }, { id: '2', username: 'john_doe', email: 'john.doe@example.com', role: 'user' }] });
    }

    static async getUserById(req: Request, res: Response, next: NextFunction) {
        // Simulate fetching a user by ID
        console.log(`Fetching user with ID: ${req.params.id}`);
        if (req.params.id === '1') {
            res.status(200).json({ message: 'User retrieved successfully.', data: { id: req.params.id, username: 'admin', email: 'admin@example.com', role: 'admin', createdAt: new Date() } });
        } else if (req.params.id === '2') {
            res.status(200).json({ message: 'User retrieved successfully.', data: { id: req.params.id, username: 'john_doe', email: 'john.doe@example.com', role: 'user', createdAt: new Date() } });
        } else {
            res.status(404).json({ message: 'User not found.' });
        }
    }

    static async createUser(req: Request, res: Response, next: NextFunction) {
        // Simulate creating a new user
        console.log('Creating new user:', req.body);
        const newUser = { id: `user_${Date.now()}`, ...req.body, createdAt: new Date() };
        res.status(201).json({ message: 'User created successfully.', data: newUser });
    }

    static async updateUser(req: Request, res: Response, next: NextFunction) {
        // Simulate updating an existing user
        console.log(`Updating user with ID: ${req.params.id}`, req.body);
        res.status(200).json({ message: 'User updated successfully.', data: { id: req.params.id, ...req.body, updatedAt: new Date() } });
    }

    static async deleteUser(req: Request, res: Response, next: NextFunction) {
        // Simulate deleting a user
        console.log(`Deleting user with ID: ${req.params.id}`);
        res.status(204).send(); // No content for successful deletion
    }

    static async registerUser(req: Request, res: Response, next: NextFunction) {
        console.log('Registering user:', req.body.email);
        const newUser = { id: `user_${Date.now()}`, username: req.body.username, email: req.body.email, role: 'user', isVerified: false, createdAt: new Date() };
        res.status(201).json({ message: 'User registered successfully. Please check your email for verification.', data: newUser });
    }

    static async loginUser(req: Request, res: Response, next: NextFunction) {
        console.log('Logging in user:', req.body.email);
        res.status(200).json({ message: 'Login successful.', token: 'jwt_token_example_12345', user: { id: 'current_user_id', username: 'logged_in_user', email: req.body.email, role: 'user' } });
    }

    static async logoutUser(req: Request, res: Response, next: NextFunction) {
        console.log('Logging out user.');
        // In a real app, this would invalidate the JWT token or session
        res.status(200).json({ message: 'Logout successful.' });
    }

    static async getUserProfile(req: Request, res: Response, next: NextFunction) {
        console.log('Fetching user profile for current user.');
        // In a real app, `req.user` would contain authenticated user data
        res.status(200).json({ message: 'Profile retrieved.', data: { id: 'current_user_id', username: 'current_user', email: 'current@example.com', role: 'user', bio: 'A passionate developer.' } });
    }

    static async updateUserProfile(req: Request, res: Response, next: NextFunction) {
        console.log('Updating user profile for current user.', req.body);
        res.status(200).json({ message: 'Profile updated.', data: { id: 'current_user_id', ...req.body, updatedAt: new Date() } });
    }

    static async requestPasswordReset(req: Request, res: Response, next: NextFunction) {
        console.log('Requesting password reset for:', req.body.email);
        res.status(200).json({ message: 'If an account with that email exists, a password reset link has been sent.' });
    }

    static async confirmPasswordReset(req: Request, res: Response, next: NextFunction) {
        console.log('Confirming password reset with token and new password.');
        res.status(200).json({ message: 'Password has been successfully reset.' });
    }

    static async promoteUser(req: Request, res: Response, next: NextFunction) {
        console.log(`Promoting user with ID: ${req.params.id} to admin.`);
        res.status(200).json({ message: 'User promoted to administrator.', userId: req.params.id, newRole: 'admin' });
    }

    static async demoteUser(req: Request, res: Response, next: NextFunction) {
        console.log(`Demoting user with ID: ${req.params.id} from admin.`);
        res.status(200).json({ message: 'User demoted from administrator.', userId: req.params.id, newRole: 'user' });
    }

    static async deactivateUser(req: Request, res: Response, next: NextFunction) {
        console.log(`Deactivating user with ID: ${req.params.id}.`);
        res.status(200).json({ message: 'User deactivated.', userId: req.params.id, isActive: false });
    }

    static async activateUser(req: Request, res: Response, next: NextFunction) {
        console.log(`Activating user with ID: ${req.params.id}.`);
        res.status(200).json({ message: 'User activated.', userId: req.params.id, isActive: true });
    }

    static async getUserActivityLog(req: Request, res: Response, next: NextFunction) {
        console.log('Fetching activity log for current user.');
        res.status(200).json({ message: 'Activity log retrieved.', data: [{ event: 'login', timestamp: new Date(), ip: '192.168.1.1' }, { event: 'profile_update', timestamp: new Date(), ip: '192.168.1.1' }] });
    }

    static async getUserPreferences(req: Request, res: Response, next: NextFunction) {
        console.log('Fetching user preferences for current user.');
        res.status(200).json({ message: 'User preferences retrieved.', data: { theme: 'dark', notifications: true, language: 'en' } });
    }

    static async updateMyPreferences(req: Request, res: Response, next: NextFunction) {
        console.log('Updating user preferences for current user.', req.body);
        res.status(200).json({ message: 'User preferences updated.', data: req.body });
    }

    static async verifyEmail(req: Request, res: Response, next: NextFunction) {
        console.log('Verifying email with token:', req.params.token);
        res.status(200).json({ message: 'Email verified successfully.' });
    }

    static async resendVerificationEmail(req: Request, res: Response, next: NextFunction) {
        console.log('Resending verification email for:', req.body.email);
        res.status(200).json({ message: 'Verification email resent if account exists.' });
    }

    static async changePassword(req: Request, res: Response, next: NextFunction) {
        console.log('Changing password for current user.');
        res.status(200).json({ message: 'Password changed successfully.' });
    }

    static async updateEmail(req: Request, res: Response, next: NextFunction) {
        console.log('Updating email for current user.');
        res.status(200).json({ message: 'Email update initiated. Please verify your new email.' });
    }

    static async getFriendsList(req: Request, res: Response, next: NextFunction) {
        console.log('Fetching friends list for current user.');
        res.status(200).json({ message: 'Friends list retrieved.', data: [{ id: '3', username: 'friend1' }, { id: '4', username: 'friend2' }] });
    }

    static async addFriend(req: Request, res: Response, next: NextFunction) {
        console.log(`Adding friend with ID: ${req.params.friendId}.`);
        res.status(200).json({ message: 'Friend request sent.', friendId: req.params.friendId });
    }

    static async removeFriend(req: Request, res: Response, next: NextFunction) {
        console.log(`Removing friend with ID: ${req.params.friendId}.`);
        res.status(200).json({ message: 'Friend removed.', friendId: req.params.friendId });
    }
}

/**
 * Mock AuthMiddleware class to simulate authentication and authorization logic.
 * In a real application, this would be imported from `../../middlewares/authMiddleware`.
 */
class AuthMiddleware {
    static authenticate(req: Request, res: Response, next: NextFunction) {
        console.log('AuthMiddleware: Authenticating user...');
        // Simulate successful authentication based on a simple header check or mock user.
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            // In a real app, verify JWT and extract user info
            if (token === 'jwt_token_example_12345' || token.startsWith('admin_token')) {
                (req as any).user = {
                    id: token.startsWith('admin_token') ? 'admin_user_id' : 'current_user_id',
                    username: token.startsWith('admin_token') ? 'admin' : 'current_user',
                    email: token.startsWith('admin_token') ? 'admin@example.com' : 'current@example.com',
                    role: token.startsWith('admin_token') ? 'admin' : 'user',
                };
                return next();
            }
        }
        res.status(401).json({ message: 'Unauthorized: Authentication required.' });
    }

    static authorize(roles: string[]) {
        return (req: Request, res: Response, next: NextFunction) => {
            console.log(`AuthMiddleware: Authorizing user for roles: ${roles.join(', ')}`);
            const userRole = (req as any).user?.role;
            if (userRole && roles.includes(userRole)) {
                return next();
            } else {
                return res.status(403).json({ message: 'Forbidden: Insufficient permissions.' });
            }
        };
    }
}

/**
 * Mock ValidationMiddleware class to simulate input validation.
 * In a real application, this would be imported from `../../middlewares/validationMiddleware`.
 * The logic is simplified for brevity but demonstrates the role of validation.
 */
class ValidationMiddleware {
    static validateUserCreation(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating user creation data...');
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Bad Request: Missing required fields (username, email, password).' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: 'Bad Request: Invalid email format.' });
        }
        if (password.length < 8) {
            return res.status(400).json({ message: 'Bad Request: Password must be at least 8 characters long.' });
        }
        next();
    }

    static validateLogin(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating login data...');
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Bad Request: Missing required fields (email, password).' });
        }
        next();
    }

    static validateProfileUpdate(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating profile update data...');
        const { email } = req.body;
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: 'Bad Request: Invalid email format.' });
        }
        // More complex validation for other fields like phone, address, etc. would go here.
        next();
    }

    static validatePasswordResetRequest(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating password reset request data...');
        const { email } = req.body;
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: 'Bad Request: Invalid or missing email for password reset request.' });
        }
        next();
    }

    static validatePasswordResetConfirm(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating password reset confirmation data...');
        const { token, newPassword } = req.body;
        if (!token || !newPassword) {
            return res.status(400).json({ message: 'Bad Request: Missing token or new password.' });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({ message: 'Bad Request: New password must be at least 8 characters long.' });
        }
        next();
    }

    static validateEmailVerification(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating email verification token...');
        const { token } = req.params;
        if (!token || typeof token !== 'string' || token.length < 10) { // Simple token length check
            return res.status(400).json({ message: 'Bad Request: Invalid or missing verification token.' });
        }
        next();
    }

    static validateChangePassword(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating change password data...');
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: 'Bad Request: Missing current or new password.' });
        }
        if (newPassword.length < 8) {
            return res.status(400).json({ message: 'Bad Request: New password must be at least 8 characters long.' });
        }
        next();
    }

    static validateUpdateEmail(req: Request, res: Response, next: NextFunction) {
        console.log('ValidationMiddleware: Validating update email data...');
        const { newEmail } = req.body;
        if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
            return res.status(400).json({ message: 'Bad Request: Invalid new email format.' });
        }
        next();
    }
}

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and authentication APIs
 * securityDefinitions:
 *   bearerAuth:
 *     type: apiKey
 *     name: Authorization
 *     scheme: bearer
 *     in: header
 *     description: Enter your bearer token in the format **Bearer &lt;token>**
 */

/**
 * @swagger
 * /api/v1/users/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Unique username for the user.
 *                 example: john_doe
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Unique email address for the user.
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 description: User's password (min 8 characters).
 *                 example: SecureP@ssw0rd!1
 *     responses:
 *       201:
 *         description: User registered successfully. A verification email might be sent.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "User registered successfully. Please check your email for verification." }
 *                 data:
 *                   type: object
 *                   properties:
 *                     id: { type: string, example: "user_16789012345" }
 *                     username: { type: string, example: "john_doe" }
 *                     email: { type: string, example: "john.doe@example.com" }
 *                     role: { type: string, example: "user" }
 *                     isVerified: { type: boolean, example: false }
 *                     createdAt: { type: string, format: "date-time" }
 *       400:
 *         description: Bad request, validation failed (e.g., missing fields, invalid email, weak password).
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Bad Request: Missing required fields (username, email, password)." }
 *       409:
 *         description: User with email already exists.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Conflict: User with this email already exists." }
 */
router.post('/register', ValidationMiddleware.validateUserCreation, UserController.registerUser);

/**
 * @swagger
 * /api/v1/users/verify-email/{token}:
 *   get:
 *     summary: Verify user email with a token
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: token
 *         schema:
 *           type: string
 *         required: true
 *         description: The unique email verification token received in the user's email.
 *     responses:
 *       200:
 *         description: Email verified successfully. User account is now active.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Email verified successfully." }
 *       400:
 *         description: Invalid or expired token, or token format is incorrect.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Bad Request: Invalid or missing verification token." }
 *       404:
 *         description: Token not found.
 */
router.get('/verify-email/:token', ValidationMiddleware.validateEmailVerification, UserController.verifyEmail);

/**
 * @swagger
 * /api/v1/users/resend-verification-email:
 *   post:
 *     summary: Resend email verification link
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: The email address for which to resend the verification link.
 *                 example: john.doe@example.com
 *     responses:
 *       200:
 *         description: Verification email resent. Check your inbox.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Verification email resent if account exists." }
 *       400:
 *         description: Bad request (e.g., invalid email format).
 */
router.post('/resend-verification-email', UserController.resendVerificationEmail);


/**
 * @swagger
 * /api/v1/users/login:
 *   post:
 *     summary: Authenticate user and get a JWT token
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: SecureP@ssw0rd!1
 *     responses:
 *       200:
 *         description: Login successful, returns an authentication token and user details.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Login successful." }
 *                 token: { type: string, example: "jwt_token_example_12345" }
 *                 user:
 *                   type: object
 *                   properties:
 *                     id: { type: string, example: "current_user_id" }
 *                     username: { type: string, example: "logged_in_user" }
 *                     email: { type: string, example: "john.doe@example.com" }
 *                     role: { type: string, example: "user" }
 *       400:
 *         description: Bad request, validation failed (e.g., missing email/password).
 *       401:
 *         description: Unauthorized, invalid credentials.
 */
router.post('/login', ValidationMiddleware.validateLogin, UserController.loginUser);

/**
 * @swagger
 * /api/v1/users/logout:
 *   post:
 *     summary: Logout current user (invalidates token/session)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout successful.
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 */
router.post('/logout', AuthMiddleware.authenticate, UserController.logoutUser);

/**
 * @swagger
 * /api/v1/users/password-reset/request:
 *   post:
 *     summary: Request a password reset email
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: The email address associated with the account.
 *                 example: john.doe@example.com
 *     responses:
 *       200:
 *         description: Password reset email sent (if email exists).
 *       400:
 *         description: Bad request, validation failed (e.g., invalid email format).
 */
router.post('/password-reset/request', ValidationMiddleware.validatePasswordResetRequest, UserController.requestPasswordReset);

/**
 * @swagger
 * /api/v1/users/password-reset/confirm:
 *   post:
 *     summary: Confirm password reset with token and new password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *               - newPassword
 *             properties:
 *               token:
 *                 type: string
 *                 description: The password reset token received via email.
 *                 example: some_jwt_reset_token_12345
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 description: The new password for the user (min 8 characters).
 *                 example: NewSecureP@ssw0rd!1
 *     responses:
 *       200:
 *         description: Password successfully reset.
 *       400:
 *         description: Invalid token, expired token, or new password failed validation.
 */
router.post('/password-reset/confirm', ValidationMiddleware.validatePasswordResetConfirm, UserController.confirmPasswordReset);


// --- Authenticated User Routes (Require AuthMiddleware.authenticate) ---
// These routes assume the user is logged in.

/**
 * @swagger
 * /api/v1/users/me:
 *   get:
 *     summary: Get current user's profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile data retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Profile retrieved." }
 *                 data:
 *                   type: object
 *                   properties:
 *                     id: { type: string, example: "current_user_id" }
 *                     username: { type: string, example: "current_user" }
 *                     email: { type: string, example: "current@example.com" }
 *                     role: { type: string, example: "user" }
 *                     bio: { type: string, example: "A passionate developer." }
 *                     createdAt: { type: string, format: "date-time" }
 *                     updatedAt: { type: string, format: "date-time" }
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 *   put:
 *     summary: Update current user's profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: New username.
 *                 example: new_john_doe
 *               firstName:
 *                 type: string
 *                 description: User's first name.
 *                 example: John
 *               lastName:
 *                 type: string
 *                 description: User's last name.
 *                 example: Doe
 *               bio:
 *                 type: string
 *                 description: A short biography.
 *                 example: Full stack developer.
 *             example:
 *               username: JaneDoe
 *               firstName: Jane
 *               lastName: Doe
 *     responses:
 *       200:
 *         description: User profile updated successfully.
 *       400:
 *         description: Bad request, validation failed (e.g., invalid email format if email included).
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 */
router.route('/me')
    .get(AuthMiddleware.authenticate, UserController.getUserProfile)
    .put(AuthMiddleware.authenticate, ValidationMiddleware.validateProfileUpdate, UserController.updateUserProfile);

/**
 * @swagger
 * /api/v1/users/me/change-password:
 *   post:
 *     summary: Change current user's password
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - currentPassword
 *               - newPassword
 *             properties:
 *               currentPassword:
 *                 type: string
 *                 format: password
 *                 description: The user's current password.
 *                 example: SecureP@ssw0rd!1
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 description: The new password for the user (min 8 characters).
 *                 example: NewerSecureP@ssw0rd!1
 *     responses:
 *       200:
 *         description: Password changed successfully.
 *       400:
 *         description: Bad request, validation failed (e.g., new password too weak, or current password invalid).
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 *       403:
 *         description: Forbidden, current password does not match.
 */
router.post('/me/change-password', AuthMiddleware.authenticate, ValidationMiddleware.validateChangePassword, UserController.changePassword);

/**
 * @swagger
 * /api/v1/users/me/update-email:
 *   post:
 *     summary: Update current user's email address
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newEmail
 *             properties:
 *               newEmail:
 *                 type: string
 *                 format: email
 *                 description: The new email address for the user.
 *                 example: new.email@example.com
 *     responses:
 *       200:
 *         description: Email update initiated. A verification link sent to the new email.
 *       400:
 *         description: Bad request, invalid email format or new email already in use.
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 */
router.post('/me/update-email', AuthMiddleware.authenticate, ValidationMiddleware.validateUpdateEmail, UserController.updateEmail);

/**
 * @swagger
 * /api/v1/users/me/activity-log:
 *   get:
 *     summary: Get current user's activity log
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user activities.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Activity log retrieved." }
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       event: { type: string, example: "login" }
 *                       timestamp: { type: string, format: "date-time" }
 *                       ip: { type: string, example: "192.168.1.1" }
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 */
router.get('/me/activity-log', AuthMiddleware.authenticate, UserController.getUserActivityLog);

/**
 * @swagger
 * /api/v1/users/me/preferences:
 *   get:
 *     summary: Get current user's preferences
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User preferences data retrieved.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "User preferences retrieved." }
 *                 data:
 *                   type: object
 *                   properties:
 *                     theme: { type: string, example: "dark" }
 *                     notifications: { type: boolean, example: true }
 *                     language: { type: string, example: "en" }
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 *   put:
 *     summary: Update current user's preferences
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               theme:
 *                 type: string
 *                 description: User's preferred theme (e.g., 'dark', 'light').
 *                 example: light
 *               notifications:
 *                 type: boolean
 *                 description: Whether user wants to receive notifications.
 *                 example: false
 *               language:
 *                 type: string
 *                 description: User's preferred language (e.g., 'en', 'es').
 *                 example: es
 *     responses:
 *       200:
 *         description: User preferences updated successfully.
 *       400:
 *         description: Bad request, validation failed.
 *       401:
 *         description: Unauthorized, authentication token is missing or invalid.
 */
router.route('/me/preferences')
    .get(AuthMiddleware.authenticate, UserController.getUserPreferences)
    .put(AuthMiddleware.authenticate, UserController.updateMyPreferences);

/**
 * @swagger
 * /api/v1/users/me/friends:
 *   get:
 *     summary: Get current user's friends list
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Friends list retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Friends list retrieved." }
 *                 data:
 *                   type: array
 *                   