import nodemailer from "nodemailer";

export const sendMessage = async (req, res, next) => {
  const { email, message, name, telefon, iletisim } = req.body;

  try {
    // Form kontrolü
    if (!email || !message || !name || !telefon || !iletisim) {
      return res.status(400).json({
        status: "error",
        message: "Lütfen tüm alanları doldurun.",
      });
    }

    // Gmail transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // E-posta içeriği
    const mailOptions = {
      from: `"Web Sitesi İletişim Formu" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `Yeni İletişim Mesajı - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Yeni İletişim Mesajı</h2>
          <hr />

          <p><strong>Ad Soyad:</strong> ${name}</p>
          <p><strong>E-posta:</strong> ${email}</p>
          <p><strong>Telefon:</strong> ${telefon}</p>
          <p><strong>İletişim Tercihi:</strong> ${iletisim}</p>

          <hr />

          <h3>Mesaj</h3>
          <p>${message}</p>
        </div>
      `,
    };
console.log("Aktif Gmail hesabı:", process.env.GMAIL_USER);
    // E-posta gönderimi
    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      status: "success",
      message: "Mesajınız başarıyla gönderildi.",
    });

  } catch (error) {
    console.error("Mail gönderme hatası:", error);

    return res.status(500).json({
      status: "error",
      message: "Mesaj gönderilirken bir hata oluştu.",
    });
  }
};