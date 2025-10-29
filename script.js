async function advice() {
    let call = await fetch("https://api.adviceslip.com/advice");
    // console.log(call);
    let data = await call.json();
    // console.log(data);
    let advice = data.slip.advice
    console.log(advice)

    let display = document.getElementById('advice');
    // console.log(display);
    display.innerHTML = advice
}