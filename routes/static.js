const router = require('express').Router()

router.get('/', (request, response) => {
    response.sendFile("index.html", { root: "public" })
})

router.get('/event/:eventId', (request, response) => {
    response.sendFile("event.html", { root: "public" })
})

router.get('/admin', (request, response) => {
    response.sendFile("admin.html", { root: "public" })
})

module.exports = router