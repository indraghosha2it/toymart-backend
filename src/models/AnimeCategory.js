// const mongoose = require('mongoose');

// const animeCategorySchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, 'Anime category name is required'],
//     trim: true,
//     maxlength: [100, 'Anime category name cannot exceed 100 characters']
//   },
//   image: {
//     url: {
//       type: String,
//       required: [true, 'Anime category image is required']
//     },
//     publicId: {
//       type: String,
//       required: true
//     }
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   createdBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   }
// }, {
//   timestamps: true
// });

// animeCategorySchema.index({ name: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });

// module.exports = mongoose.models.AnimeCategory || mongoose.model('AnimeCategory', animeCategorySchema);


const mongoose = require('mongoose');

const animeCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Anime category name is required'],
    trim: true,
    maxlength: [100, 'Anime category name cannot exceed 100 characters']
  },
  image: {
    url: {
      type: String,
      required: [true, 'Anime category image is required']
    },
    publicId: {
      type: String,
      required: true
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

animeCategorySchema.index({ name: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });

module.exports = mongoose.models.AnimeCategory || mongoose.model('AnimeCategory', animeCategorySchema);