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