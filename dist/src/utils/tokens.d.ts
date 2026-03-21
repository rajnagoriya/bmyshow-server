export type UserRole = "user" | "admin";
export declare function signAccessToken(userId: string, role: UserRole): string;
export declare function verifyAccessToken(token: string): {
    sub: string;
    role: UserRole;
};
//# sourceMappingURL=tokens.d.ts.map