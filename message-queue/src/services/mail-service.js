import nodemailer from 'nodemailer';
import { ENV } from '../utils/env.js';

export default class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: ENV.MAIL_HOST,
      port: ENV.MAIL_PORT,
      secure: false,
      auth: {
        user: ENV.MAIL_USER,
        pass: ENV.MAIL_PASSWORD,
      },
    });
  }

  sendApplicationNotification = async ({
    from,
    ownerEmail,
    ownerName,
    applicantName,
    applicantEmail,
    jobTitle,
    companyName,
    applicationDate,
  }) => {
    const mailOptions = {
      from,
      to: ownerEmail,
      subject: `New Application for ${jobTitle}`,
      html: `
        <h2>New Job Application Notification</h2>
        <p>Hello ${ownerName},</p>
        <p>You have received a new application for the position <strong>${jobTitle}</strong> at <strong>${companyName}</strong>.</p>
        <hr />
        <h3>Applicant Details:</h3>
        <ul>
          <li><strong>Name:</strong> ${applicantName}</li>
          <li><strong>Email:</strong> ${applicantEmail}</li>
          <li><strong>Applied On:</strong> ${new Date(applicationDate).toLocaleString()}</li>
        </ul>
        <hr />
        <p>Please log in to your account to review the full application.</p>
        <p>Best regards,<br/>OpenJob Team</p>
      `,
    };

    return this.transporter.sendMail(mailOptions);
  };
}
