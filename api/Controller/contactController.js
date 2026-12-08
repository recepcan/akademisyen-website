import nodemailer from "nodemailer";
import mongoose from "mongoose";
import ContactMessage from '../Models/contactMessage.js';
// Yeni iletişim mesajı oluştur
export const sendMessage = async (req, res) => {
  const { email, message, name, telefon, iletisim } = req.body;

  try {
    if (!email || !message || !name || !telefon || !iletisim) {
      return res.status(400).json({
        status: "error",
        message: "Lütfen tüm alanları doldurun.",
      });
    }

    const newMessage = await ContactMessage.create({
      name,
      email,
      telefon,
      iletisim,
      message,
    });

    console.log("Yeni mesaj veritabanına kaydedildi:", newMessage._id);

    const escapeHtml = (value) =>
      String(value).replace(/[&<>"']/g, (char) => {
        const entities = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        };

        return entities[char];
      });

    // E-posta bildirimi
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });

      const mailOptions = {
        from: `"Web Sitesi İletişim Formu" <${process.env.GMAIL_USER}>`,
        to: process.env.GMAIL_USER,
        replyTo: email,
        subject: `Yeni İletişim Mesajı - ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Yeni İletişim Mesajı</h2>
            <hr />
            <p><strong>Ad Soyad:</strong> ${escapeHtml(name)}</p>
            <p><strong>E-posta:</strong> ${escapeHtml(email)}</p>
            <p><strong>Telefon:</strong> ${escapeHtml(telefon)}</p>
            <p><strong>İletişim Tercihi:</strong> ${escapeHtml(iletisim)}</p>
            <hr />
            <h3>Mesaj</h3>
            <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);

      console.log("Bildirim e-postası başarıyla gönderildi.");
    } catch (mailError) {
      console.error("E-posta gönderme hatası:", mailError);
    }

    return res.status(200).json({
      status: "success",
      message: "Mesajınız başarıyla gönderildi.",
      data: {
        id: newMessage._id,
      },
    });
  } catch (error) {
    console.error("Mesaj kaydetme hatası:", error);

    return res.status(500).json({
      status: "error",
      message: "Mesajınız kaydedilirken bir hata oluştu.",
    });
  }
};

// Gelen mesajları listele
export const getMessages = async (req, res) => {
  try {
    const messages = await ContactMessage.find()
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      status: "success",
      messages,
    });
  } catch (error) {
    console.error("Mesajları getirme hatası:", error);

    return res.status(500).json({
      status: "error",
      message: "Mesajlar alınırken bir hata oluştu.",
    });
  }
};

// Mesajı okundu olarak işaretle
export const markMessageAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "error",
        message: "Geçersiz mesaj ID'si.",
      });
    }

    const message = await ContactMessage.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        status: "error",
        message: "Mesaj bulunamadı.",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Mesaj okundu olarak işaretlendi.",
      data: message,
    });
  } catch (error) {
    console.error("Mesaj güncelleme hatası:", error);

    return res.status(500).json({
      status: "error",
      message: "Mesaj güncellenirken bir hata oluştu.",
    });
  }
};

// Mesajı sil
export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "error",
        message: "Geçersiz mesaj ID'si.",
      });
    }

    const message = await ContactMessage.findByIdAndDelete(id);

    if (!message) {
      return res.status(404).json({
        status: "error",
        message: "Mesaj bulunamadı.",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Mesaj başarıyla silindi.",
    });
  } catch (error) {
    console.error("Mesaj silme hatası:", error);

    return res.status(500).json({
      status: "error",
      message: "Mesaj silinirken bir hata oluştu.",
    });
  }
};