function scoreboard() {

    return function (playerName) {
        let point = 0;
        return {
            addPoint: () => {
                point++;
                console.log(`${playerName} : ${point}`);
            },
            removePoint: () => {
                point--;
                console.log(`${playerName} : ${point}`);
            },
            score: () => {
                return point;
            }
        }
    }
}

const system = scoreboard();

const alice = system("Alice");
const bob = system("Bob");

alice.addPoint(); // Alice: 1
bob.addPoint(); // Bob: 1
alice.addPoint(); // Alice: 2
bob.removePoint(); // Bob: 0
