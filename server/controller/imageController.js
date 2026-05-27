import userModel from '../models/userModel.js';
import FormData from 'form-data';
import axios from 'axios';

export const generateImage = async (req, res) => {
    try {
        // userId comes from auth middleware, not from req.body
        const userId = req.userId;
        const { prompt } = req.body;

        // Debug logs
        console.log("req.userId:", userId);
        console.log("prompt:", prompt);

        // Find user in database
        const user = await userModel.findById(userId);

        if (!user) {
            return res.json({
                success: false,
                message: 'User not found'
            });
        }

        if (!prompt) {
            return res.json({
                success: false,
                message: 'Prompt missing'
            });
        }

        // Check available credits
        if (user.creditBalance === 0) {
            return res.json({
                success: false,
                message: 'Insufficient credits',
                creditBalance: user.creditBalance
            });
        }

        // Prepare form data for ClipDrop API
        const formData = new FormData();
        formData.append('prompt', prompt);

        // Generate image
        const { data } = await axios.post(
            'https://clipdrop-api.co/text-to-image/v1',
            formData,
            {
                headers: {
                    ...formData.getHeaders(),
                    'x-api-key': process.env.CLIPDROP_API
                },
                responseType: 'arraybuffer'
            }
        );

        // Convert image buffer to base64
        const base64Image = Buffer.from(data, 'binary').toString('base64');
        const resultImage = `data:image/png;base64,${base64Image}`;

        // Deduct one credit
        const updatedUser = await userModel.findByIdAndUpdate(
            user._id,
            {
                creditBalance: user.creditBalance - 1
            },
            {returnDocument: 'after' }
        );

        // Send success response
        res.json({
            success: true,
            image: resultImage,
            creditBalance: updatedUser.creditBalance
        });

    } catch (error) {
        console.log("Generate Image Error:", error.message);

        res.json({
            success: false,
            message: error.message || 'Error generating image'
        });
    }
};
