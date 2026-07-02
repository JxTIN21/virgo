export async function getPincodeDetails(pincode) {
  if (pincode.length !== 6) return null;

  try {
    const { default: https } = await import("https");

    const data = await new Promise((resolve, reject) => {
      const req = https.get(
        `https://api.postalpincode.in/pincode/${pincode}`,
        {
          rejectUnauthorized: false,
          headers: {
            "User-Agent": "Mozilla/5.0",
          },
        },
        (res) => {
          let body = "";
          res.on("data", (chunk) => (body += chunk));
          res.on("end", () => {
            try {
              resolve(JSON.parse(body));
            } catch {
              reject(new Error("Invalid JSON"));
            }
          });
        }
      );
      req.on("error", reject);
      req.end();
    });

    if (data[0].Status === "Success" && data[0].PostOffice?.length > 0) {
      const deliveryPost =
        data[0].PostOffice.find((p) => p.DeliveryStatus === "Delivery") ||
        data[0].PostOffice[0];

      return {
        city: deliveryPost.District,
        state: deliveryPost.State,
      };
    }
    return null;
  } catch (err) {
    console.error("Pincode fetch error:", err);
    return null;
  }
}