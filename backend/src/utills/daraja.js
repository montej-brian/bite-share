import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const getAccessToken = async () => {
  const auth = Buffer.from(`${process.env.DARAJA_CONSUMER_KEY}:${process.env.DARAJA_CONSUMER_SECRET}`).toString("base64");
  const url = "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials";
  const res = await axios.get(url, { headers: { Authorization: `Basic ${auth}` }});
  return res.data.access_token;
};

export const initiateStkPush = async (phone, amount, internalId) => {
  const token = await getAccessToken();
  const timestamp = new Date().toISOString().replace(/[-T:\.Z]/g, '').slice(0,14);
  const password = Buffer.from(process.env.BUSINESS_SHORTCODE + process.env.PASSKEY + timestamp).toString('base64');

  const payload = {
    BusinessShortCode: process.env.BUSINESS_SHORTCODE,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: amount,
    PartyA: phone,
    PartyB: process.env.BUSINESS_SHORTCODE,
    PhoneNumber: phone,
    CallBackURL: process.env.CALLBACK_URL,
    AccountReference: `BiteShare_${internalId}`,
    TransactionDesc: "Donation via BiteShare"
  };

  const response = await axios.post("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest", payload, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return response.data;
};
