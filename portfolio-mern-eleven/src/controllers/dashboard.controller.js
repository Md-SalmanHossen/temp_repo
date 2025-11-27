import Experience from "../models/experience.model.js";
import Education from "../models/education.model.js";
import Advantage from "../models/advantage.model.js";
import User from "../models/user.models.js";
const dashboard = async (req, res) => {
  try {
    const email = req.headers.email;
    const user = await User.aggregate([{ $match: { email } }]);

    const experienceResult = await Experience.aggregate([
      {
        $facet: {
          total: [{ $count: "count" }],
        },
      },
    ]);
    const educationResult = await Education.aggregate([
      {
        $match: {
          createdAt: { $lt: new Date("2025-09-07T06:57:24.380Z") },
        },
      },
      {
        $facet: {
          total: [{ $count: "count" }],
          data: [{ $project: { _id: 0, title: 1 } }],
        },
      },
    ]);

    const advantageResult = await Advantage.aggregate([
      {
        $facet: {
          total: [{ $count: "count" }],
        },
      },
    ]);
    console.log("experienceResult", experienceResult[0].total[0].count);
    res.status(200).json({
      success: true,
      data: {
        user,
        experience: {
          count: experienceResult[0]?.total[0]?.count ?? 0,
        },
        education: {
          count: educationResult[0]?.total[0]?.count ?? 0,
          data: educationResult[0]?.data,
        },
        advantage: {
          count: advantageResult[0]?.total[0]?.count ?? 0,
        },
      },
    });
  } catch (error) {}
};

const dashboardControllers = {
  dashboard,
};
export default dashboardControllers;
