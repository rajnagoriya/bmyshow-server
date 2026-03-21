import mongoose from "mongoose";
declare const Booking: mongoose.Model<{
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: true;
}>> & Omit<{
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    movieId: mongoose.Types.ObjectId;
    seats: number[];
    showId: mongoose.Types.ObjectId;
    userId: string;
    totalPrice: number;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default Booking;
//# sourceMappingURL=booking.model.d.ts.map