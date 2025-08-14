const Track = require('../models/Track')

async function createTrack(req, res) {
    try {
        const createdTrack = await Track.create(req.body)
        res.status(201).json(createTrack)
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
}

async function allTracks(req, res) {
    try {
        const allTracks = await Track.find()
        if (allTracks) {
            res.status(200).json(allTracks)
        } else {
            res.sendStatus(204)
        }
    } catch (err) {
        console.log(err)
        req.status(500).json({ error: err.message })
    }
}

async function showTrack(req, res) {
    try {
        const foundTrack = await Track.findById(req.params.id)
        if (foundTrack) {
            res.status(200).json(foundTrack)
        } else {
            res.sendStatus(404)
        }
    } catch (err) {
        console.log(err)
        res.sendStatus(500).json({ error: err.message })
    }
}

async function updateTrack(req, res) {
    try {
        const foundTrack = await Track.findByIdAndUpdate(req.params.id, req.body)
        if (foundTrack) {
            res.status(200).json(foundTrack)
        } else {
            res.sendStatus(404)
        }
    } catch (err) {
        console.log(err)
        req.status(500).json({ error: err.message })
    }
}

async function deleteTrack(req, res) {
    try {
        const deletedTrack = await Track.findByIdAndDelete(req.params.id)
        if(deletedTrack){
            res.status(200).json(deleteTrack)
        }else{
            res.sendStatus(404)
        }
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message })
    }
}

module.exports = {
    createTrack,
    allTracks,
    showTrack,
    updateTrack,
    deleteTrack
}