const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'abinayajegadeeshwaran@gmail.com', // Replace with your email
        pass: 'tkve tklx gkgn dqmq', // Replace with your password or app password
    }
});

const mailOptions = {
    from: 'abinayajegadeeshwaran@gmail.com',
    to: 'abinayasrij.23cse@kongu.edu', // Replace with the recipient's email
    subject: 'Test Email',
    text: 'This is a test email from Node.js application! Hi from Abinaya'
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.error('Error sending email:', error);
    }
    console.log('Email sent:', info.response);
});
