import mongoose, { Schema, models, model } from "mongoose";

export interface IRoom {
  name: string;
  pricePerNight: number;
  originalPricePerNight?: number;
  capacity: number;
  totalRooms: number;
}

export interface IHotel {
  _id?: mongoose.Types.ObjectId;
  name: string;
  city: string;
  country: string;
  description: string;
  rating: number;
  ratingLabel: string;
  reviewsCount: number;
  amenities: string[];
  images: string[];
  rooms: IRoom[];
  tags: string[];
  badge?: string;
  vipAccess?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const RoomSchema = new Schema<IRoom>({
  name: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  originalPricePerNight: { type: Number },
  capacity: { type: Number, required: true, default: 2 },
  totalRooms: { type: Number, required: true, default: 1 },
});

const HotelSchema = new Schema<IHotel>(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    description: { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 10 },
    ratingLabel: { type: String, required: true },
    reviewsCount: { type: Number, required: true, default: 0 },
    amenities: { type: [String], default: [] },
    images: { type: [String], default: [] },
    rooms: { type: [RoomSchema], default: [] },
    tags: { type: [String], default: [] },
    badge: { type: String },
    vipAccess: { type: Boolean, default: false },
  },
  { timestamps: true }
);

HotelSchema.index({ city: "text", name: "text" });

export default models.Hotel || model<IHotel>("Hotel", HotelSchema);