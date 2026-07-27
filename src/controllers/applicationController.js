const pool = require("../config/db");

// Every function here trusts req.user.userId — that value only exists
// because authMiddleware already verified the token before this code runs.

async function getApplications(req, res) {
  const userId = req.user.userId;

  try {
    const result = await pool.query(
      `SELECT * FROM applications WHERE user_id = $1 ORDER BY date_applied DESC`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
}

async function createApplication(req, res) {
  const userId = req.user.userId;
  const { company_name, role_title, status, date_applied, job_link, notes } =
    req.body;

  if (!company_name || !role_title || !date_applied) {
    return res.status(400).json({
      error: "company_name, role_title, and date_applied are required",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO applications
        (user_id, company_name, role_title, status, date_applied, job_link, notes)
       VALUES ($1, $2, $3, COALESCE($4::application_status, 'applied'), $5, $6, $7)
       RETURNING *`,
      [userId, company_name, role_title, status, date_applied, job_link, notes]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create application" });
  }
}

async function updateApplication(req, res) {
  const userId = req.user.userId;
  const { id } = req.params;
  const { company_name, role_title, status, date_applied, job_link, notes } =
    req.body;

  try {
    // The WHERE clause checks BOTH id AND user_id. This is critical:
    // without user_id in the WHERE clause, a logged-in user could edit
    // someone else's application just by guessing an id number.
    const result = await pool.query(
      `UPDATE applications
       SET company_name = COALESCE($1, company_name),
           role_title = COALESCE($2, role_title),
           status = COALESCE($3::application_status, status),
           date_applied = COALESCE($4, date_applied),
           job_link = COALESCE($5, job_link),
           notes = COALESCE($6, notes),
           updated_at = NOW()
       WHERE id = $7 AND user_id = $8
       RETURNING *`,
      [company_name, role_title, status, date_applied, job_link, notes, id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update application" });
  }
}

async function deleteApplication(req, res) {
  const userId = req.user.userId;
  const { id } = req.params;

  try {
    const result = await pool.query(
      `DELETE FROM applications WHERE id = $1 AND user_id = $2 RETURNING id`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.json({ message: "Application deleted", id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete application" });
  }
}

async function getStats(req, res) {
  const userId = req.user.userId;

  try {
    const result = await pool.query(
      `SELECT status, COUNT(*) as count
       FROM applications
       WHERE user_id = $1
       GROUP BY status`,
      [userId]
    );

    // Turn [{status: 'applied', count: '5'}, ...] into
    // { applied: 5, oa: 2, interview: 1, offer: 0, rejected: 3 }
    const stats = { applied: 0, oa: 0, interview: 0, offer: 0, rejected: 0 };
    result.rows.forEach((row) => {
      stats[row.status] = parseInt(row.count, 10);
    });

    const totalApplications = Object.values(stats).reduce((a, b) => a + b, 0);

    res.json({ ...stats, total: totalApplications });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
}

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getStats,
};
