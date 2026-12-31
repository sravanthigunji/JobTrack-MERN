
import express from "express";
import mongoose from "mongoose";
import Application from "../models/Application.js";

const router = express.Router();

const allowedFields = [
  "company",
  "role",
  "location",
  "appliedDate",
  "status",
  "jobUrl",
  "description",
  "notes"
];

// Handle database errors
const handleError = (res, error) => {
  console.error("API Error:", error);

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "This application already exists"
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Please provide valid application details"
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid application data"
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong. Please try again."
  });
};

// Accept only supported fields
const getAllowedData = (body) => {
  const data = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  }

  return data;
};

// Validate application data
const validateApplication = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Invalid application data";
  }

  const { company, role, appliedDate } = body;

  if (typeof company !== "string" || !company.trim()) {
    return "Company name is required";
  }

  if (typeof role !== "string" || !role.trim()) {
    return "Job role is required";
  }

  if (
    typeof appliedDate !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(appliedDate) ||
    Number.isNaN(Date.parse(`${appliedDate}T00:00:00.000Z`)) ||
    new Date(`${appliedDate}T00:00:00.000Z`)
      .toISOString()
      .slice(0, 10) !== appliedDate
  ) {
    return "Please provide a valid applied date";
  }

  return null;
};

// Validate job URL
const validateJobUrl = (jobUrl) => {
  if (jobUrl === undefined || jobUrl === null || jobUrl === "") {
    return null;
  }

  if (typeof jobUrl !== "string") {
    return "Job URL must be a valid URL";
  }

  try {
    const parsedUrl = new URL(jobUrl);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return "Only HTTP and HTTPS URLs are allowed";
    }
  } catch {
    return "Please provide a valid job URL";
  }

  return null;
};

// Add application
router.post("/", async (req, res) => {
  try {
    const data = getAllowedData(req.body);

    const validationError = validateApplication(data);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const urlError = validateJobUrl(data.jobUrl);

    if (urlError) {
      return res.status(400).json({
        success: false,
        message: urlError
      });
    }

    data.company = data.company.trim();
    data.role = data.role.trim();

    const existingApplication = await Application.findOne({
      company: data.company,
      role: data.role,
      appliedDate: data.appliedDate
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "This application already exists"
      });
    }

    const application = await Application.create(data);

    return res.status(201).json({
      success: true,
      data: application
    });
  } catch (error) {
    return handleError(res, error);
  }
});

// Get all applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1
    });

    return res.status(200).json({
      success: true,
      data: applications
    });
  } catch (error) {
    return handleError(res, error);
  }
});

// Update application
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const data = getAllowedData(req.body);

    const validationError = validateApplication(data);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError
      });
    }

    const urlError = validateJobUrl(data.jobUrl);

    if (urlError) {
      return res.status(400).json({
        success: false,
        message: urlError
      });
    }

    data.company = data.company.trim();
    data.role = data.role.trim();

    const existingApplication = await Application.findOne({
      _id: { $ne: req.params.id },
      company: data.company,
      role: data.role,
      appliedDate: data.appliedDate
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "Another application with these details already exists"
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      data,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    return handleError(res, error);
  }
});

// Delete application
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });
  } catch (error) {
    return handleError(res, error);
  }
});

export default router;
