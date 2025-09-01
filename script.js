const state = document.querySelector('#state')
const city = document.querySelector('#city')

state.addEventListener('change', (e) => {

    let temp = e.target.value
    let xhr = new XMLHttpRequest()
    xhr.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            city.innerHTML = this.responseText
        }
    }

    xhr.open('GET', 'city/' + temp + '.txt');
    xhr.send()

})