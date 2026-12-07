const menuName = document.querySelector('#menu-name')
const menuDescription = document.querySelector('#menu-description')
const menuPrice = document.querySelector('#menu-price')
const menuImage = document.querySelector('#menu-image')
const menuButton = document.querySelector('#menu-button')

const eventName = document.querySelector('#event-name')
const eventDate = document.querySelector('#event-date')
const eventLocation = document.querySelector('#event-location')
const eventTime = document.querySelector('#event-time')
const eventButton = document.querySelector('#event-button')

menuButton.addEventListener('click', async () => {
    const itemName = menuName.value
    const itemDescription = menuDescription.value
    const itemPrice = menuPrice.value
    const itemImage = menuImage.value

    const data = {
        name: itemName,
        description: itemDescription,
        price: itemPrice,
        image: itemImage
    }

    const response = await fetch('/api/v1/menu', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
})

eventButton.addEventListener('click', async () => {
    const name = eventName.value
    const date = eventDate.value
    const location = eventLocation.value
    const time = eventTime.value

    const data = {
        name: name,
        date: date,
        location: location,
        time: time
    }

    const response = await fetch('/api/v1/events', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
})