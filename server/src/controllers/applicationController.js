import Application from "../models/Application.js";

export const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;
    if (search) {
      filter.$or = [
        { company: { $regex: search, $options: "i" } },
        { role: { $regex: search, $options: "i" } }
      ];
    }
    const applications = await Application.find(filter).sort({ appliedDate: -1 });
    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) { next(error); }
};

export const createApplication = async (req, res, next) => {
  try {
    const { company, role } = req.body;
    if (!company?.trim() || !role?.trim()) {
      return res.status(400).json({ success: false, message: "Company and role are required." });
    }
    const application = await Application.create(req.body);
    res.status(201).json({ success: true, data: application });
  } catch (error) { next(error); }
};

export const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ success: false, message: "Application not found." });
    res.json({ success: true, data: application });
  } catch (error) { next(error); }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: "Application not found." });
    res.json({ success: true, message: "Application deleted successfully." });
  } catch (error) { next(error); }
};
