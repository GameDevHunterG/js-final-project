(async () => {
const menuDiv = document.querySelector('#menu');
const eventsDiv = document.querySelector('#events');

const GetMenu = async () => {
    const response = await fetch('/api/v1/menu');
    const menu = await response.json();
    return menu;
}

const GetEvents = async () => {
    const response = await fetch('/api/v1/events');
    const events = await response.json();
    return events;
}

const menu = await GetMenu();
const events = await GetEvents();

menu.forEach(({ name, description, price, image}) => {
    const menuElement = document.createElement('div');
    menuElement.className = 'menu-item';
    const menuItem = document.createElement('h2');
    menuItem.textContent = `${name} - $${price}`;
    const menuItemImage = document.createElement('img');
    menuItemImage.src = image;
    const menuItemDescription = document.createElement('p');
    menuItemDescription.textContent = description;
    menuElement.append(menuItem);
    menuElement.append(menuItemImage);
    menuElement.append(menuItemDescription);
    menuDiv.append(menuElement);
})

events.forEach(({ name, date, _id }) => {
    const eventElement = document.createElement('div');
    eventElement.className = 'event';
    const eventOverview = document.createElement('a');
    eventOverview.textContent = `${name} - ${date}`;
    eventOverview.href = `/event/${_id}`;
    eventElement.append(eventOverview);
    eventsDiv.append(eventElement);
})
})()