import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
    private readonly logger = new Logger(EmailService.name);

    private transporter = nodemailer.createTransport({
        host: process.env.NODE_ENV === 'production' ? 'smtp-relay.brevo.com' : 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.NODE_ENV === 'production' ? (process.env.BREVO_USER || process.env.BREVO_EMAIL) : process.env.EMAIL,
            pass: process.env.NODE_ENV === 'production' ? (process.env.BREVO_API_KEY || process.env.BREVO_PASS || process.env.BREVO_SMTP_KEY) : process.env.PASSWORD_MAIL,
        },
    });

    async sendOtp(email: string, otp: string) {
        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3001';
        const senderEmail = process.env.BREVO_SENDER || process.env.EMAIL || 'no-reply@atlas.com';
        const apiKey = process.env.BREVO_API_KEY;

        const htmlContent = `
            <div style="font-family: Arial, sans-serif; padding: 20px;">
                <h2>Welcome to Atlas</h2>
                <p>Your verification code is:</p>
                <h1 style="color: #4f46e5; letter-spacing: 2px;">${otp}</h1>
                <p>You can access the platform at: <a href="${frontendUrl}" target="_blank">${frontendUrl}</a></p>
            </div>
        `;
        const textContent = `Your OTP is ${otp}. Access portal at ${frontendUrl}`;

        // If Brevo API key (xkeysib-...) is provided in production, use Brevo HTTP REST API to avoid SMTP/IPv6 blocks on Render
        if (process.env.NODE_ENV === 'production' && apiKey && apiKey.startsWith('xkeysib-')) {
            try {
                const response = await fetch('https://api.brevo.com/v3/smtp/email', {
                    method: 'POST',
                    headers: {
                        'accept': 'application/json',
                        'api-key': apiKey,
                        'content-type': 'application/json',
                    },
                    body: JSON.stringify({
                        sender: { email: senderEmail, name: 'Atlas' },
                        to: [{ email }],
                        subject: 'Verify your email - Atlas',
                        htmlContent,
                        textContent,
                    }),
                });

                if (!response.ok) {
                    const errText = await response.text();
                    throw new Error(`Brevo API error: ${response.status} - ${errText}`);
                }

                this.logger.log(`OTP email sent successfully via Brevo API to ${email}`);
                return;
            } catch (error) {
                this.logger.warn(`Brevo API failed, falling back to SMTP transporter: ${error.message}`);
            }
        }

        // Fallback to Nodemailer SMTP
        await this.transporter.sendMail({
            from: senderEmail,
            to: email,
            subject: 'Verify your email - Atlas',
            text: textContent,
            html: htmlContent,
        });

        this.logger.log(`OTP email sent via SMTP to ${email}`);
    }
}
