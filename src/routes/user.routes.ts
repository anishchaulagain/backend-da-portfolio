import { Router } from "express";
const router = Router();

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of users
 */
router.get("/", (req, res) => {
  res.json([{ id: 1, name: "Anish" }]);
});


export default router;