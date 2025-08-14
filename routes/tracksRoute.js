const router = require('express').Router()
const tracksController = require('../controllers/tracks')

router.post("/add", tracksController.createTrack)
router.get("/",tracksController.allTracks)
router.get("/:id", tracksController.showTrack)
router.put("/:id", tracksController.updateTrack)
router.delete("/:id", tracksController.deleteTrack)
module.exports = router