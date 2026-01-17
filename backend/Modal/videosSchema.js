const videoSchema = new mongoose.Schema({
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    videoUrl: {
        type: String,
        required: true
    },

    duration: {
        type: String // e.g. "12:30"
    },

    order: {
        type: Number // video sequence
    },

    isFreePreview: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });
