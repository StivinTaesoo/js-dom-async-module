function fetchDataWithCallback(callback) {
    setTimeout(function () {
        try {
            let truthValue = [true, false];
            let randomChoice = Math.floor(Math.random() * truthValue.length);
            let error = truthValue[randomChoice];

            console.log(`Error state: ${error}`);

            if (error) {
                throw new Error("Fetch failed");
            }
            callback("Data fetched");
        } catch (err) {
            console.error(`Error: ${err.message}`);
        }
    }, 2000);
}
fetchDataWithCallback(function (result) {
    console.log(result);
});
