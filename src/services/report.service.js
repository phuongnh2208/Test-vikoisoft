const axios = require("axios");
const users = require ("../../data/users");

async function fetchExternalActivity(userId) {
    const response = await axios.get(`http://localhost:3000/mock/external/${userId}`);
    return response.data;
}

async function getReport() {
    const activityPromises = users.map( (user)=>
        fetchExternalActivity(user.id)
            .then((data) => ({ userId: user.id, ...data}))
            .catch(()=> ({userId: user.id, activity_count: null, error: true}))
    )

    const activities = await Promise.all(activityPromises);
    return users.map((user) => {
        const activity = activities.find( (a)=> a.userId === user.id);
        return {
            id: user.id,
            name: user.name,
            last_login: user.last_login,
            activity_count: activity?.activity_count ?? null,
        }
    })
}

module.exports = { getReport };