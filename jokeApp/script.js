async function getNewJoke() {
    try {

        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        document.getElementById("setup").innerHTML = data.setup;
        document.getElementById("delivery").innerHTML = data.punchline;
    } catch (e) {
        console.log(e.message);

    } finally {
        console.log("joke");
    }

}