async function getNewJoke() {
    try {

        const response = await fetch(" https: //v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart");
        const data = await response.json();

        document.getElementById("setup").innerHTML = data.setup;
        document.getElementById("delivery").innerHTML = data.punchline;
    } catch (e) {
        console.log(e.message);

    } finally {
        console.log("joke");
    }

}