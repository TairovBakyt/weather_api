const inp = document.querySelector('input')
const btn = document.querySelector('button')

btn.addEventListener('click', () => {
    const address = 'http://api.weatherapi.com/v1/current.json?key=c185b8f0e96b453a90653015260806&q=' +inp.value+ '&lang=ru'
    // const address = `http://weatherapi.com{inp.value}&lang=ru`;
    const promise = fetch(address)

    promise
        .then((res) => {
            return res.json()
        })
        .then((res) => {
            const p = document.querySelector('p')
            p.innerText = res.current.temp_c
        })
        .catch(() => {
            const p = document.querySelector('p')
            p.innerText = 'Город не найден'
        })

})