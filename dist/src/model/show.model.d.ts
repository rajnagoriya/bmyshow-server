import mongoose from "mongoose";
declare const Show: mongoose.Model<{
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
    optimisticConcurrency: true;
}> & Omit<{
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    optimisticConcurrency: true;
}, {
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: true;
    optimisticConcurrency: true;
}>> & Omit<{
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    movieId: mongoose.Types.ObjectId;
    time: string;
    totalSeats: number;
    seats: mongoose.Types.DocumentArray<{
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, unknown, {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }, {}, {}> & {
        seatNumber: number;
        isBooked: boolean;
        lockedBy?: string | null;
        lockExpiry?: NativeDate | null;
    }>;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default Show;
//# sourceMappingURL=show.model.d.ts.map