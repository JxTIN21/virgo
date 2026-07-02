import { NextResponse } from "next/server";
import https from "https";

function fetchPincode(pincode) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      `https://api.postalpincode.in/pincode/${pincode}`,
      {
        rejectUnauthorized: false,
        headers: { "User-Agent": "Mozilla/5.0" },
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
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const pincode = searchParams.get("pincode");

  if (!pincode || pincode.length !== 6) {
    return NextResponse.json({ error: "Invalid pincode" }, { status: 400 });
  }

  try {
    const data = await fetchPincode(pincode);

    if (data[0].Status === "Success" && data[0].PostOffice?.length > 0) {
      const deliveryPost =
        data[0].PostOffice.find((p) => p.DeliveryStatus === "Delivery") ||
        data[0].PostOffice[0];

      return NextResponse.json({
        success: true,
        city: deliveryPost.District,
        state: deliveryPost.State,
      });
    }

    return NextResponse.json(
      { error: "Pincode not found" },
      { status: 404 }
    );
  } catch (err) {
    console.error("Pincode route error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}