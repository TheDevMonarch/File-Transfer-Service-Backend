import nodemailer from 'nodemailer';

export const sendEmail = async (req, res) => {
  const { toEmail, pass } = req.body;

  const isValidPass = pass === process.env.PASS;
  if (!isValidPass) {
    return res.status(403).json({ message: 'Invalid password' });
  }

  const files = req.files;
  if (!toEmail) {
    return res.status(400).json({ message: 'Missing toEmail' });
  }

  if (!files || files.length === 0) {
    return res.status(400).json({ message: 'Missing files' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const attachments = files.map(file => ({
      filename: file.originalname,
      content: file.buffer,
    }));

    const mailOptions = {
      from: process.env.MAIL_USER ,
      to: toEmail,
      subject: 'You have received files',
      text: 'Files have been securely shared with you.',
      attachments,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully.' });

    
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Email sending failed.' });
  }
};