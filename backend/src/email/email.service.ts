import * as nodemailer from 'nodemailer';
export class EmailService {

    private transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD_MAIL,
        }
    });

    async sendOtp(email: string, otp: string) {
        await this.transporter.sendMail({
            to: email,
            subject: 'Verify your email',
            text: `Your OTP is ${otp}`
        });
    }
}