import Course from "../Modal/coursesSchema.js";

/* =========================
   ADMIN: CREATE COURSE
========================= */
export const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      classLevel,
      subject,
      price,
      thumbnail,
    } = req.body;

    if (!title || !description || !classLevel || !subject || !thumbnail) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const course = await Course.create({
      title,
      description,
      classLevel,
      subject,
      price,
      thumbnail,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   USER: GET ALL COURSES
========================= */
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true }).sort({
      createdAt: -1,
    });

    res.json({ courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   USER: GET COURSE BY ID
========================= */
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course || !course.isPublished) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   ADMIN: UPDATE COURSE
========================= */
export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   ADMIN: DELETE COURSE
========================= */
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =========================
   ADMIN: PUBLISH / UNPUBLISH
========================= */
export const togglePublishCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.isPublished = !course.isPublished;
    await course.save();

    res.json({
      message: `Course ${
        course.isPublished ? "published" : "unpublished"
      } successfully`,
      course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

