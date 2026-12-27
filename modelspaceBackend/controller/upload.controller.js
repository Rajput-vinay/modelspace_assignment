
const uploadController = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Upload a .glb or .gltf file"
            });
        }

        return res.status(201).json({
            success: true,
            message: "File uploaded successfully",
            data: {
                name: req.file.originalname,
                size: req.file.size,
               url: `${req.protocol === "https" ? "https" : "https"}://${req.get("host")}/uploads/${req.file.filename}`,
            }
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

export default uploadController;
