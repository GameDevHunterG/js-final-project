const router = require('express').Router()

router.get('/', (request, response) => {
    response.sendFile("index.html", { root: "public" })
})

router.get('/event/:eventId', (request, response) => {
    response.sendFile("event.html", { root: "public" })
})

module.exports = router