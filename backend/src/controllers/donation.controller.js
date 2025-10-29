import Donation from "../models/Donation.js";
import Post from "../models/Post.js";
import { initiateStkPush } from "../utils/daraja.js";

/**
 * Frontend will POST { postId, phone, amount }
 * This will:
 *  - create a Donation doc (pending)
 *  - call Daraja STK push using utils/daraja.js
 */
export const initiateDonation = async (req, res, next) => {
  try {
    const { postId, phone, amount } = req.body;
    const donation = await Donation.create({
      donor: req.user.id,
      post: postId,
      phone,
      amount,
      status: "pending"
    });

    // trigger STK push (returns Daraja response)
    const darajaResp = await initiateStkPush(phone, amount, donation._id);

    // save mpesa response
    donation.mpesaResponse = darajaResp;
    await donation.save();

    res.status(200).json({ message: "STK Push initiated", data: darajaResp });
  } catch (err) { next(err); }
};

/**
 * Daraja will POST here after transaction completes.
 * Save/update donation based on callback.
 */
export const mpesaCallback = async (req, res, next) => {
  try {
    const body = req.body;
    // NOTE: structure of callback depends on Daraja; store raw body
    // You should parse body to find CheckoutRequestID or MerchantRequestID to match donation
    // Example: body.Body.stkCallback.CallbackMetadata... etc (sandbox)
    // For now, store callback as-is and return success
    console.log("DAR AJA CALLBACK:", JSON.stringify(body).slice(0,500));
    // TODO: update donation status using identifiers when possible
    res.json({ status: "received" });
  } catch (err) { next(err); }
};
