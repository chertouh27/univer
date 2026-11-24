import pool from "../config/db.js";

// GET /api/departments
export const getAllDepartments = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, description FROM departments ORDER BY name"
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load departments" });
  }
};

// GET /api/departments/:id
export const getDepartmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT id, name, description FROM departments WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Department not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load department" });
  }
};