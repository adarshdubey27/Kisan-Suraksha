const { getSchemes } = require("../services/schemes.service");

exports.fetchSchemes = (req, res) => {
  try {
    const { q } = req.query;
    const schemes = getSchemes(q);

    res.json({
      success: true,
      total: schemes.length,
      schemes
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};
