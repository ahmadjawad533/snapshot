const crypto = require("crypto");

module.exports = (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });
  const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key,
          CLOUDINARY_API_SECRET: secret, UPLOAD_PASSCODE: passcode } = process.env;
  if (!cloud || !key || !secret || !passcode)
    return res.status(500).json({ error: "Server is missing environment variables" });
  if (req.headers["x-passcode"] !== passcode)
    return res.status(401).json({ error: "Wrong passcode" });

  const params = {
    allowed_formats: "jpg,jpeg,png,webp",
    folder: "shopshot",
    timestamp: Math.floor(Date.now() / 1000),
  };
  // Keys must be in alphabetical order. The secret never leaves the server.
  const toSign = Object.entries(params).map(([k, v]) => `${k}=${v}`).join("&");
  const signature = crypto.createHash("sha1").update(toSign + secret).digest("hex");
  res.status(200).json({ cloud, fields: { ...params, api_key: key, signature } });
};
