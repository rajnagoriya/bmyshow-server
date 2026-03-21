import mongoose from "mongoose";
declare const Movie: mongoose.Model<{
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, mongoose.MergeType<mongoose.DefaultSchemaOptions, {
    timestamps: true;
}>> & Omit<{
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    description: string;
    cast: string[];
    title: string;
    duration: number;
    genre: string;
    releaseDate: NativeDate;
    language: string;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default Movie;
//# sourceMappingURL=movie.model.d.ts.map