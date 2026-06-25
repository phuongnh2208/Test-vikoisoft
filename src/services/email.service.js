async function sendEmail(notification) {
    console.log(
        `Sending email to ${notification.email}
        Order ID: ${notification.orderId}
        Status: ${notification.status}`
    );
    
    await new Promise(resolve => setTimeout(resolve,1000));
    return true;
}

module.exports = { sendEmail };