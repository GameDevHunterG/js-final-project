(async () => {
    const eventName = document.querySelector('#event-name');
    const eventLocation = document.querySelector('#event-location');
    const eventDate = document.querySelector('#event-date');
    const eventTime = document.querySelector('#event-time');

    const GetEvent = async () => {
        const eventId = window.location.pathname.split('/').pop();
        const response = await fetch(`/api/v1/events/${eventId}`);
        const event = await response.json();
        return event;
    }

    const { name, location, date, time } = await GetEvent();
    eventName.textContent = name;
    eventLocation.textContent = `Location: ${location}`;
    eventDate.textContent = `Date: ${date}`;
    eventTime.textContent = `Time: ${time}`;
    document.title = `Intergalactic Grilled Cheese - ${name}`;
})()