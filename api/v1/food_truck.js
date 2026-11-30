const router = require('express').Router();
const { getCollection, ObjectId } = require('../../dbconnect');
let collection = null;

const GetMenu = async () => {
    collection = await getCollection('FoodTruckAPI', 'menu');
    return collection;
}

const GetEvents = async () => {
    collection = await getCollection('FoodTruckAPI', 'events');
    return collection;
}

router.get('/menu', async (request, response) => {
    collection = await GetMenu();
    const menuRaw = await collection.find({}).toArray();
    const menu = menuRaw.map(MapMenuItems);
    response.send(menu);
})

router.get('/events', async (request, response) => {
    collection = await GetEvents();
    const eventsRaw = await collection.find({}).toArray();
    const events = eventsRaw.map(({ name, location, date, time }) => ({ name, location, date, time }));
    response.send(events);
})

router.get('/menu/:id', async (request, response) => {
    const { id } = request.params;
    collection = await GetMenu();
    const found = await collection.findOne({ _id: new ObjectId(id) });
    if (found) response.send(found);
    else response.status(404).send('Menu item not found');
});

router.get('/events/:id', async (request, response) => {
    const { id } = request.params;
    collection = await GetEvents();
    const found = await collection.findOne({ _id: new ObjectId(id) });
    if (found) response.send(found);
    else response.status(404).send('Event not found');
});

router.post('/menu', async (request, response) => {
    const { name, description, price, image } = request.body;
    collection = await GetMenu();
    const { acknowledged, insertedId } = await collection.insertOne({ name, description, price, image });
    response.send({ acknowledged, insertedId });
})

router.post('/events', async (request, response) => {
    const { name, location, date, time } = request.body;
    collection = await GetEvents();
    const { acknowledged, insertedId } = await collection.insertOne({ name, location, date, time });
    response.send({ acknowledged, insertedId });
})

module.exports = router;