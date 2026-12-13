import Image from '../Models/galeriModel.js';
import { errorHandler } from '../utils/errorHandler.js';
import cloudinary from '../config/cloudinary.js';

// Eski galeri kayıtlarında imagePublicId yoksa Cloudinary URL'sinden çıkarmayı dener.
const getCloudinaryPublicId = (imageUrl) => {
    if (!imageUrl) return null;

    try {
        const url = new URL(imageUrl);

        if (!url.hostname.includes('cloudinary.com')) {
            return null;
        }

        const uploadIndex = url.pathname.indexOf('/upload/');

        if (uploadIndex === -1) {
            return null;
        }

        let path = url.pathname.substring(uploadIndex + '/upload/'.length);
        const segments = path.split('/').filter(Boolean);

        // Dönüşüm parametrelerini temizle.
        while (
            segments.length > 0 &&
            (segments[0].includes(',') ||
                /^(c_|w_|h_|q_|f_|e_|r_|g_|ar_|dpr_|t_)/.test(segments[0]))
        ) {
            segments.shift();
        }

        // Cloudinary sürüm bilgisini temizle.
        if (segments.length > 0 && /^v\d+$/.test(segments[0])) {
            segments.shift();
        }

        if (segments.length === 0) {
            return null;
        }

        const publicId = segments.join('/').replace(/\.[^/.]+$/, '');

        return publicId || null;
    } catch (error) {
        console.error('Cloudinary public_id çıkarma hatası:', error);
        return null;
    }
};

export const create = async (req, res, next) => {
    if (!req.user.isAdmin) {
        return next(errorHandler(403, 'You are not allowed to create a post'));
    }

    if (!req.body.image) {
        return next(errorHandler(400, 'Please provide all required fields'));
    }

    const newImage = new Image({
        ...req.body,
        userId: req.user.id,
        imagePublicId: req.body.imagePublicId || null,
    });

    try {
        const savedImage = await newImage.save();
        res.status(201).json(savedImage);
    } catch (error) {
        next(error);
    }
};

export const getimages = async (req, res, next) => {
    try {
        const images = await Image.find({
            ...(req.query.userId && { userId: req.query.userId }),
            ...(req.query.imageId && { _id: req.query.imageId }),
        });

        res.status(200).json({
            images,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteimage = async (req, res, next) => {
    if (!req.user.isAdmin || req.user.id !== req.params.userId) {
        return next(errorHandler(403, 'You are not allowed to delete this post'));
    }

    try {
        const image = await Image.findById(req.params.imageId);

        if (!image) {
            return next(errorHandler(404, 'Image not found'));
        }

        // Önce veritabanındaki kaydı siliyoruz.
        await Image.findByIdAndDelete(req.params.imageId);

        // Cloudinary public_id bilgisini kullanıyoruz.
        // Eski kayıtlarda bu bilgi yoksa görsel URL'sinden çıkarmayı deniyoruz.
        const publicId =
            image.imagePublicId || getCloudinaryPublicId(image.image);

        if (publicId) {
            try {
                const result = await cloudinary.uploader.destroy(publicId);

                if (result.result !== 'ok' && result.result !== 'not found') {
                    console.error(
                        'Cloudinary görsel silme işlemi başarısız:',
                        result
                    );
                }
            } catch (cloudinaryError) {
                // Cloudinary hatası veritabanındaki silme işlemini geri almaz.
                console.error(
                    'Cloudinary görsel silme hatası:',
                    cloudinaryError
                );
            }
        }

        res.status(200).json('The post has been deleted');
    } catch (error) {
        next(error);
    }
};