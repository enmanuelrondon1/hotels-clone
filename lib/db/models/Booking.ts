import mongoose, { Schema, models, model } from "mongoose";

export interface IBooking {
  _id?: mongoose.Types.ObjectId;
  hotelId: mongoose.Types.ObjectId;
  roomName: string;
  guestName: string;
  guestEmail: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: "pending" | "paid" | "cancelled";
  stripeSessionId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    hotelId: { type: Schema.Types.ObjectId, ref: "Hotel", required: true },
    roomName: { type: String, required: true },
    guestName: { type: String, required: true },
    guestEmail: { type: String, required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    guests: { type: Number, required: true, default: 1 },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "paid", "cancelled"],
      default: "pending",
    },
    stripeSessionId: { type: String },
  },
  { timestamps: true }
);

export default models.Booking || model<IBooking>("Booking", BookingSchema);