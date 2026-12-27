
import Setting from "../model/Setting.js";

export const storeData = async (req, res) => {
    try {
        const { background, wireframe } = req.body ?? {};
      
        console.log("backgrround",background)
        console.log("wireframe",wireframe)
        if (!background || wireframe === undefined) {
            return res.status(400).json({
                success: false,
                message: "Background and wireframe are required"
            });
        }

        const setting = await Setting.create({
            background,
            wireframe
        });

        return res.status(201).json({
            success: true,
            message: "Stored data successfully",
            data: setting
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Issue"
        });
    }
};

export const getData = async (req, res) => {
    try {
        const settings = await Setting.find()
            .sort({ createdAt: -1 })
            .limit(20);

        return res.status(200).json({
            success: true,
            message: "Fetched data successfully",
            data: settings
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Issue"
        });
    }
};
