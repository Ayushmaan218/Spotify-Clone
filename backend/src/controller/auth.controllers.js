import { User } from "../models/user.models.js";

export const authCallback = async(req, res) => {
    try {
        const { id, firstName, lastName, imageUrl } = req.body;
        const user = await User.findOne({ clerkId: id });

        if (!user) {
            await new User({
                fullName: `${firstName} ${lastName}`,
                imageUrl,
                clerkId: id,
            });
        }

        res.status(200).json({ success: true });
    } catch (error) {
        console.log("Error in auth callback", error);
        res.status(500).json({ message: "Internal Server Error ", error });
    }
}