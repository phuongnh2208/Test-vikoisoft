const orders = [];
let currentID = 1;

module.exports = {
    orders,
    getCurrentID: () => currentID,
    incrementID: () => currentID++
}