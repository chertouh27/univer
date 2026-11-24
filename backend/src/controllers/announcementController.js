import pool from "../config/db.js";
//use get
export const getAllAnnouncements = async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT a.id, a.title, a.content, a.department_id,
              d.name AS department_name,
              a.created_at, a.updated_at
       FROM announcements a
       LEFT JOIN departments d ON d.id = a.department_id
       ORDER BY a.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
};

//only admin can create announcement use POST 
export const createAnnouncement = async (req, res, next) => {
  try {
    const { title, content, department_id } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const result = await pool.query(
      `INSERT INTO announcements (title, content, department_id, created_by)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [title, content, department_id || null, req.user.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

export const updateAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, department_id } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const result = await pool.query(
      `UPDATE announcements
       SET title = $1, content = $2, department_id = $3, updated_at = NOW()
       WHERE id = $4
       RETURNING *`,
      [title, content, department_id || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
};

export const deleteAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM announcements WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.json({ message: "Announcement deleted" });
  } catch (error) {
    next(error);
  }
};
