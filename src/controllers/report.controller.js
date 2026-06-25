const { getReport } = require("../services/report.service");

async function index(req, res) {
  try {
    const report = await getReport();
    return res.status(200).json({ 
        success: true, 
        message: "Report retrieved successfully",
        data: report 
    });
  } catch (error) {
    return res.status(500).json({ 
        success: false, 
        message: "Internal server error",
        error: error.message 
    });
  }
}

module.exports = { index };